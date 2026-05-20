using Microsoft.EntityFrameworkCore;
using TerangaBuild.Server.Data;
using TerangaBuild.Server.Models.Entities.Stock;
using TerangaBuild.Server.Repositories.Interfaces;

namespace TerangaBuild.Server.Repositories
{
    public class MateriauxRepository : GenericRepository<Materiaux>, IMateriauxRepository
    {
        public MateriauxRepository(ApplicationDbContext context) : base(context) { }

        public async Task<IEnumerable<Materiaux>> GetByEntrepriseAsync(Guid entrepriseId)
            => await _dbSet.Include(m => m.FournisseurPrincipal)
                           .Where(m => m.EntrepriseId == entrepriseId && !m.EstSupprime)
                           .OrderBy(m => m.Designation).ToListAsync();

        public async Task<IEnumerable<Materiaux>> GetEnAlerteAsync(Guid entrepriseId)
            => await _dbSet.Where(m => m.EntrepriseId == entrepriseId
                && !m.EstSupprime && m.StockActuel <= m.SeuilAlerte).ToListAsync();

        public async Task<string> GenerateCodeAsync(Guid entrepriseId)
        {
            var count = await _dbSet.CountAsync(m => m.EntrepriseId == entrepriseId) + 1;
            return $"MAT-{count:D4}";
        }

        public async Task<bool> CodeExistsAsync(string code, Guid entrepriseId)
            => await _dbSet.AnyAsync(m => m.Code == code && m.EntrepriseId == entrepriseId && !m.EstSupprime);
    }
}
