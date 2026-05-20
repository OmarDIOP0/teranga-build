using Microsoft.EntityFrameworkCore;
using TerangaBuild.Server.Data;
using TerangaBuild.Server.Models.Entities.Rh;
using TerangaBuild.Server.Repositories.Interfaces;

namespace TerangaBuild.Server.Repositories
{
    public class EmployeRepository : GenericRepository<Employe>, IEmployeRepository
    {
        public EmployeRepository(ApplicationDbContext context) : base(context) { }

        public async Task<IEnumerable<Employe>> GetByEntrepriseAsync(Guid entrepriseId)
            => await _dbSet.Where(e => e.EntrepriseId == entrepriseId && !e.EstSupprime)
                           .OrderBy(e => e.Nom).ToListAsync();

        public async Task<Employe?> GetByMatriculeAsync(string matricule, Guid entrepriseId)
            => await _dbSet.FirstOrDefaultAsync(e => e.Matricule == matricule
                && e.EntrepriseId == entrepriseId && !e.EstSupprime);

        public async Task<string> GenerateMatriculeAsync(Guid entrepriseId)
        {
            var count = await _dbSet.CountAsync(e => e.EntrepriseId == entrepriseId) + 1;
            return $"EMP-{count:D4}";
        }

        public async Task<bool> MatriculeExistsAsync(string matricule, Guid entrepriseId, Guid? excludeId = null)
        {
            var query = _dbSet.Where(e => e.Matricule == matricule
                && e.EntrepriseId == entrepriseId && !e.EstSupprime);
            if (excludeId.HasValue) query = query.Where(e => e.Id != excludeId.Value);
            return await query.AnyAsync();
        }
    }
}
