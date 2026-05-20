using Microsoft.EntityFrameworkCore;
using TerangaBuild.Server.Data;
using TerangaBuild.Server.Models.Entities.Commercial;
using TerangaBuild.Server.Repositories.Interfaces;

namespace TerangaBuild.Server.Repositories
{
    public class PaiementRepository : GenericRepository<Paiement>, IPaiementRepository
    {
        public PaiementRepository(ApplicationDbContext context) : base(context) { }

        public async Task<IEnumerable<Paiement>> GetByFactureAsync(Guid factureId)
            => await _dbSet.Where(p => p.FactureId == factureId)
                           .OrderByDescending(p => p.DatePaiement).ToListAsync();

        public async Task<IEnumerable<Paiement>> GetByEntrepriseAsync(Guid entrepriseId)
            => await _dbSet.Include(p => p.Facture).ThenInclude(f => f.Client)
                           .Where(p => p.Facture.EntrepriseId == entrepriseId)
                           .OrderByDescending(p => p.DatePaiement).ToListAsync();

        public async Task<decimal> GetTotalPaiementsAsync(Guid factureId)
            => await _dbSet.Where(p => p.FactureId == factureId).SumAsync(p => p.Montant);
    }
}
