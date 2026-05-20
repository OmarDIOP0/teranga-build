using TerangaBuild.Server.Models.Entities.Commercial;

namespace TerangaBuild.Server.Repositories.Interfaces
{
    public interface IPaiementRepository : IGenericRepository<Paiement>
    {
        Task<IEnumerable<Paiement>> GetByFactureAsync(Guid factureId);
        Task<IEnumerable<Paiement>> GetByEntrepriseAsync(Guid entrepriseId);
        Task<decimal> GetTotalPaiementsAsync(Guid factureId);
    }
}
