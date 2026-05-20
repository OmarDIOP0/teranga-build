using TerangaBuild.Server.Models.Entities.Commercial;

namespace TerangaBuild.Server.Repositories.Interfaces
{
    public interface ISousTraitantRepository : IGenericRepository<SousTraitant>
    {
        Task<IEnumerable<SousTraitant>> GetByEntrepriseAsync(Guid entrepriseId);
    }
}
