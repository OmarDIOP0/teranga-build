using Microsoft.EntityFrameworkCore;
using TerangaBuild.Server.Data;
using TerangaBuild.Server.Models.Entities.Chantiers;
using TerangaBuild.Server.Repositories.Interfaces;

namespace TerangaBuild.Server.Repositories
{
    public class ChantierRepository : GenericRepository<Chantier>, IChantierRepository
    {
        public ChantierRepository(ApplicationDbContext context) : base(context) { }

        public async Task<Chantier?> GetWithDetailsAsync(Guid id)
            => await _dbSet.Include(c => c.Client)
                           .Include(c => c.ChefChantier)
                           .Include(c => c.Phases)
                           .Include(c => c.Taches)
                           .Include(c => c.Documents)
                           .FirstOrDefaultAsync(c => c.Id == id && !c.EstSupprime);

        public async Task<IEnumerable<Chantier>> GetByEntrepriseAsync(Guid entrepriseId)
            => await _dbSet.Include(c => c.Client)
                           .Where(c => c.EntrepriseId == entrepriseId && !c.EstSupprime)
                           .OrderByDescending(c => c.CreeLe).ToListAsync();

        public async Task<IEnumerable<Chantier>> GetByClientAsync(Guid clientId)
            => await _dbSet.Include(c => c.Client)
                           .Where(c => c.ClientId == clientId && !c.EstSupprime)
                           .OrderByDescending(c => c.CreeLe).ToListAsync();

        public async Task<string> GenerateCodeAsync(Guid entrepriseId)
        {
            var annee = DateTime.UtcNow.Year;
            var count = await _dbSet.CountAsync(c => c.EntrepriseId == entrepriseId
                && c.CreeLe.Year == annee) + 1;
            return $"CH-{annee}-{count:D3}";
        }

        public async Task<bool> CodeExistsAsync(string code, Guid entrepriseId)
            => await _dbSet.AnyAsync(c => c.Code == code && c.EntrepriseId == entrepriseId && !c.EstSupprime);
    }
}
