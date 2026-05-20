using Microsoft.EntityFrameworkCore;
using TerangaBuild.Server.Data;
using TerangaBuild.Server.Models.Entities.Achat;
using TerangaBuild.Server.Repositories.Interfaces;

namespace TerangaBuild.Server.Repositories
{
    public class FournisseurRepository : GenericRepository<Fournisseur>, IFournisseurRepository
    {
        public FournisseurRepository(ApplicationDbContext context) : base(context) { }

        public async Task<IEnumerable<Fournisseur>> GetByEntrepriseAsync(Guid entrepriseId)
            => await _dbSet.Where(f => f.EntrepriseId == entrepriseId && !f.EstSupprime)
                           .OrderBy(f => f.RaisonSociale).ToListAsync();

        public async Task<string> GenerateCodeAsync(Guid entrepriseId)
        {
            var count = await _dbSet.CountAsync(f => f.EntrepriseId == entrepriseId) + 1;
            return $"FRN-{count:D3}";
        }

        public async Task<bool> CodeExistsAsync(string code, Guid entrepriseId)
            => await _dbSet.AnyAsync(f => f.Code == code && f.EntrepriseId == entrepriseId && !f.EstSupprime);
    }
}
