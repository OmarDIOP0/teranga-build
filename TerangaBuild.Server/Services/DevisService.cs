using AutoMapper;
using Microsoft.EntityFrameworkCore;
using TerangaBuild.Server.Data;
using TerangaBuild.Server.Models.Dtos;
using TerangaBuild.Server.Models.Entities.Commercial;
using TerangaBuild.Server.Models.Enums;
using TerangaBuild.Server.Models.Responses;
using TerangaBuild.Server.Repositories.Interfaces;
using TerangaBuild.Server.Services.Interfaces;

namespace TerangaBuild.Server.Services
{
    public class DevisService : IDevisService
    {
        private readonly IDevisRepository _devisRepo;
        private readonly IFactureRepository _factureRepo;
        private readonly IUnitOfWork _unitOfWork;
        private readonly IMapper _mapper;
        private readonly ApplicationDbContext _context;
        private readonly ILogger<DevisService> _logger;

        public DevisService(IDevisRepository devisRepo, IFactureRepository factureRepo,
            IUnitOfWork unitOfWork, IMapper mapper, ApplicationDbContext context,
            ILogger<DevisService> logger)
        {
            _devisRepo = devisRepo; _factureRepo = factureRepo;
            _unitOfWork = unitOfWork; _mapper = mapper; _context = context; _logger = logger;
        }

        public async Task<ApiResponse<PagedResult<DevisListDto>>> GetPagedAsync(DevisFilterDto filter, Guid entrepriseId)
        {
            var query = _context.Devis.Include(d => d.Client).Include(d => d.Chantier)
                .Where(d => d.EntrepriseId == entrepriseId && !d.EstSupprime);

            if (!string.IsNullOrWhiteSpace(filter.Search))
                query = query.Where(d => d.Numero.Contains(filter.Search) || d.Objet.Contains(filter.Search));
            if (filter.Type.HasValue) query = query.Where(d => d.Type == filter.Type.Value);
            if (filter.Statut.HasValue) query = query.Where(d => d.Statut == filter.Statut.Value);
            if (filter.ClientId.HasValue) query = query.Where(d => d.ClientId == filter.ClientId.Value);
            if (filter.ChantierId.HasValue) query = query.Where(d => d.ChantierId == filter.ChantierId.Value);
            if (filter.DateDebut.HasValue) query = query.Where(d => d.DateDevis >= filter.DateDebut.Value);
            if (filter.DateFin.HasValue) query = query.Where(d => d.DateDevis <= filter.DateFin.Value);

            var total = await query.CountAsync();
            query = filter.SortDesc
                ? query.OrderByDescending(d => d.DateDevis)
                : query.OrderBy(d => d.DateDevis);

            var items = await query.Skip((filter.Page - 1) * filter.PageSize).Take(filter.PageSize)
                .Select(d => new DevisListDto
                {
                    Id = d.Id, Numero = d.Numero, Objet = d.Objet, Type = d.Type,
                    Statut = d.Statut, DateDevis = d.DateDevis, DateValidite = d.DateValidite,
                    MontantTTC = d.MontantTTC,
                    ClientNom = d.Client.RaisonSociale,
                    ChantierNom = d.Chantier != null ? d.Chantier.Nom : null
                }).ToListAsync();

            return ApiResponse<PagedResult<DevisListDto>>.Ok(new PagedResult<DevisListDto>
            { Items = items, TotalCount = total, Page = filter.Page, PageSize = filter.PageSize });
        }

        public async Task<ApiResponse<DevisDto>> GetByIdAsync(Guid id, Guid entrepriseId)
        {
            var devis = await _devisRepo.GetWithLignesAsync(id);
            if (devis == null || devis.EntrepriseId != entrepriseId)
                return ApiResponse<DevisDto>.Fail("Devis introuvable.");

            var dto = MapDevisDto(devis);
            return ApiResponse<DevisDto>.Ok(dto);
        }

