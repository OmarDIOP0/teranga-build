using AutoMapper;
using Microsoft.EntityFrameworkCore;
using TerangaBuild.Server.Data;
using TerangaBuild.Server.Models.Dtos;
using TerangaBuild.Server.Models.Entities.Chantiers;
using TerangaBuild.Server.Models.Enums;
using TerangaBuild.Server.Models.Responses;
using TerangaBuild.Server.Repositories.Interfaces;
using TerangaBuild.Server.Services.Interfaces;

namespace TerangaBuild.Server.Services
{
    public class ChantierService : IChantierService
    {
        private readonly IChantierRepository _chantierRepo;
        private readonly IUnitOfWork _unitOfWork;
        private readonly IMapper _mapper;
        private readonly ApplicationDbContext _context;
        private readonly ILogger<ChantierService> _logger;

        public ChantierService(
            IChantierRepository chantierRepo,
            IUnitOfWork unitOfWork,
            IMapper mapper,
            ApplicationDbContext context,
            ILogger<ChantierService> logger)
        {
            _chantierRepo = chantierRepo;
            _unitOfWork = unitOfWork;
            _mapper = mapper;
            _context = context;
            _logger = logger;
        }

        public async Task<ApiResponse<PagedResult<ChantierListDto>>> GetPagedAsync(ChantierFilterDto filter, Guid entrepriseId)
        {
            var query = _context.Chantiers
                .Include(c => c.Client)
                .Where(c => c.EntrepriseId == entrepriseId && !c.EstSupprime);

            if (!string.IsNullOrWhiteSpace(filter.Search))
                query = query.Where(c => c.Nom.Contains(filter.Search) || c.Code.Contains(filter.Search));
            if (filter.Type.HasValue) query = query.Where(c => c.Type == filter.Type.Value);
            if (filter.Statut.HasValue) query = query.Where(c => c.Statut == filter.Statut.Value);
            if (filter.Priorite.HasValue) query = query.Where(c => c.Priorite == filter.Priorite.Value);
            if (filter.ClientId.HasValue) query = query.Where(c => c.ClientId == filter.ClientId.Value);
            if (!string.IsNullOrWhiteSpace(filter.Ville)) query = query.Where(c => c.Ville != null && c.Ville.Contains(filter.Ville));
            if (filter.DateDebutMin.HasValue) query = query.Where(c => c.DateDebutPrevue >= filter.DateDebutMin.Value);
            if (filter.DateDebutMax.HasValue) query = query.Where(c => c.DateDebutPrevue <= filter.DateDebutMax.Value);

            var total = await query.CountAsync();
            query = filter.SortDesc
                ? query.OrderByDescending(c => c.CreeLe)
                : query.OrderBy(c => c.Nom);

            var items = await query.Skip((filter.Page - 1) * filter.PageSize).Take(filter.PageSize).ToListAsync();

            return ApiResponse<PagedResult<ChantierListDto>>.Ok(new PagedResult<ChantierListDto>
            {
                Items = _mapper.Map<IEnumerable<ChantierListDto>>(items),
                TotalCount = total,
                Page = filter.Page,
                PageSize = filter.PageSize
            });
        }

        public async Task<ApiResponse<ChantierDto>> GetByIdAsync(Guid id, Guid entrepriseId)
        {
            var chantier = await _chantierRepo.GetWithDetailsAsync(id);
            if (chantier == null || chantier.EntrepriseId != entrepriseId)
                return ApiResponse<ChantierDto>.Fail("Chantier introuvable.");

            return ApiResponse<ChantierDto>.Ok(_mapper.Map<ChantierDto>(chantier));
        }

        public async Task<ApiResponse<ChantierDto>> CreateAsync(CreateChantierDto dto, Guid entrepriseId)
        {
            var code = await _chantierRepo.GenerateCodeAsync(entrepriseId);
            var chantier = _mapper.Map<Chantier>(dto);
            chantier.Code = code;
            chantier.EntrepriseId = entrepriseId;
            chantier.Statut = StatutChantier.Planifie;

            await _chantierRepo.AddAsync(chantier);
            await _unitOfWork.SaveChangesAsync();

            _logger.LogInformation("Chantier créé: {Code} - {Nom}", chantier.Code, chantier.Nom);
            var created = await _chantierRepo.GetWithDetailsAsync(chantier.Id);
            return ApiResponse<ChantierDto>.Created(_mapper.Map<ChantierDto>(created));
        }

        public async Task<ApiResponse<ChantierDto>> UpdateAsync(Guid id, UpdateChantierDto dto, Guid entrepriseId)
        {
            var chantier = await _chantierRepo.GetByIdAsync(id);
            if (chantier == null || chantier.EntrepriseId != entrepriseId)
                return ApiResponse<ChantierDto>.Fail("Chantier introuvable.");

            _mapper.Map(dto, chantier);
            chantier.ModifieLe = DateTime.UtcNow;

            await _chantierRepo.UpdateAsync(chantier);
            await _unitOfWork.SaveChangesAsync();

            var updated = await _chantierRepo.GetWithDetailsAsync(id);
            return ApiResponse<ChantierDto>.Ok(_mapper.Map<ChantierDto>(updated));
        }

        public async Task<ApiResponse<bool>> DeleteAsync(Guid id, Guid entrepriseId)
        {
            var chantier = await _chantierRepo.GetByIdAsync(id);
            if (chantier == null || chantier.EntrepriseId != entrepriseId)
                return ApiResponse<bool>.Fail("Chantier introuvable.");

            chantier.EstSupprime = true;
            chantier.SupprimeLe = DateTime.UtcNow;
            await _unitOfWork.SaveChangesAsync();

            return ApiResponse<bool>.Ok(true, "Chantier supprimé.");
        }

        public async Task<ApiResponse<ChantierStatsDto>> GetStatsAsync(Guid entrepriseId)
        {
            var chantiers = await _context.Chantiers
                .Where(c => c.EntrepriseId == entrepriseId && !c.EstSupprime)
                .ToListAsync();

            var stats = new ChantierStatsDto
            {
                Total = chantiers.Count,
                EnCours = chantiers.Count(c => c.Statut == StatutChantier.EnCours),
                Termines = chantiers.Count(c => c.Statut == StatutChantier.Termine),
                Planifies = chantiers.Count(c => c.Statut == StatutChantier.Planifie),
                Suspendus = chantiers.Count(c => c.Statut == StatutChantier.Suspendu),
                BudgetTotal = chantiers.Sum(c => c.BudgetPrevisionnel),
                MontantDepenseTotal = chantiers.Sum(c => c.MontantDepense),
                MontantFactureTotal = chantiers.Sum(c => c.MontantFacture),
                AvancementMoyen = chantiers.Count > 0 ? chantiers.Average(c => c.PourcentageAvancement) : 0
            };

            return ApiResponse<ChantierStatsDto>.Ok(stats);
        }
    }
}
