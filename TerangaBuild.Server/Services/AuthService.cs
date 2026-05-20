using Microsoft.IdentityModel.Tokens;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Security.Cryptography;
using System.Text;
using TerangaBuild.Server.Middleware;
using TerangaBuild.Server.Models.Dtos;
using TerangaBuild.Server.Models.Entities.Base;
using TerangaBuild.Server.Models.Enums;
using TerangaBuild.Server.Models.Responses;
using TerangaBuild.Server.Repositories.Interfaces;
using TerangaBuild.Server.Services.Interfaces;

namespace TerangaBuild.Server.Services
{
    public class AuthService : IAuthService
    {
        private readonly IUnitOfWork _unitOfWork;
        private readonly IConfiguration _configuration;
        private readonly ILogger<AuthService> _logger;
        private readonly ICacheService _cache;

        public AuthService(
            IUnitOfWork unitOfWork,
            IConfiguration configuration,
            ILogger<AuthService> logger,
            ICacheService cache)
        {
            _unitOfWork = unitOfWork;
            _configuration = configuration;
            _logger = logger;
            _cache = cache;
        }

        public async Task<AuthResponse> LoginAsync(LoginDto dto)
        {
            var utilisateur = await _unitOfWork.Repository<Utilisateur>()
                .SingleOrDefaultAsync(u => u.Email == dto.Email);

            if (utilisateur == null || !VerifyPassword(dto.MotDePasse, utilisateur.MotDePasseHash))
                throw new UnauthorizedException("Invalid email or password");

            if (!utilisateur.EstActif)
                throw new BusinessException("Account is disabled. Please contact administrator.");

            var token = GenerateJwtToken(utilisateur);
            var refreshToken = GenerateRefreshToken();

            // Save refresh token
            var refreshTokenEntity = new RefreshToken
            {
                Token = refreshToken,
                UtilisateurId = utilisateur.Id,
                ExpirationDate = DateTime.UtcNow.AddDays(7),
                CreeLe = DateTime.UtcNow
            };

            await _unitOfWork.Repository<RefreshToken>().AddAsync(refreshTokenEntity);
            await _unitOfWork.SaveChangesAsync();

            // Cache user session
            await _cache.SetAsync($"user_session_{utilisateur.Id}", refreshToken, TimeSpan.FromDays(7));

            _logger.LogInformation("User logged in: {Email} at {Time}", dto.Email, DateTime.UtcNow);

            return new AuthResponse
            {
                Success = true,
                Token = token,
                RefreshToken = refreshToken,
                Expiration = DateTime.UtcNow.AddHours(8),
                Utilisateur = new UtilisateurInfoResponse
                {
                    Id = utilisateur.Id,
                    Email = utilisateur.Email,
                    Nom = utilisateur.Nom,
                    Prenom = utilisateur.Prenom,
                    Role = utilisateur.Role.ToString(),
                    EntrepriseId = utilisateur.EntrepriseId
                }
            };
        }

        public async Task<AuthResponse> RefreshTokenAsync(string refreshToken)
        {
            var tokenEntity = await _unitOfWork.Repository<RefreshToken>()
                .SingleOrDefaultAsync(rt => rt.Token == refreshToken && rt.ExpirationDate > DateTime.UtcNow);

            if (tokenEntity == null)
                throw new UnauthorizedException("Invalid or expired refresh token");

            var utilisateur = await _unitOfWork.Repository<Utilisateur>()
                .GetByIdAsync(tokenEntity.UtilisateurId);

            if (utilisateur == null || !utilisateur.EstActif)
                throw new UnauthorizedException("User not found or disabled");

            var newToken = GenerateJwtToken(utilisateur);
            var newRefreshToken = GenerateRefreshToken();

            // Update refresh token
            tokenEntity.Token = newRefreshToken;
            tokenEntity.ExpirationDate = DateTime.UtcNow.AddDays(7);

            await _unitOfWork.Repository<RefreshToken>().UpdateAsync(tokenEntity);
            await _unitOfWork.SaveChangesAsync();

            await _cache.SetAsync($"user_session_{utilisateur.Id}", newRefreshToken, TimeSpan.FromDays(7));

            return new AuthResponse
            {
                Success = true,
                Token = newToken,
                RefreshToken = newRefreshToken,
                Expiration = DateTime.UtcNow.AddHours(8),
                Utilisateur = new UtilisateurInfoResponse
                {
                    Id = utilisateur.Id,
                    Email = utilisateur.Email,
                    Nom = utilisateur.Nom,
                    Prenom = utilisateur.Prenom,
                    Role = utilisateur.Role.ToString(),
                    PhotoUrl = utilisateur.PhotoUrl,
                    EntrepriseId = utilisateur.EntrepriseId
                }
            };
        }

