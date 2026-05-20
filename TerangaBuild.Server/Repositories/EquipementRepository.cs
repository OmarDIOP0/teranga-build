using Microsoft.EntityFrameworkCore;
using TerangaBuild.Server.Data;
using TerangaBuild.Server.Models.Entities.Stock;
using TerangaBuild.Server.Repositories.Interfaces;

namespace TerangaBuild.Server.Repositories
{
    public class EquipementRepository : GenericRepository<Equipement>, IEquipementRepository
    {
        public EquipementRepository(ApplicationDbContext context) : base(context) { }

        public async Task<IEnumerable<Equipement>> GetByEntrepriseAsync(Guid entrepriseId)
            => await _dbSet.Include(e => e.FournisseurLocation)
                           .Where(e => e.EntrepriseId == entrepriseId && !e.EstSupprime)
                           .OrderBy(e => e.Designation).ToListAsync();

        public async Task<IEnumerable<Equipement>> GetMaintenanceUrgentAsync(Guid entrepriseId)
            => await _dbSet.Where(e => e.EntrepriseId == entrepriseId && !e.EstSupprime
                && e.DateProchaineRevision.HasValue
                && e.DateProchaineRevision.Value <= DateTime.UtcNow.AddDays(30)).ToListAsync();

        public async Task<string> GenerateCodeAsync(Guid entrepriseId)
        {
            var count = await _dbSet.CountAsync(e => e.EntrepriseId == entrepriseId) + 1;
            return $"EQP-{count:D3}";
        }

        public async Task<bool> CodeExistsAsync(string code, Guid entrepriseId)
            => await _dbSet.AnyAsync(e => e.Code == code && e.EntrepriseId == entrepriseId && !e.EstSupprime);
    }
}
