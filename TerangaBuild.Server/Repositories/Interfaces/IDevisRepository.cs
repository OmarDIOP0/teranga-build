using TerangaBuild.Server.Models.Entities.Commercial;

namespace TerangaBuild.Server.Repositories.Interfaces
{
    public interface IDevisRepository : IGenericRepository<Devis>
    {
        Task<Devis?> GetWithLignesAsync(Guid id);
        Task<IEnumerable<Devis>> GetByEntrepriseAsync(Guid entrepriseId);
        Task<IEnumerable<Devis>> GetByClientAsync(Guid clientId);
        Task<string> GenerateNumeroAsync(Guid entrepriseId);
    }
}
