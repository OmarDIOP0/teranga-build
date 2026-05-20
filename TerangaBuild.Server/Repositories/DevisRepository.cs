using Microsoft.EntityFrameworkCore;
using TerangaBuild.Server.Data;
using TerangaBuild.Server.Models.Entities.Commercial;
using TerangaBuild.Server.Repositories.Interfaces;

namespace TerangaBuild.Server.Repositories
{
    public class DevisRepository : GenericRepository<Devis>, IDevisRepository
    {
        public DevisRepository(ApplicationDbContext context) : base(context) { }

        public async Task<Devis?> GetWithLignesAsync(Guid id)
            => await _dbSet.Include(d => d.Client)
                           .Include(d => d.Chantier)
                           .Include(d => d.Lignes)
                           .FirstOrDefaultAsync(d => d.Id == id && !d.EstSupprime);

        public async Task<IEnumerable<Devis>> GetByEntrepriseAsync(Guid entrepriseId)
            => await _dbSet.Include(d => d.Client)
                           .Include(d => d.Chantier)
                           .Where(d => d.EntrepriseId == entrepriseId && !d.EstSupprime)
                           .OrderByDescending(d => d.DateDevis).ToListAsync();

        public async Task<IEnumerable<Devis>> GetByClientAsync(Guid clientId)
            => await _dbSet.Include(d => d.Client)
                           .Where(d => d.ClientId == clientId && !d.EstSupprime)
                           .OrderByDescending(d => d.DateDevis).ToListAsync();

        public async Task<string> GenerateNumeroAsync(Guid entrepriseId)
        {
            var annee = DateTime.UtcNow.Year;
            var count = await _dbSet.CountAsync(d => d.EntrepriseId == entrepriseId
                && d.CreeLe.Year == annee) + 1;
            return $"DV-{annee}-{count:D4}";
        }
    }
}
