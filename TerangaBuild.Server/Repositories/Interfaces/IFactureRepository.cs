using TerangaBuild.Server.Models.Entities.Commercial;

namespace TerangaBuild.Server.Repositories.Interfaces
{
    public interface IFactureRepository : IGenericRepository<Facture>
    {
        Task<Facture?> GetWithDetailsAsync(Guid id);
        Task<IEnumerable<Facture>> GetByEntrepriseAsync(Guid entrepriseId);
        Task<IEnumerable<Facture>> GetByClientAsync(Guid clientId);
        Task<IEnumerable<Facture>> GetEnRetardAsync(Guid entrepriseId);
        Task<string> GenerateNumeroAsync(Guid entrepriseId);
    }
}
