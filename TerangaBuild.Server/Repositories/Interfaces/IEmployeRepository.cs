using TerangaBuild.Server.Models.Entities.Rh;

namespace TerangaBuild.Server.Repositories.Interfaces
{
    public interface IEmployeRepository : IGenericRepository<Employe>
    {
        Task<IEnumerable<Employe>> GetByEntrepriseAsync(Guid entrepriseId);
        Task<Employe?> GetByMatriculeAsync(string matricule, Guid entrepriseId);
        Task<string> GenerateMatriculeAsync(Guid entrepriseId);
        Task<bool> MatriculeExistsAsync(string matricule, Guid entrepriseId, Guid? excludeId = null);
    }
}