        public async Task<bool> LogoutAsync(Guid userId)
        {
            var refreshTokens = await _unitOfWork.Repository<RefreshToken>()
                .FindAsync(rt => rt.UtilisateurId == userId);

            foreach (var token in refreshTokens)
            {
                await _unitOfWork.Repository<RefreshToken>().DeleteAsync(token);
            }
            await _unitOfWork.SaveChangesAsync();
            await _cache.RemoveAsync($"user_session_{userId}");

            _logger.LogInformation("User logged out: UserId {UserId}", userId);
            return true;
        }

        public async Task<UtilisateurInfoResponse?> GetCurrentUserAsync(Guid userId)
        {
            var utilisateur = await _unitOfWork.Repository<Utilisateur>().GetByIdAsync(userId);
            if (utilisateur == null)
                return null;

            return new UtilisateurInfoResponse
            {
                Id = utilisateur.Id,
                Email = utilisateur.Email,
                Nom = utilisateur.Nom,
                Prenom = utilisateur.Prenom,
                Role = utilisateur.Role.ToString(),
                EstActif = utilisateur.EstActif,
                PhotoUrl = utilisateur.PhotoUrl,
                EntrepriseId = utilisateur.EntrepriseId
            };
        }

        public async Task<AuthResponse> RegisterAsync(RegisterDto dto)
        {
            // Check if email already exists
            var existing = await _unitOfWork.Repository<Utilisateur>()
                .AnyAsync(u => u.Email == dto.Email);

            if (existing)
                throw new BusinessException("Email already registered");

            var utilisateur = new Utilisateur
            {
                Email = dto.Email,
                Nom = dto.Nom,
                Prenom = dto.Prenom,
                MotDePasseHash = HashPassword(dto.MotDePasse),
                Role = dto.Role,
                EstActif = true,
                CreeLe = DateTime.UtcNow
            };

            await _unitOfWork.Repository<Utilisateur>().AddAsync(utilisateur);
            await _unitOfWork.SaveChangesAsync();

            var token = GenerateJwtToken(utilisateur);
            var refreshToken = GenerateRefreshToken();

            var refreshTokenEntity = new RefreshToken
            {
                Token = refreshToken,
                UtilisateurId = utilisateur.Id,
                ExpirationDate = DateTime.UtcNow.AddDays(7),
                CreeLe = DateTime.UtcNow
            };

            await _unitOfWork.Repository<RefreshToken>().AddAsync(refreshTokenEntity);
            await _unitOfWork.SaveChangesAsync();

            _logger.LogInformation("New user registered: {Email}", dto.Email);

            return new AuthResponse
            {
                Token = token,
                RefreshToken = refreshToken,
                Expiration = DateTime.UtcNow.AddHours(8),
                Utilisateur = new UtilisateurInfoResponse
                {
                    Id = utilisateur.Id,
                    Email = utilisateur.Email,
                    Nom = utilisateur.Nom,
                    Prenom = utilisateur.Prenom,
                    Role = utilisateur.Role.ToString(),
                    EstActif = utilisateur.EstActif,
                    PhotoUrl = utilisateur.PhotoUrl,
                    EntrepriseId = utilisateur.EntrepriseId
                }
            };
        }

