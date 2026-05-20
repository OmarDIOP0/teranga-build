using AutoMapper;
using Microsoft.EntityFrameworkCore;
using TerangaBuild.Server.Data;
using TerangaBuild.Server.Models.Dtos;
using TerangaBuild.Server.Models.Entities.Rh;
using TerangaBuild.Server.Models.Enums;
using TerangaBuild.Server.Models.Responses;
using TerangaBuild.Server.Repositories.Interfaces;
using TerangaBuild.Server.Services.Interfaces;

namespace TerangaBuild.Server.Services
{
    public class EmployeService : IEmployeService
    {
        private readonly IEmployeRepository _employeRepo;
        private readonly IUnitOfWork _unitOfWork;
        private readonly IMapper _mapper;
        private readonly ApplicationDbContext _context;
        private readonly ILogger<EmployeService> _logger;

        public EmployeService(IEmployeRepository employeRepo, IUnitOfWork unitOfWork,
            IMapper mapper, ApplicationDbContext context, ILogger<EmployeService> logger)
        {
            _employeRepo = employeRepo; _unitOfWork = unitOfWork;
            _mapper = mapper; _context = context; _logger = logger;
        }

        public async Task<ApiResponse<PagedResult<EmployeListDto>>> GetPagedAsync(EmployeFilterDto filter, Guid entrepriseId)
        {
            var query = _context.Employes.Where(e => e.EntrepriseId == entrepriseId && !e.EstSupprime);

            if (!string.IsNullOrWhiteSpace(filter.Search))
                query = query.Where(e => e.Nom.Contains(filter.Search)
                    || e.Prenom.Contains(filter.Search) || e.Matricule.Contains(filter.Search)
                    || e.Poste.Contains(filter.Search));
            if (filter.Categorie.HasValue) query = query.Where(e => e.Categorie == filter.Categorie.Value);
            if (filter.TypeContrat.HasValue) query = query.Where(e => e.TypeContrat == filter.TypeContrat.Value);
            if (filter.Statut.HasValue) query = query.Where(e => e.Statut == filter.Statut.Value);

            var total = await query.CountAsync();
            var items = await query.OrderBy(e => e.Nom).ThenBy(e => e.Prenom)
                .Skip((filter.Page - 1) * filter.PageSize).Take(filter.PageSize)
                .Select(e => new EmployeListDto
                {
                    Id = e.Id, Matricule = e.Matricule, Nom = e.Nom, Prenom = e.Prenom,
                    Poste = e.Poste, Categorie = e.Categorie, TypeContrat = e.TypeContrat,
                    Telephone = e.Telephone, SalaireBase = e.SalaireBase, Statut = e.Statut
                }).ToListAsync();

            return ApiResponse<PagedResult<EmployeListDto>>.Ok(new PagedResult<EmployeListDto>
            { Items = items, TotalCount = total, Page = filter.Page, PageSize = filter.PageSize });
        }

        public async Task<ApiResponse<EmployeDto>> GetByIdAsync(Guid id, Guid entrepriseId)
        {
            var e = await _employeRepo.GetByIdAsync(id);
            if (e == null || e.EntrepriseId != entrepriseId)
                return ApiResponse<EmployeDto>.Fail("Employé introuvable.");
            return ApiResponse<EmployeDto>.Ok(_mapper.Map<EmployeDto>(e));
        }

        public async Task<ApiResponse<EmployeDto>> CreateAsync(CreateEmployeDto dto, Guid entrepriseId)
        {
            var matricule = await _employeRepo.GenerateMatriculeAsync(entrepriseId);
            var employe = _mapper.Map<Employe>(dto);
            employe.Matricule = matricule;
            employe.EntrepriseId = entrepriseId;

            await _employeRepo.AddAsync(employe);
            await _unitOfWork.SaveChangesAsync();

            _logger.LogInformation("Employé créé: {Matricule} - {Nom}", employe.Matricule, employe.Nom);
            return ApiResponse<EmployeDto>.Created(_mapper.Map<EmployeDto>(employe));
        }

