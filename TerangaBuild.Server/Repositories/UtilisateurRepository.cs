using Microsoft.EntityFrameworkCore;
using TerangaBuild.Server.Data;
using TerangaBuild.Server.Models.Entities.Base;
using TerangaBuild.Server.Repositories.Interfaces;

namespace TerangaBuild.Server.Repositories
{
    public class UtilisateurRepository : GenericRepository<Utilisateur>, IUtilisateurRepository
    {
        public UtilisateurRepository(ApplicationDbContext context) : base(context) { }

        public async Task<Utilisateur?> GetByEmailAsync(string email)
            => await _dbSet.Include(u => u.Entreprise)
                           .FirstOrDefaultAsync(u => u.Email == email && !u.EstSupprime);

        public async Task<Utilisateur?> GetByIdWithTokensAsync(Guid id)
            => await _dbSet.Include(u => u.RefreshTokens)
                           .Include(u => u.Entreprise)
                           .FirstOrDefaultAsync(u => u.Id == id && !u.EstSupprime);

        public async Task<IEnumerable<Utilisateur>> GetByEntrepriseAsync(Guid entrepriseId)
            => await _dbSet.Where(u => u.EntrepriseId == entrepriseId && !u.EstSupprime)
                           .OrderBy(u => u.Nom).ToListAsync();

        public async Task<bool> EmailExistsAsync(string email, Guid? excludeId = null)
        {
            var query = _dbSet.Where(u => u.Email == email && !u.EstSupprime);
            if (excludeId.HasValue) query = query.Where(u => u.Id != excludeId.Value);
            return await query.AnyAsync();
        }
    }
}
