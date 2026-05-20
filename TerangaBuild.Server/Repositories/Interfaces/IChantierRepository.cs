using TerangaBuild.Server.Models.Entities.Chantiers;

namespace TerangaBuild.Server.Repositories.Interfaces
{
    public interface IChantierRepository : IGenericRepository<Chantier>
    {
        Task<Chantier?> GetWithDetailsAsync(Guid id);
        Task<IEnumerable<Chantier>> GetByEntrepriseAsync(Guid entrepriseId);
        Task<IEnumerable<Chantier>> GetByClientAsync(Guid clientId);
        Task<string> GenerateCodeAsync(Guid entrepriseId);
        Task<bool> CodeExistsAsync(string code, Guid entrepriseId);
    }
}