        public async Task<ApiResponse<EmployeDto>> UpdateAsync(Guid id, UpdateEmployeDto dto, Guid entrepriseId)
        {
            var employe = await _employeRepo.GetByIdAsync(id);
            if (employe == null || employe.EntrepriseId != entrepriseId)
                return ApiResponse<EmployeDto>.Fail("Employé introuvable.");

            if (dto.Nom != null) employe.Nom = dto.Nom;
            if (dto.Prenom != null) employe.Prenom = dto.Prenom;
            if (dto.Adresse != null) employe.Adresse = dto.Adresse;
            if (dto.Ville != null) employe.Ville = dto.Ville;
            if (dto.Telephone != null) employe.Telephone = dto.Telephone;
            if (dto.Email != null) employe.Email = dto.Email;
            if (dto.Poste != null) employe.Poste = dto.Poste;
            if (dto.Categorie.HasValue) employe.Categorie = dto.Categorie.Value;
            if (dto.Qualification != null) employe.Qualification = dto.Qualification;
            if (dto.TypeContrat.HasValue) employe.TypeContrat = dto.TypeContrat.Value;
            if (dto.DateFinContrat.HasValue) employe.DateFinContrat = dto.DateFinContrat;
            if (dto.SalaireBase.HasValue) employe.SalaireBase = dto.SalaireBase.Value;
            if (dto.NumeroIPRES != null) employe.NumeroIPRES = dto.NumeroIPRES;
            if (dto.NumeroCSS != null) employe.NumeroCSS = dto.NumeroCSS;
            if (dto.Banque != null) employe.Banque = dto.Banque;
            if (dto.NumeroCompte != null) employe.NumeroCompte = dto.NumeroCompte;
            if (dto.SituationMatrimoniale != null) employe.SituationMatrimoniale = dto.SituationMatrimoniale;
            if (dto.NombreEnfants.HasValue) employe.NombreEnfants = dto.NombreEnfants.Value;
            if (dto.NombrePartsIR.HasValue) employe.NombrePartsIR = dto.NombrePartsIR.Value;
            if (dto.Notes != null) employe.Notes = dto.Notes;
            if (dto.Statut.HasValue) employe.Statut = dto.Statut.Value;
            employe.ModifieLe = DateTime.UtcNow;

            await _unitOfWork.SaveChangesAsync();
            return ApiResponse<EmployeDto>.Ok(_mapper.Map<EmployeDto>(employe));
        }

        public async Task<ApiResponse<bool>> DeleteAsync(Guid id, Guid entrepriseId)
        {
            var e = await _employeRepo.GetByIdAsync(id);
            if (e == null || e.EntrepriseId != entrepriseId)
                return ApiResponse<bool>.Fail("Employé introuvable.");
            e.EstSupprime = true; e.SupprimeLe = DateTime.UtcNow;
            await _unitOfWork.SaveChangesAsync();
            return ApiResponse<bool>.Ok(true, "Employé supprimé.");
        }

        public async Task<ApiResponse<IEnumerable<EmployeListDto>>> GetAllAsync(Guid entrepriseId)
        {
            var items = await _context.Employes
                .Where(e => e.EntrepriseId == entrepriseId && !e.EstSupprime && e.Statut == StatutGeneral.Actif)
                .OrderBy(e => e.Nom)
                .Select(e => new EmployeListDto
                {
                    Id = e.Id, Matricule = e.Matricule, Nom = e.Nom, Prenom = e.Prenom,
                    Poste = e.Poste, Categorie = e.Categorie, TypeContrat = e.TypeContrat,
                    Telephone = e.Telephone, SalaireBase = e.SalaireBase, Statut = e.Statut
                }).ToListAsync();

            return ApiResponse<IEnumerable<EmployeListDto>>.Ok(items);
        }

        public async Task<ApiResponse<PointageDto>> EnregistrerPointageAsync(CreatePointageDto dto, Guid entrepriseId)
        {
            var employe = await _employeRepo.GetByIdAsync(dto.EmployeId);
            if (employe == null || employe.EntrepriseId != entrepriseId)
                return ApiResponse<PointageDto>.Fail("Employé introuvable.");

            var existing = await _context.Pointages.FirstOrDefaultAsync(
                p => p.EmployeId == dto.EmployeId && p.DatePointage.Date == dto.Date.Date);
            if (existing != null)
                return ApiResponse<PointageDto>.Fail("Un pointage existe déjà pour cet employé à cette date.");

            var pointage = new Pointage
            {
                EmployeId = dto.EmployeId,
                DatePointage = dto.Date,
                Statut = dto.Statut,
                HeuresNormales = dto.HeuresTravaillees ?? 8,
                HeuresSupplementaires = dto.HeuresSupplementaires ?? 0,
                ChantierId = dto.ChantierId,
                Observations = dto.Notes,
                EntrepriseId = entrepriseId
            };

            await _unitOfWork.Repository<Pointage>().AddAsync(pointage);
            await _unitOfWork.SaveChangesAsync();

            return ApiResponse<PointageDto>.Created(new PointageDto
            {
                Id = pointage.Id, EmployeId = pointage.EmployeId,
                EmployeNom = $"{employe.Prenom} {employe.Nom}",
                Date = pointage.DatePointage, Statut = pointage.Statut,
                HeuresTravaillees = pointage.HeuresNormales,
                HeuresSupplementaires = pointage.HeuresSupplementaires,
                ChantierId = pointage.ChantierId,
                Notes = pointage.Observations
            });
        }

        public async Task<ApiResponse<IEnumerable<PointageDto>>> GetPointagesAsync(Guid employeId, DateTime? dateDebut, DateTime? dateFin)
        {
            var query = _context.Pointages.Include(p => p.Employe).Include(p => p.Chantier)
                .Where(p => p.EmployeId == employeId);

            if (dateDebut.HasValue) query = query.Where(p => p.DatePointage >= dateDebut.Value);
            if (dateFin.HasValue) query = query.Where(p => p.DatePointage <= dateFin.Value);

            var items = await query.OrderByDescending(p => p.DatePointage).Select(p => new PointageDto
            {
                Id = p.Id, EmployeId = p.EmployeId,
                EmployeNom = p.Employe.Prenom + " " + p.Employe.Nom,
                Date = p.DatePointage, Statut = p.Statut,
                HeuresTravaillees = p.HeuresNormales, HeuresSupplementaires = p.HeuresSupplementaires,
                ChantierId = p.ChantierId,
                ChantierNom = p.Chantier != null ? p.Chantier.Nom : null,
                Notes = p.Observations
            }).ToListAsync();

            return ApiResponse<IEnumerable<PointageDto>>.Ok(items);
        }

