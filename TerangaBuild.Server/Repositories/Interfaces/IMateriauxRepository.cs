using TerangaBuild.Server.Models.Entities.Stock;

namespace TerangaBuild.Server.Repositories.Interfaces
{
    public interface IMateriauxRepository : IGenericRepository<Materiaux>
    {
        Task<IEnumerable<Materiaux>> GetByEntrepriseAsync(Guid entrepriseId);
        Task<IEnumerable<Materiaux>> GetEnAlerteAsync(Guid entrepriseId);
        Task<string> GenerateCodeAsync(Guid entrepriseId);
        Task<bool> CodeExistsAsync(string code, Guid entrepriseId);
    }
}