        public async Task<ApiResponse<DevisDto>> CreateAsync(CreateDevisDto dto, Guid entrepriseId)
        {
            var numero = await _devisRepo.GenerateNumeroAsync(entrepriseId);
            var devis = new Devis
            {
                Numero = numero,
                Objet = dto.Objet,
                Description = dto.Description,
                Type = dto.Type,
                Statut = StatutDevis.Brouillon,
                DateDevis = dto.DateDevis,
                DelaiValiditeJours = dto.DelaiValiditeJours,
                DateValidite = dto.DateDevis.AddDays(dto.DelaiValiditeJours),
                TauxTVA = dto.TauxTVA,
                TauxRemise = dto.TauxRemise,
                DelaiExecutionJours = dto.DelaiExecutionJours,
                ConditionsPaiement = dto.ConditionsPaiement,
                Notes = dto.Notes,
                ConditionsParticulieres = dto.ConditionsParticulieres,
                ClientId = dto.ClientId,
                ChantierId = dto.ChantierId,
                EntrepriseId = entrepriseId
            };

            CalculerMontants(devis, dto.Lignes);

            await _devisRepo.AddAsync(devis);
            await _unitOfWork.SaveChangesAsync();

            _logger.LogInformation("Devis créé: {Numero}", devis.Numero);
            var created = await _devisRepo.GetWithLignesAsync(devis.Id);
            return ApiResponse<DevisDto>.Created(MapDevisDto(created!));
        }

        public async Task<ApiResponse<DevisDto>> UpdateAsync(Guid id, UpdateDevisDto dto, Guid entrepriseId)
        {
            var devis = await _devisRepo.GetWithLignesAsync(id);
            if (devis == null || devis.EntrepriseId != entrepriseId)
                return ApiResponse<DevisDto>.Fail("Devis introuvable.");
            if (devis.Statut != StatutDevis.Brouillon && devis.Statut != StatutDevis.EnRevision)
                return ApiResponse<DevisDto>.Fail("Ce devis ne peut plus être modifié.");

            if (dto.Objet != null) devis.Objet = dto.Objet;
            if (dto.Description != null) devis.Description = dto.Description;
            if (dto.Type.HasValue) devis.Type = dto.Type.Value;
            if (dto.DateDevis.HasValue) devis.DateDevis = dto.DateDevis.Value;
            if (dto.DelaiValiditeJours.HasValue)
            {
                devis.DelaiValiditeJours = dto.DelaiValiditeJours.Value;
                devis.DateValidite = devis.DateDevis.AddDays(dto.DelaiValiditeJours.Value);
            }
            if (dto.TauxTVA.HasValue) devis.TauxTVA = dto.TauxTVA.Value;
            if (dto.TauxRemise.HasValue) devis.TauxRemise = dto.TauxRemise.Value;
            if (dto.DelaiExecutionJours.HasValue) devis.DelaiExecutionJours = dto.DelaiExecutionJours;
            if (dto.ConditionsPaiement != null) devis.ConditionsPaiement = dto.ConditionsPaiement;
            if (dto.Notes != null) devis.Notes = dto.Notes;
            if (dto.ChantierId.HasValue) devis.ChantierId = dto.ChantierId;
            if (dto.Lignes != null) CalculerMontants(devis, dto.Lignes);
            devis.ModifieLe = DateTime.UtcNow;

            await _unitOfWork.SaveChangesAsync();
            var updated = await _devisRepo.GetWithLignesAsync(id);
            return ApiResponse<DevisDto>.Ok(MapDevisDto(updated!));
        }

        public async Task<ApiResponse<bool>> DeleteAsync(Guid id, Guid entrepriseId)
        {
            var devis = await _devisRepo.GetByIdAsync(id);
            if (devis == null || devis.EntrepriseId != entrepriseId)
                return ApiResponse<bool>.Fail("Devis introuvable.");
            devis.EstSupprime = true; devis.SupprimeLe = DateTime.UtcNow;
            await _unitOfWork.SaveChangesAsync();
            return ApiResponse<bool>.Ok(true, "Devis supprimé.");
        }