        public async Task<ApiResponse<bool>> PointageBulkAsync(CreatePointageBulkDto dto, Guid entrepriseId)
        {
            foreach (var p in dto.Pointages)
            {
                p.Date = dto.Date;
                if (dto.ChantierId.HasValue) p.ChantierId = dto.ChantierId;
                await EnregistrerPointageAsync(p, entrepriseId);
            }
            return ApiResponse<bool>.Ok(true, $"{dto.Pointages.Count} pointages enregistrés.");
        }

        public async Task<ApiResponse<CongeDto>> DemanderCongeAsync(CreateCongeDto dto, Guid entrepriseId)
        {
            var employe = await _employeRepo.GetByIdAsync(dto.EmployeId);
            if (employe == null || employe.EntrepriseId != entrepriseId)
                return ApiResponse<CongeDto>.Fail("Employé introuvable.");

            if (dto.DateFin < dto.DateDebut)
                return ApiResponse<CongeDto>.Fail("La date de fin doit être après la date de début.");

            var nbJours = (int)(dto.DateFin - dto.DateDebut).TotalDays + 1;
            var count = await _context.DemandesConge.CountAsync(c => c.EntrepriseId == entrepriseId) + 1;

            var conge = new DemandeConge
            {
                Code = $"CNG-{DateTime.UtcNow.Year}-{count:D4}",
                EmployeId = dto.EmployeId,
                TypeConge = dto.TypeConge,
                DateDebut = dto.DateDebut,
                DateFin = dto.DateFin,
                NombreJours = nbJours,
                Motif = dto.Motif,
                Statut = StatutConge.Demande,
                EntrepriseId = entrepriseId
            };

            await _unitOfWork.Repository<DemandeConge>().AddAsync(conge);
            await _unitOfWork.SaveChangesAsync();

            return ApiResponse<CongeDto>.Created(new CongeDto
            {
                Id = conge.Id, EmployeId = conge.EmployeId,
                EmployeNom = $"{employe.Prenom} {employe.Nom}",
                DateDebut = conge.DateDebut, DateFin = conge.DateFin,
                NombreJours = conge.NombreJours, TypeConge = conge.TypeConge,
                Motif = conge.Motif, Statut = conge.Statut, CreeLe = conge.CreeLe
            });
        }

        public async Task<ApiResponse<CongeDto>> ValiderCongeAsync(Guid id, ValiderCongeDto dto, Guid entrepriseId)
        {
            var conge = await _context.DemandesConge.Include(c => c.Employe)
                .FirstOrDefaultAsync(c => c.Id == id && c.EntrepriseId == entrepriseId);
            if (conge == null) return ApiResponse<CongeDto>.Fail("Demande de congé introuvable.");

            conge.Statut = dto.Approuve ? StatutConge.Approuve : StatutConge.Refuse;
            conge.DateDecision = DateTime.UtcNow;
            if (!dto.Approuve) conge.MotifRefus = dto.Commentaire;
            await _unitOfWork.SaveChangesAsync();

            return ApiResponse<CongeDto>.Ok(new CongeDto
            {
                Id = conge.Id, EmployeId = conge.EmployeId,
                EmployeNom = $"{conge.Employe.Prenom} {conge.Employe.Nom}",
                DateDebut = conge.DateDebut, DateFin = conge.DateFin,
                NombreJours = conge.NombreJours, TypeConge = conge.TypeConge,
                Motif = conge.Motif, Statut = conge.Statut,
                CommentaireValidation = dto.Commentaire, CreeLe = conge.CreeLe
            });
        }

        public async Task<ApiResponse<IEnumerable<CongeDto>>> GetCongesAsync(Guid entrepriseId, StatutConge? statut = null)
        {
            var query = _context.DemandesConge.Include(c => c.Employe)
                .Where(c => c.EntrepriseId == entrepriseId && !c.EstSupprime);
            if (statut.HasValue) query = query.Where(c => c.Statut == statut.Value);

            var items = await query.OrderByDescending(c => c.CreeLe).Select(c => new CongeDto
            {
                Id = c.Id, EmployeId = c.EmployeId,
                EmployeNom = c.Employe.Prenom + " " + c.Employe.Nom,
                DateDebut = c.DateDebut, DateFin = c.DateFin,
                NombreJours = c.NombreJours, TypeConge = c.TypeConge,
                Motif = c.Motif, Statut = c.Statut, CreeLe = c.CreeLe
            }).ToListAsync();

            return ApiResponse<IEnumerable<CongeDto>>.Ok(items);
        }
    }
}
