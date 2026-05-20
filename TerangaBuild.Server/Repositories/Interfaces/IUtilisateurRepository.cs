using TerangaBuild.Server.Models.Entities.Base;

namespace TerangaBuild.Server.Repositories.Interfaces
{
    public interface IUtilisateurRepository : IGenericRepository<Utilisateur>
    {
        Task<Utilisateur?> GetByEmailAsync(string email);
        Task<Utilisateur?> GetByIdWithTokensAsync(Guid id);
        Task<IEnumerable<Utilisateur>> GetByEntrepriseAsync(Guid entrepriseId);
        Task<bool> EmailExistsAsync(string email, Guid? excludeId = null);
    }
}