        public async Task<ApiResponse<DevisDto>> ChangerStatutAsync(Guid id, ChangerStatutDevisDto dto, Guid entrepriseId)
        {
            var devis = await _devisRepo.GetByIdAsync(id);
            if (devis == null || devis.EntrepriseId != entrepriseId)
                return ApiResponse<DevisDto>.Fail("Devis introuvable.");

            devis.Statut = dto.Statut;
            if (dto.Statut == StatutDevis.Accepte) devis.DateValidation = DateTime.UtcNow;
            devis.ModifieLe = DateTime.UtcNow;

            await _unitOfWork.SaveChangesAsync();
            var updated = await _devisRepo.GetWithLignesAsync(id);
            return ApiResponse<DevisDto>.Ok(MapDevisDto(updated!));
        }

        public async Task<ApiResponse<DevisDto>> DupliquerAsync(Guid id, Guid entrepriseId)
        {
            var source = await _devisRepo.GetWithLignesAsync(id);
            if (source == null || source.EntrepriseId != entrepriseId)
                return ApiResponse<DevisDto>.Fail("Devis introuvable.");

            var numero = await _devisRepo.GenerateNumeroAsync(entrepriseId);
            var devis = new Devis
            {
                Numero = numero, Objet = $"Copie - {source.Objet}",
                Description = source.Description, Type = source.Type,
                Statut = StatutDevis.Brouillon, DateDevis = DateTime.UtcNow,
                DelaiValiditeJours = source.DelaiValiditeJours,
                DateValidite = DateTime.UtcNow.AddDays(source.DelaiValiditeJours),
                TauxTVA = source.TauxTVA, TauxRemise = source.TauxRemise,
                DelaiExecutionJours = source.DelaiExecutionJours,
                ConditionsPaiement = source.ConditionsPaiement,
                Notes = source.Notes, ClientId = source.ClientId, ChantierId = source.ChantierId,
                MontantHT = source.MontantHT, MontantTVA = source.MontantTVA, MontantTTC = source.MontantTTC,
                MontantRemise = source.MontantRemise, EntrepriseId = entrepriseId
            };

            foreach (var l in source.Lignes)
            {
                devis.Lignes.Add(new LigneDevis
                {
                    NumeroLigne = l.NumeroLigne, Designation = l.Designation,
                    Description = l.Description, Unite = l.Unite, Quantite = l.Quantite,
                    PrixUnitaire = l.PrixUnitaire, MontantHT = l.MontantHT,
                    OrdreAffichage = l.OrdreAffichage
                });
            }

            await _devisRepo.AddAsync(devis);
            await _unitOfWork.SaveChangesAsync();
            var created = await _devisRepo.GetWithLignesAsync(devis.Id);
            return ApiResponse<DevisDto>.Created(MapDevisDto(created!));
        }

        public async Task<ApiResponse<FactureDto>> ConvertirEnFactureAsync(Guid id, Guid entrepriseId)
        {
            var devis = await _devisRepo.GetWithLignesAsync(id);
            if (devis == null || devis.EntrepriseId != entrepriseId)
                return ApiResponse<FactureDto>.Fail("Devis introuvable.");
            if (devis.Statut != StatutDevis.Accepte)
                return ApiResponse<FactureDto>.Fail("Seul un devis accepté peut être converti en facture.");

            var numero = await _factureRepo.GenerateNumeroAsync(entrepriseId);
            var facture = new Facture
            {
                Numero = numero, Objet = devis.Objet, Type = TypeFacture.Situation,
                Statut = StatutFacture.Brouillon, DateFacture = DateTime.UtcNow,
                DateEcheance = DateTime.UtcNow.AddDays(30),
                MontantHT = devis.MontantHT, TauxTVA = devis.TauxTVA,
                MontantTVA = devis.MontantTVA, MontantTTC = devis.MontantTTC,
                TauxRetenueGarantie = 5m,
                MontantRetenueGarantie = devis.MontantTTC * 0.05m,
                MontantNetAPayer = devis.MontantTTC - (devis.MontantTTC * 0.05m),
                ResteAPayer = devis.MontantTTC - (devis.MontantTTC * 0.05m),
                ClientId = devis.ClientId, ChantierId = devis.ChantierId,
                DevisId = devis.Id, EntrepriseId = entrepriseId
            };

            foreach (var l in devis.Lignes)
            {
                facture.Lignes.Add(new LigneFacture
                {
                    NumeroLigne = l.NumeroLigne, Designation = l.Designation,
                    Unite = l.Unite, Quantite = l.Quantite, PrixUnitaire = l.PrixUnitaire,
                    MontantHT = l.MontantHT, OrdreAffichage = l.OrdreAffichage
                });
            }

            await _factureRepo.AddAsync(facture);
            await _unitOfWork.SaveChangesAsync();

            var created = await _factureRepo.GetWithDetailsAsync(facture.Id);
            var dto = MapFactureDto(created!);
            return ApiResponse<FactureDto>.Created(dto);
        }

