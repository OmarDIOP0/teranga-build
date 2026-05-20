using Microsoft.EntityFrameworkCore;
using TerangaBuild.Server.Data;
using TerangaBuild.Server.Models.Entities.Commercial;
using TerangaBuild.Server.Repositories.Interfaces;

namespace TerangaBuild.Server.Repositories
{
    public class FactureRepository : GenericRepository<Facture>, IFactureRepository
    {
        public FactureRepository(ApplicationDbContext context) : base(context) { }

        public async Task<Facture?> GetWithDetailsAsync(Guid id)
            => await _dbSet.Include(f => f.Client)
                           .Include(f => f.Chantier)
                           .Include(f => f.Devis)
                           .Include(f => f.Lignes)
                           .Include(f => f.Paiements)
                           .FirstOrDefaultAsync(f => f.Id == id && !f.EstSupprime);

        public async Task<IEnumerable<Facture>> GetByEntrepriseAsync(Guid entrepriseId)
            => await _dbSet.Include(f => f.Client)
                           .Include(f => f.Chantier)
                           .Where(f => f.EntrepriseId == entrepriseId && !f.EstSupprime)
                           .OrderByDescending(f => f.DateFacture).ToListAsync();

        public async Task<IEnumerable<Facture>> GetByClientAsync(Guid clientId)
            => await _dbSet.Include(f => f.Client)
                           .Where(f => f.ClientId == clientId && !f.EstSupprime)
                           .OrderByDescending(f => f.DateFacture).ToListAsync();

        public async Task<IEnumerable<Facture>> GetEnRetardAsync(Guid entrepriseId)
            => await _dbSet.Include(f => f.Client)
                           .Where(f => f.EntrepriseId == entrepriseId && !f.EstSupprime
                               && f.DateEcheance < DateTime.UtcNow
                               && f.ResteAPayer > 0).ToListAsync();

        public async Task<string> GenerateNumeroAsync(Guid entrepriseId)
        {
            var annee = DateTime.UtcNow.Year;
            var count = await _dbSet.CountAsync(f => f.EntrepriseId == entrepriseId
                && f.CreeLe.Year == annee) + 1;
            return $"FA-{annee}-{count:D4}";
        }
    }
}
