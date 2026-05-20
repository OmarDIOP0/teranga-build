using System.ComponentModel.DataAnnotations;
using TerangaBuild.Server.Models.Enums;

namespace TerangaBuild.Server.Models.Dtos
{
    public class LoginDto
    {
        [Required, EmailAddress]
        public string Email { get; set; } = string.Empty;

        [Required]
        public string MotDePasse { get; set; } = string.Empty;
    }

    public class RegisterDto
    {
        [Required, MaxLength(100)]
        public string Nom { get; set; } = string.Empty;

        [Required, MaxLength(100)]
        public string Prenom { get; set; } = string.Empty;

        [Required, EmailAddress, MaxLength(150)]
        public string Email { get; set; } = string.Empty;

        [MaxLength(30)]
        public string? Telephone { get; set; }

        [Required, MinLength(8)]
        public string MotDePasse { get; set; } = string.Empty;

        public RoleUtilisateur Role { get; set; } = RoleUtilisateur.Ouvrier;

        [Required]
        public Guid EntrepriseId { get; set; }
    }

    public class ChangePasswordDto
    {
        [Required]
        public string AncienMotDePasse { get; set; } = string.Empty;

        [Required, MinLength(8)]
        public string NouveauMotDePasse { get; set; } = string.Empty;
    }

    public class RefreshTokenDto
    {
        [Required]
        public string Token { get; set; } = string.Empty;

        [Required]
        public string RefreshToken { get; set; } = string.Empty;
    }
}