        public async Task<bool> ChangePasswordAsync(Guid userId, ChangePasswordDto dto)
        {
            var utilisateur = await _unitOfWork.Repository<Utilisateur>().GetByIdAsync(userId);
            if (utilisateur == null)
                throw new NotFoundException("User not found");

            if (!VerifyPassword(dto.AncienMotDePasse, utilisateur.MotDePasseHash))
                throw new UnauthorizedException("Current password is incorrect");

            utilisateur.MotDePasseHash = HashPassword(dto.NouveauMotDePasse);
            utilisateur.ModifieLe = DateTime.UtcNow;

            await _unitOfWork.Repository<Utilisateur>().UpdateAsync(utilisateur);
            await _unitOfWork.SaveChangesAsync();

            _logger.LogInformation("Password changed for user: {Email}", utilisateur.Email);
            return true;
        }

        private string GenerateJwtToken(Utilisateur utilisateur)
        {
            var tokenHandler = new JwtSecurityTokenHandler();
            var key = Encoding.ASCII.GetBytes(_configuration["Jwt:Secret"]!);

            var claims = new List<Claim>
            {
                new(ClaimTypes.NameIdentifier, utilisateur.Id.ToString()),
                new(ClaimTypes.Email, utilisateur.Email),
                new(ClaimTypes.Name, $"{utilisateur.Prenom} {utilisateur.Nom}"),
                new(ClaimTypes.Role, utilisateur.Role.ToString()),
                new("entrepriseId", utilisateur.EntrepriseId.ToString()),
                new(JwtRegisteredClaimNames.Jti, Guid.NewGuid().ToString()),
                new(JwtRegisteredClaimNames.Iat, DateTimeOffset.UtcNow.ToUnixTimeSeconds().ToString())
            };

            var tokenDescriptor = new SecurityTokenDescriptor
            {
                Subject = new ClaimsIdentity(claims),
                Expires = DateTime.UtcNow.AddHours(8),
                Issuer = _configuration["Jwt:Issuer"],
                Audience = _configuration["Jwt:Audience"],
                SigningCredentials = new SigningCredentials(new SymmetricSecurityKey(key), SecurityAlgorithms.HmacSha256Signature)
            };

            var token = tokenHandler.CreateToken(tokenDescriptor);
            return tokenHandler.WriteToken(token);
        }

        private static string GenerateRefreshToken()
        {
            var randomNumber = new byte[32];
            using var rng = RandomNumberGenerator.Create();
            rng.GetBytes(randomNumber);
            return Convert.ToBase64String(randomNumber);
        }

        private static string HashPassword(string password)
        {
            using var sha256 = SHA256.Create();
            var hashedBytes = sha256.ComputeHash(Encoding.UTF8.GetBytes(password));
            return Convert.ToBase64String(hashedBytes);
        }

        private static bool VerifyPassword(string password, string hash)
        {
            return HashPassword(password) == hash;
        }

        async Task<AuthResponse?> IAuthService.GetCurrentUserAsync(Guid userId)
        {
            var utilisateur = await GetCurrentUserAsync(userId);
            if (utilisateur == null)
                return null;

            return new AuthResponse
            {
                Success = true,
                Token = string.Empty,
                RefreshToken = string.Empty,
                Expiration = DateTime.UtcNow.AddHours(8),
                Utilisateur = utilisateur
            };
        }

        public async Task<bool> LockUserAsync(Guid userId)
        {
            var utilisateur = await _unitOfWork.Repository<Utilisateur>().GetByIdAsync(userId);
            if (utilisateur == null)
                throw new NotFoundException("User not found");

            utilisateur.EstActif = false;
            utilisateur.ModifieLe = DateTime.UtcNow;

            await _unitOfWork.Repository<Utilisateur>().UpdateAsync(utilisateur);
            await _unitOfWork.SaveChangesAsync();

            _logger.LogInformation("User locked: {Email}", utilisateur.Email);
            return true;
        }

        public async Task<bool> UnlockUserAsync(Guid userId)
        {
          var utilisateur = await _unitOfWork.Repository<Utilisateur>().GetByIdAsync(userId);
            if (utilisateur == null)
                throw new NotFoundException("User not found");
            utilisateur.EstActif = true;
            utilisateur.ModifieLe = DateTime.UtcNow;
            await _unitOfWork.Repository<Utilisateur>().UpdateAsync(utilisateur);
            await _unitOfWork.SaveChangesAsync();
            _logger.LogInformation("User unlocked: {Email}", utilisateur.Email);
            return true;
        }
    }
}
