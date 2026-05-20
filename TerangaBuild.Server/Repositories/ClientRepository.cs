using Microsoft.EntityFrameworkCore;
using TerangaBuild.Server.Data;
using TerangaBuild.Server.Models.Entities.Commercial;
using TerangaBuild.Server.Repositories.Interfaces;

namespace TerangaBuild.Server.Repositories
{
    public class ClientRepository : GenericRepository<Client>, IClientRepository
    {
        public ClientRepository(ApplicationDbContext context) : base(context) { }

        public async Task<IEnumerable<Client>> GetByEntrepriseAsync(Guid entrepriseId)
            => await _dbSet.Where(c => c.EntrepriseId == entrepriseId && !c.EstSupprime)
                           .OrderBy(c => c.RaisonSociale).ToListAsync();

        public async Task<Client?> GetWithChantiersAsync(Guid id)
            => await _dbSet.Include(c => c.Chantiers)
                           .FirstOrDefaultAsync(c => c.Id == id && !c.EstSupprime);

        public async Task<string> GenerateCodeAsync(Guid entrepriseId)
        {
            var count = await _dbSet.CountAsync(c => c.EntrepriseId == entrepriseId) + 1;
            return $"CLI-{count:D3}";
        }

        public async Task<bool> CodeExistsAsync(string code, Guid entrepriseId)
            => await _dbSet.AnyAsync(c => c.Code == code && c.EntrepriseId == entrepriseId && !c.EstSupprime);
    }
}
