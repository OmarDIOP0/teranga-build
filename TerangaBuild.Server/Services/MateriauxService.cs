using AutoMapper;
using Microsoft.EntityFrameworkCore;
using TerangaBuild.Server.Data;
using TerangaBuild.Server.Models.Dtos;
using TerangaBuild.Server.Models.Entities.Stock;
using TerangaBuild.Server.Models.Enums;
using TerangaBuild.Server.Models.Responses;
using TerangaBuild.Server.Repositories.Interfaces;
using TerangaBuild.Server.Services.Interfaces;

namespace TerangaBuild.Server.Services
{
    public class MateriauxService : IMateriauxService
    {
        private readonly IMateriauxRepository _repo;
        private readonly IUnitOfWork _unitOfWork;
        private readonly IMapper _mapper;
        private readonly ApplicationDbContext _context;

        public MateriauxService(IMateriauxRepository repo, IUnitOfWork unitOfWork,
            IMapper mapper, ApplicationDbContext context)
        {
            _repo = repo; _unitOfWork = unitOfWork; _mapper = mapper; _context = context;
        }

        public async Task<ApiResponse<PagedResult<MateriauListDto>>> GetPagedAsync(MateriauFilterDto filter, Guid entrepriseId)
        {
            var query = _context.Materiaux.Where(m => m.EntrepriseId == entrepriseId && !m.EstSupprime);

            if (!string.IsNullOrWhiteSpace(filter.Search))
                query = query.Where(m => m.Designation.Contains(filter.Search) || m.Code.Contains(filter.Search));
            if (filter.Categorie.HasValue) query = query.Where(m => m.Categorie == filter.Categorie.Value);
            if (filter.EnAlerteSeulement == true) query = query.Where(m => m.StockActuel <= m.SeuilAlerte);
            if (filter.Statut.HasValue) query = query.Where(m => m.Statut == filter.Statut.Value);

            var total = await query.CountAsync();
            var items = await query.OrderBy(m => m.Designation)
                .Skip((filter.Page - 1) * filter.PageSize).Take(filter.PageSize)
                .Select(m => new MateriauListDto
                {
                    Id = m.Id, Code = m.Code, Designation = m.Designation,
                    Categorie = m.Categorie, Unite = m.Unite, PrixUnitaire = m.PrixUnitaire,
                    StockActuel = m.StockActuel, SeuilAlerte = m.SeuilAlerte,
                    EnAlerte = m.StockActuel <= m.SeuilAlerte, Statut = m.Statut
                }).ToListAsync();

            return ApiResponse<PagedResult<MateriauListDto>>.Ok(new PagedResult<MateriauListDto>
            { Items = items, TotalCount = total, Page = filter.Page, PageSize = filter.PageSize });
        }

        public async Task<ApiResponse<MateriauDto>> GetByIdAsync(Guid id, Guid entrepriseId)
        {
            var m = await _context.Materiaux.Include(x => x.FournisseurPrincipal)
                .FirstOrDefaultAsync(x => x.Id == id && x.EntrepriseId == entrepriseId && !x.EstSupprime);
            if (m == null) return ApiResponse<MateriauDto>.Fail("Matériau introuvable.");
            var dto = _mapper.Map<MateriauDto>(m);
            dto.FournisseurNom = m.FournisseurPrincipal?.RaisonSociale;
            return ApiResponse<MateriauDto>.Ok(dto);
        }

        public async Task<ApiResponse<MateriauDto>> CreateAsync(CreateMateriauDto dto, Guid entrepriseId)
        {
            var code = await _repo.GenerateCodeAsync(entrepriseId);
            var m = _mapper.Map<Materiaux>(dto);
            m.Code = code; m.EntrepriseId = entrepriseId;
            await _repo.AddAsync(m);
            await _unitOfWork.SaveChangesAsync();
            return ApiResponse<MateriauDto>.Created(_mapper.Map<MateriauDto>(m));
        }

        public async Task<ApiResponse<MateriauDto>> UpdateAsync(Guid id, UpdateMateriauDto dto, Guid entrepriseId)
        {
            var m = await _repo.GetByIdAsync(id);
            if (m == null || m.EntrepriseId != entrepriseId)
                return ApiResponse<MateriauDto>.Fail("Matériau introuvable.");

            if (dto.Designation != null) m.Designation = dto.Designation;
            if (dto.Description != null) m.Description = dto.Description;
            if (dto.Categorie.HasValue) m.Categorie = dto.Categorie.Value;
            if (dto.Unite != null) m.Unite = dto.Unite;
            if (dto.PrixUnitaire.HasValue) m.PrixUnitaire = dto.PrixUnitaire.Value;
            if (dto.SeuilAlerte.HasValue) m.SeuilAlerte = dto.SeuilAlerte.Value;
            if (dto.StockMinimum.HasValue) m.StockMinimum = dto.StockMinimum;
            if (dto.StockMaximum.HasValue) m.StockMaximum = dto.StockMaximum;
            if (dto.Emplacement != null) m.Emplacement = dto.Emplacement;
            if (dto.FournisseurPrincipalId.HasValue) m.FournisseurPrincipalId = dto.FournisseurPrincipalId;
            if (dto.ReferenceFournisseur != null) m.ReferenceFournisseur = dto.ReferenceFournisseur;
            if (dto.Statut.HasValue) m.Statut = dto.Statut.Value;
            m.ModifieLe = DateTime.UtcNow;

            await _unitOfWork.SaveChangesAsync();
            return ApiResponse<MateriauDto>.Ok(_mapper.Map<MateriauDto>(m));
        }

