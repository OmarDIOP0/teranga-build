using Microsoft.EntityFrameworkCore;
using TerangaBuild.Server.Data;
using TerangaBuild.Server.Models.Entities.Commercial;
using TerangaBuild.Server.Repositories.Interfaces;

namespace TerangaBuild.Server.Repositories
{
    public class SousTraitantRepository : GenericRepository<SousTraitant>, ISousTraitantRepository
    {
        public SousTraitantRepository(ApplicationDbContext context) : base(context) { }

        public async Task<IEnumerable<SousTraitant>> GetByEntrepriseAsync(Guid entrepriseId)
            => await _dbSet.Where(s => s.EntrepriseId == entrepriseId && !s.EstSupprime)
                           .OrderBy(s => s.RaisonSociale).ToListAsync();
    }
}
