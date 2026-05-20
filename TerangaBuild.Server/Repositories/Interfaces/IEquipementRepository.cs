using TerangaBuild.Server.Models.Entities.Stock;

namespace TerangaBuild.Server.Repositories.Interfaces
{
    public interface IEquipementRepository : IGenericRepository<Equipement>
    {
        Task<IEnumerable<Equipement>> GetByEntrepriseAsync(Guid entrepriseId);
        Task<IEnumerable<Equipement>> GetMaintenanceUrgentAsync(Guid entrepriseId);
        Task<string> GenerateCodeAsync(Guid entrepriseId);
        Task<bool> CodeExistsAsync(string code, Guid entrepriseId);
    }
}
