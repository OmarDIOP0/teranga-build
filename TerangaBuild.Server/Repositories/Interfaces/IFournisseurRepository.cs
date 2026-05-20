using TerangaBuild.Server.Models.Entities.Achat;

namespace TerangaBuild.Server.Repositories.Interfaces
{
    public interface IFournisseurRepository : IGenericRepository<Fournisseur>
    {
        Task<IEnumerable<Fournisseur>> GetByEntrepriseAsync(Guid entrepriseId);
        Task<string> GenerateCodeAsync(Guid entrepriseId);
        Task<bool> CodeExistsAsync(string code, Guid entrepriseId);
    }
}