        public async Task<ApiResponse<bool>> DeleteAsync(Guid id, Guid entrepriseId)
        {
            var m = await _repo.GetByIdAsync(id);
            if (m == null || m.EntrepriseId != entrepriseId)
                return ApiResponse<bool>.Fail("Matériau introuvable.");
            m.EstSupprime = true; m.SupprimeLe = DateTime.UtcNow;
            await _unitOfWork.SaveChangesAsync();
            return ApiResponse<bool>.Ok(true, "Matériau supprimé.");
        }

        public async Task<ApiResponse<IEnumerable<MateriauListDto>>> GetEnAlerteAsync(Guid entrepriseId)
        {
            var items = await _context.Materiaux
                .Where(m => m.EntrepriseId == entrepriseId && !m.EstSupprime
                    && m.StockActuel <= m.SeuilAlerte && m.Statut == StatutGeneral.Actif)
                .OrderBy(m => m.Designation)
                .Select(m => new MateriauListDto
                {
                    Id = m.Id, Code = m.Code, Designation = m.Designation,
                    Categorie = m.Categorie, Unite = m.Unite, PrixUnitaire = m.PrixUnitaire,
                    StockActuel = m.StockActuel, SeuilAlerte = m.SeuilAlerte, EnAlerte = true, Statut = m.Statut
                }).ToListAsync();

            return ApiResponse<IEnumerable<MateriauListDto>>.Ok(items);
        }

        public async Task<ApiResponse<MouvementStockDto>> EnregistrerMouvementAsync(CreateMouvementStockDto dto, Guid entrepriseId)
        {
            var materiaux = await _repo.GetByIdAsync(dto.MateriauxId);
            if (materiaux == null || materiaux.EntrepriseId != entrepriseId)
                return ApiResponse<MouvementStockDto>.Fail("Matériau introuvable.");

            var stockAvant = materiaux.StockActuel;

            if (dto.Type == TypeMouvementStock.Sortie || dto.Type == TypeMouvementStock.Perte
                || dto.Type == TypeMouvementStock.Transfert)
            {
                if (materiaux.StockActuel < dto.Quantite)
                    return ApiResponse<MouvementStockDto>.Fail($"Stock insuffisant. Stock actuel: {materiaux.StockActuel} {materiaux.Unite}");
                materiaux.StockActuel -= dto.Quantite;
            }
            else if (dto.Type == TypeMouvementStock.Entree || dto.Type == TypeMouvementStock.Retour)
            {
                materiaux.StockActuel += dto.Quantite;
                if (dto.PrixUnitaire.HasValue)
                {
                    var totalValeur = (materiaux.PrixUnitaireMoyen ?? materiaux.PrixUnitaire) * stockAvant
                        + dto.PrixUnitaire.Value * dto.Quantite;
                    materiaux.PrixUnitaireMoyen = totalValeur / materiaux.StockActuel;
                }
            }
            else if (dto.Type == TypeMouvementStock.Inventaire)
            {
                materiaux.StockActuel = dto.Quantite;
            }

            var mouvement = new MouvementStock
            {
                Code = $"MVT-{DateTime.UtcNow.Year}-{Guid.NewGuid().ToString()[..6].ToUpper()}",
                MateriauxId = dto.MateriauxId,
                TypeMouvement = dto.Type,
                Quantite = dto.Quantite,
                StockAvant = stockAvant,
                StockApres = materiaux.StockActuel,
                ReferenceDocument = dto.Reference,
                Motif = dto.Motif,
                ChantierId = dto.ChantierId,
                PrixUnitaire = dto.PrixUnitaire ?? materiaux.PrixUnitaire,
                EntrepriseId = entrepriseId
            };

            await _unitOfWork.Repository<MouvementStock>().AddAsync(mouvement);
            await _unitOfWork.SaveChangesAsync();

            return ApiResponse<MouvementStockDto>.Created(new MouvementStockDto
            {
                Id = mouvement.Id, MateriauxId = mouvement.MateriauxId,
                MateriauDesignation = materiaux.Designation,
                Type = mouvement.TypeMouvement, Quantite = mouvement.Quantite,
                StockAvant = mouvement.StockAvant, StockApres = mouvement.StockApres,
                Reference = mouvement.ReferenceDocument, Motif = mouvement.Motif,
                ChantierId = mouvement.ChantierId, CreeLe = mouvement.CreeLe
            });
        }

        public async Task<ApiResponse<IEnumerable<MouvementStockDto>>> GetMouvementsAsync(Guid materiauxId)
        {
            var items = await _context.MouvementsStock
                .Include(m => m.Materiaux)
                .Include(m => m.Chantier)
                .Where(m => m.MateriauxId == materiauxId)
                .OrderByDescending(m => m.CreeLe)
                .Select(m => new MouvementStockDto
                {
                    Id = m.Id, MateriauxId = m.MateriauxId,
                    MateriauDesignation = m.Materiaux.Designation,
                    Type = m.TypeMouvement, Quantite = m.Quantite,
                    StockAvant = m.StockAvant, StockApres = m.StockApres,
                    Reference = m.ReferenceDocument, Motif = m.Motif,
                    ChantierId = m.ChantierId,
                    ChantierNom = m.Chantier != null ? m.Chantier.Nom : null,
                    CreeLe = m.CreeLe
                }).ToListAsync();

            return ApiResponse<IEnumerable<MouvementStockDto>>.Ok(items);
        }
    }
}
