using TerangaBuild.Server.Models.Entities.Commercial;

namespace TerangaBuild.Server.Repositories.Interfaces
{
    public interface IClientRepository : IGenericRepository<Client>
    {
        Task<IEnumerable<Client>> GetByEntrepriseAsync(Guid entrepriseId);
        Task<Client?> GetWithChantiersAsync(Guid id);
        Task<string> GenerateCodeAsync(Guid entrepriseId);
        Task<bool> CodeExistsAsync(string code, Guid entrepriseId);
    }
}