        private void CalculerMontants(Devis devis, List<CreateLigneDevisDto> lignesDto)
        {
            devis.Lignes.Clear();
            int order = 1;
            foreach (var l in lignesDto)
            {
                var montantHT = l.Quantite * l.PrixUnitaire;
                devis.Lignes.Add(new LigneDevis
                {
                    NumeroLigne = order,
                    Designation = l.Designation, Description = l.Description,
                    Unite = l.Unite ?? "", Quantite = l.Quantite, PrixUnitaire = l.PrixUnitaire,
                    MontantHT = montantHT, OrdreAffichage = l.Ordre > 0 ? l.Ordre : order
                });
                order++;
            }
            var totalHT = devis.Lignes.Sum(l => l.MontantHT);
            devis.MontantRemise = totalHT * devis.TauxRemise / 100;
            devis.MontantHT = totalHT - devis.MontantRemise;
            devis.MontantTVA = devis.MontantHT * devis.TauxTVA / 100;
            devis.MontantTTC = devis.MontantHT + devis.MontantTVA;
        }

        private static DevisDto MapDevisDto(Devis d) => new()
        {
            Id = d.Id, Numero = d.Numero, Objet = d.Objet, Description = d.Description,
            Type = d.Type, Statut = d.Statut, DateDevis = d.DateDevis, DateValidite = d.DateValidite,
            DelaiValiditeJours = d.DelaiValiditeJours, MontantHT = d.MontantHT, TauxTVA = d.TauxTVA,
            MontantTVA = d.MontantTVA, MontantTTC = d.MontantTTC, TauxRemise = d.TauxRemise,
            MontantRemise = d.MontantRemise, DelaiExecutionJours = d.DelaiExecutionJours,
            ConditionsPaiement = d.ConditionsPaiement, NumeroRevision = d.NumeroRevision,
            Notes = d.Notes, ClientId = d.ClientId,
            ClientNom = d.Client?.RaisonSociale ?? string.Empty,
            ChantierId = d.ChantierId, ChantierNom = d.Chantier?.Nom,
            CreeLe = d.CreeLe,
            Lignes = d.Lignes.OrderBy(l => l.OrdreAffichage).Select(l => new LigneDevisDto
            {
                Id = l.Id, Ordre = l.NumeroLigne, Designation = l.Designation,
                Description = l.Description, Unite = l.Unite ?? "", Quantite = l.Quantite,
                PrixUnitaire = l.PrixUnitaire, TauxRemise = 0, MontantHT = l.MontantHT
            }).ToList()
        };

        private static FactureDto MapFactureDto(Facture f) => new()
        {
            Id = f.Id, Numero = f.Numero, Objet = f.Objet, Type = f.Type, Statut = f.Statut,
            DateFacture = f.DateFacture, DateEcheance = f.DateEcheance,
            MontantHT = f.MontantHT, TauxTVA = f.TauxTVA, MontantTVA = f.MontantTVA,
            MontantTTC = f.MontantTTC, TauxRetenueGarantie = f.TauxRetenueGarantie,
            MontantRetenueGarantie = f.MontantRetenueGarantie, MontantNetAPayer = f.MontantNetAPayer,
            MontantPaye = f.MontantPaye, ResteAPayer = f.ResteAPayer, Notes = f.Notes,
            ClientId = f.ClientId, ClientNom = f.Client?.RaisonSociale ?? string.Empty,
            ChantierId = f.ChantierId, DevisId = f.DevisId, CreeLe = f.CreeLe
        };
    }
}
