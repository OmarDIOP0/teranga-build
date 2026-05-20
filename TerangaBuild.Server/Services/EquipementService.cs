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
    public class EquipementService : IEquipementService
    {
        private readonly IEquipementRepository _repo;
        private readonly IUnitOfWork _unitOfWork;
        private readonly IMapper _mapper;
        private readonly ApplicationDbContext _context;

        public EquipementService(IEquipementRepository repo, IUnitOfWork unitOfWork,
            IMapper mapper, ApplicationDbContext context)
        {
            _repo = repo; _unitOfWork = unitOfWork; _mapper = mapper; _context = context;
        }

        public async Task<ApiResponse<PagedResult<EquipementListDto>>> GetPagedAsync(EquipementFilterDto filter, Guid entrepriseId)
        {
            var query = _context.Equipements.Where(e => e.EntrepriseId == entrepriseId && !e.EstSupprime);

            if (!string.IsNullOrWhiteSpace(filter.Search))
                query = query.Where(e => e.Designation.Contains(filter.Search) || e.Code.Contains(filter.Search)
                    || (e.Immatriculation != null && e.Immatriculation.Contains(filter.Search)));
            if (filter.Type.HasValue) query = query.Where(e => e.Type == filter.Type.Value);
            if (filter.Statut.HasValue) query = query.Where(e => e.Statut == filter.Statut.Value);
            if (filter.Proprietaire.HasValue) query = query.Where(e => e.Proprietaire == filter.Proprietaire.Value);

            var seuil = DateTime.UtcNow.AddDays(30);
            if (filter.MaintenanceUrgenteSeulement == true)
                query = query.Where(e => e.DateProchaineRevision.HasValue && e.DateProchaineRevision.Value <= seuil);

            var total = await query.CountAsync();
            var items = await query.OrderBy(e => e.Designation)
                .Skip((filter.Page - 1) * filter.PageSize).Take(filter.PageSize)
                .Select(e => new EquipementListDto
                {
                    Id = e.Id, Code = e.Code, Designation = e.Designation,
                    Type = e.Type, Statut = e.Statut, Proprietaire = e.Proprietaire,
                    Marque = e.Marque, Immatriculation = e.Immatriculation,
                    DateProchaineRevision = e.DateProchaineRevision,
                    MaintenanceUrgente = e.DateProchaineRevision.HasValue && e.DateProchaineRevision.Value <= seuil
                }).ToListAsync();

            return ApiResponse<PagedResult<EquipementListDto>>.Ok(new PagedResult<EquipementListDto>
            { Items = items, TotalCount = total, Page = filter.Page, PageSize = filter.PageSize });
        }

        public async Task<ApiResponse<EquipementDto>> GetByIdAsync(Guid id, Guid entrepriseId)
        {
            var e = await _context.Equipements.Include(x => x.FournisseurLocation)
                .FirstOrDefaultAsync(x => x.Id == id && x.EntrepriseId == entrepriseId && !x.EstSupprime);
            if (e == null) return ApiResponse<EquipementDto>.Fail("Équipement introuvable.");
            var dto = _mapper.Map<EquipementDto>(e);
            dto.FournisseurNom = e.FournisseurLocation?.RaisonSociale;
            return ApiResponse<EquipementDto>.Ok(dto);
        }

        public async Task<ApiResponse<EquipementDto>> CreateAsync(CreateEquipementDto dto, Guid entrepriseId)
        {
            var code = await _repo.GenerateCodeAsync(entrepriseId);
            var e = _mapper.Map<Equipement>(dto);
            e.Code = code; e.EntrepriseId = entrepriseId;
            await _repo.AddAsync(e);
            await _unitOfWork.SaveChangesAsync();
            return ApiResponse<EquipementDto>.Created(_mapper.Map<EquipementDto>(e));
        }

        public async Task<ApiResponse<EquipementDto>> UpdateAsync(Guid id, UpdateEquipementDto dto, Guid entrepriseId)
        {
            var e = await _repo.GetByIdAsync(id);
            if (e == null || e.EntrepriseId != entrepriseId)
                return ApiResponse<EquipementDto>.Fail("Équipement introuvable.");

            if (dto.Designation != null) e.Designation = dto.Designation;
            if (dto.Type.HasValue) e.Type = dto.Type.Value;
            if (dto.Statut.HasValue) e.Statut = dto.Statut.Value;
            if (dto.Marque != null) e.Marque = dto.Marque;
            if (dto.Modele != null) e.Modele = dto.Modele;
            if (dto.Immatriculation != null) e.Immatriculation = dto.Immatriculation;
            if (dto.CoutLocationJournalier.HasValue) e.CoutLocationJournalier = dto.CoutLocationJournalier;
            if (dto.CompteurHeures.HasValue) e.CompteurHeures = dto.CompteurHeures;
            if (dto.CompteurKm.HasValue) e.CompteurKm = dto.CompteurKm;
            if (dto.DateDerniereRevision.HasValue) e.DateDerniereRevision = dto.DateDerniereRevision;
            if (dto.DateProchaineRevision.HasValue) e.DateProchaineRevision = dto.DateProchaineRevision;
            if (dto.NumeroAssurance != null) e.NumeroAssurance = dto.NumeroAssurance;
            if (dto.DateExpirationAssurance.HasValue) e.DateExpirationAssurance = dto.DateExpirationAssurance;
            if (dto.DateVisiteTechnique.HasValue) e.DateVisiteTechnique = dto.DateVisiteTechnique;
            if (dto.DateExpirationVisiteTechnique.HasValue) e.DateExpirationVisiteTechnique = dto.DateExpirationVisiteTechnique;
            if (dto.Notes != null) e.Notes = dto.Notes;
            e.ModifieLe = DateTime.UtcNow;

            await _unitOfWork.SaveChangesAsync();
            return ApiResponse<EquipementDto>.Ok(_mapper.Map<EquipementDto>(e));
        }

        public async Task<ApiResponse<bool>> DeleteAsync(Guid id, Guid entrepriseId)
        {
            var e = await _repo.GetByIdAsync(id);
            if (e == null || e.EntrepriseId != entrepriseId)
                return ApiResponse<bool>.Fail("Équipement introuvable.");
            e.EstSupprime = true; e.SupprimeLe = DateTime.UtcNow;
            await _unitOfWork.SaveChangesAsync();
            return ApiResponse<bool>.Ok(true, "Équipement supprimé.");
        }

        public async Task<ApiResponse<AffectationEquipementDto>> AffecterAsync(CreateAffectationEquipementDto dto, Guid entrepriseId)
        {
            var equipement = await _repo.GetByIdAsync(dto.EquipementId);
            if (equipement == null || equipement.EntrepriseId != entrepriseId)
                return ApiResponse<AffectationEquipementDto>.Fail("Équipement introuvable.");

            equipement.Statut = StatutEquipement.EnUtilisation;

            var affectation = new AffectationEquipement
            {
                EquipementId = dto.EquipementId,
                ChantierId = dto.ChantierId,
                DateDebut = dto.DateDebut,
                DateFin = dto.DateFin,
                Notes = dto.Notes,
                EstActif = true,
                EntrepriseId = entrepriseId
            };

            await _unitOfWork.Repository<AffectationEquipement>().AddAsync(affectation);
            await _unitOfWork.SaveChangesAsync();

            return ApiResponse<AffectationEquipementDto>.Created(new AffectationEquipementDto
            {
                Id = affectation.Id, EquipementId = affectation.EquipementId,
                EquipementDesignation = equipement.Designation,
                ChantierId = affectation.ChantierId,
                DateDebut = affectation.DateDebut, DateFin = affectation.DateFin,
                Notes = affectation.Notes
            });
        }

        public async Task<ApiResponse<MaintenanceEquipementDto>> AjouterMaintenanceAsync(CreateMaintenanceEquipementDto dto, Guid entrepriseId)
        {
            var equipement = await _repo.GetByIdAsync(dto.EquipementId);
            if (equipement == null || equipement.EntrepriseId != entrepriseId)
                return ApiResponse<MaintenanceEquipementDto>.Fail("Équipement introuvable.");

            equipement.Statut = StatutEquipement.EnMaintenance;
            equipement.DateDerniereRevision = dto.DateMaintenance;
            if (dto.DateProchaineRevision.HasValue)
                equipement.DateProchaineRevision = dto.DateProchaineRevision;

            var count = await _context.MaintenancesEquipement.CountAsync(m => m.EntrepriseId == entrepriseId) + 1;
            var maintenance = new MaintenanceEquipement
            {
                Code = $"MNT-{DateTime.UtcNow.Year}-{count:D4}",
                EquipementId = dto.EquipementId,
                TypeMaintenance = dto.TypeMaintenance,
                Description = dto.Description ?? dto.TypeMaintenance,
                DateDebut = dto.DateMaintenance,
                Cout = dto.Cout ?? 0,
                Prestataire = dto.Prestataire,
                EntrepriseId = entrepriseId
            };

            await _unitOfWork.Repository<MaintenanceEquipement>().AddAsync(maintenance);
            await _unitOfWork.SaveChangesAsync();

            return ApiResponse<MaintenanceEquipementDto>.Created(new MaintenanceEquipementDto
            {
                Id = maintenance.Id, EquipementId = maintenance.EquipementId,
                EquipementDesignation = equipement.Designation,
                TypeMaintenance = maintenance.TypeMaintenance, DateMaintenance = maintenance.DateDebut,
                Cout = maintenance.Cout, Description = maintenance.Description,
                Prestataire = maintenance.Prestataire
            });
        }

        public async Task<ApiResponse<IEnumerable<EquipementListDto>>> GetMaintenanceUrgentAsync(Guid entrepriseId)
        {
            var seuil = DateTime.UtcNow.AddDays(30);
            var items = await _context.Equipements
                .Where(e => e.EntrepriseId == entrepriseId && !e.EstSupprime
                    && e.DateProchaineRevision.HasValue && e.DateProchaineRevision.Value <= seuil)
                .Select(e => new EquipementListDto
                {
                    Id = e.Id, Code = e.Code, Designation = e.Designation,
                    Type = e.Type, Statut = e.Statut, Proprietaire = e.Proprietaire,
                    Marque = e.Marque, DateProchaineRevision = e.DateProchaineRevision,
                    MaintenanceUrgente = true
                }).ToListAsync();

            return ApiResponse<IEnumerable<EquipementListDto>>.Ok(items);
        }
    }
}
