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
    public class FactureService : IFactureService
    {
        private readonly IFactureRepository _factureRepo;
        private readonly IUnitOfWork _unitOfWork;
        private readonly IMapper _mapper;
        private readonly ApplicationDbContext _context;

        public FactureService(IFactureRepository factureRepo, IUnitOfWork unitOfWork,
            IMapper mapper, ApplicationDbContext context)
        {
            _factureRepo = factureRepo; _unitOfWork = unitOfWork; _mapper = mapper; _context = context;
        }

        public async Task<ApiResponse<PagedResult<FactureListDto>>> GetPagedAsync(FactureFilterDto filter, Guid entrepriseId)
        {
            var query = _context.Factures.Include(f => f.Client).Include(f => f.Chantier)
                .Where(f => f.EntrepriseId == entrepriseId && !f.EstSupprime);

            if (!string.IsNullOrWhiteSpace(filter.Search))
                query = query.Where(f => f.Numero.Contains(filter.Search) || f.Objet.Contains(filter.Search));
            if (filter.Type.HasValue) query = query.Where(f => f.Type == filter.Type.Value);
            if (filter.Statut.HasValue) query = query.Where(f => f.Statut == filter.Statut.Value);
            if (filter.ClientId.HasValue) query = query.Where(f => f.ClientId == filter.ClientId.Value);
            if (filter.ChantierId.HasValue) query = query.Where(f => f.ChantierId == filter.ChantierId.Value);
            if (filter.EnRetardSeulement == true)
                query = query.Where(f => f.DateEcheance < DateTime.UtcNow && f.ResteAPayer > 0);
            if (filter.DateDebut.HasValue) query = query.Where(f => f.DateFacture >= filter.DateDebut.Value);
            if (filter.DateFin.HasValue) query = query.Where(f => f.DateFacture <= filter.DateFin.Value);

            var total = await query.CountAsync();
            var now = DateTime.UtcNow;
            query = filter.SortDesc ? query.OrderByDescending(f => f.DateFacture) : query.OrderBy(f => f.DateFacture);

            var items = await query.Skip((filter.Page - 1) * filter.PageSize).Take(filter.PageSize)
                .Select(f => new FactureListDto
                {
                    Id = f.Id, Numero = f.Numero, Objet = f.Objet, Type = f.Type, Statut = f.Statut,
                    DateFacture = f.DateFacture, DateEcheance = f.DateEcheance,
                    MontantTTC = f.MontantTTC, MontantPaye = f.MontantPaye, ResteAPayer = f.ResteAPayer,
                    ClientNom = f.Client.RaisonSociale,
                    ChantierNom = f.Chantier != null ? f.Chantier.Nom : null,
                    EstEnRetard = f.DateEcheance < now && f.ResteAPayer > 0
                }).ToListAsync();

            return ApiResponse<PagedResult<FactureListDto>>.Ok(new PagedResult<FactureListDto>
            { Items = items, TotalCount = total, Page = filter.Page, PageSize = filter.PageSize });
        }

        public async Task<ApiResponse<FactureDto>> GetByIdAsync(Guid id, Guid entrepriseId)
        {
            var f = await _factureRepo.GetWithDetailsAsync(id);
            if (f == null || f.EntrepriseId != entrepriseId)
                return ApiResponse<FactureDto>.Fail("Facture introuvable.");
            return ApiResponse<FactureDto>.Ok(MapFactureDto(f));
        }

        public async Task<ApiResponse<FactureDto>> CreateAsync(CreateFactureDto dto, Guid entrepriseId)
        {
            var numero = await _factureRepo.GenerateNumeroAsync(entrepriseId);
            var facture = new Facture
            {
                Numero = numero, Objet = dto.Objet, Type = dto.Type,
                Statut = StatutFacture.Brouillon, DateFacture = dto.DateFacture,
                DateEcheance = dto.DateEcheance, NumeroSituation = dto.NumeroSituation,
                TauxTVA = dto.TauxTVA, TauxRetenueGarantie = dto.TauxRetenueGarantie,
                Notes = dto.Notes, ClientId = dto.ClientId, ChantierId = dto.ChantierId,
                DevisId = dto.DevisId, EntrepriseId = entrepriseId
            };

            CalculerMontants(facture, dto.Lignes);
            await _factureRepo.AddAsync(facture);
            await _unitOfWork.SaveChangesAsync();

            var created = await _factureRepo.GetWithDetailsAsync(facture.Id);
            return ApiResponse<FactureDto>.Created(MapFactureDto(created!));
        }

        public async Task<ApiResponse<FactureDto>> UpdateAsync(Guid id, UpdateFactureDto dto, Guid entrepriseId)
        {
            var facture = await _factureRepo.GetWithDetailsAsync(id);
            if (facture == null || facture.EntrepriseId != entrepriseId)
                return ApiResponse<FactureDto>.Fail("Facture introuvable.");
            if (facture.Statut != StatutFacture.Brouillon)
                return ApiResponse<FactureDto>.Fail("Cette facture ne peut plus être modifiée.");

            if (dto.Objet != null) facture.Objet = dto.Objet;
            if (dto.Type.HasValue) facture.Type = dto.Type.Value;
            if (dto.DateFacture.HasValue) facture.DateFacture = dto.DateFacture.Value;
            if (dto.DateEcheance.HasValue) facture.DateEcheance = dto.DateEcheance.Value;
            if (dto.TauxTVA.HasValue) facture.TauxTVA = dto.TauxTVA.Value;
            if (dto.TauxRetenueGarantie.HasValue) facture.TauxRetenueGarantie = dto.TauxRetenueGarantie.Value;
            if (dto.Notes != null) facture.Notes = dto.Notes;
            if (dto.Lignes != null) CalculerMontants(facture, dto.Lignes);
            facture.ModifieLe = DateTime.UtcNow;

            await _unitOfWork.SaveChangesAsync();
            var updated = await _factureRepo.GetWithDetailsAsync(id);
            return ApiResponse<FactureDto>.Ok(MapFactureDto(updated!));
        }

        public async Task<ApiResponse<bool>> DeleteAsync(Guid id, Guid entrepriseId)
        {
            var f = await _factureRepo.GetByIdAsync(id);
            if (f == null || f.EntrepriseId != entrepriseId)
                return ApiResponse<bool>.Fail("Facture introuvable.");
            f.EstSupprime = true; f.SupprimeLe = DateTime.UtcNow;
            await _unitOfWork.SaveChangesAsync();
            return ApiResponse<bool>.Ok(true, "Facture supprimée.");
        }

        public async Task<ApiResponse<FactureDto>> ChangerStatutAsync(Guid id, ChangerStatutFactureDto dto, Guid entrepriseId)
        {
            var facture = await _factureRepo.GetByIdAsync(id);
            if (facture == null || facture.EntrepriseId != entrepriseId)
                return ApiResponse<FactureDto>.Fail("Facture introuvable.");
            facture.Statut = dto.Statut;
            facture.ModifieLe = DateTime.UtcNow;
            await _unitOfWork.SaveChangesAsync();
            var updated = await _factureRepo.GetWithDetailsAsync(id);
            return ApiResponse<FactureDto>.Ok(MapFactureDto(updated!));
        }

        public async Task<ApiResponse<IEnumerable<FactureListDto>>> GetEnRetardAsync(Guid entrepriseId)
        {
            var now = DateTime.UtcNow;
            var items = await _context.Factures.Include(f => f.Client).Include(f => f.Chantier)
                .Where(f => f.EntrepriseId == entrepriseId && !f.EstSupprime
                    && f.DateEcheance < now && f.ResteAPayer > 0)
                .Select(f => new FactureListDto
                {
                    Id = f.Id, Numero = f.Numero, Objet = f.Objet, Type = f.Type, Statut = f.Statut,
                    DateFacture = f.DateFacture, DateEcheance = f.DateEcheance,
                    MontantTTC = f.MontantTTC, MontantPaye = f.MontantPaye, ResteAPayer = f.ResteAPayer,
                    ClientNom = f.Client.RaisonSociale, ChantierNom = f.Chantier != null ? f.Chantier.Nom : null,
                    EstEnRetard = true
                }).ToListAsync();

            return ApiResponse<IEnumerable<FactureListDto>>.Ok(items);
        }

        private void CalculerMontants(Facture facture, List<CreateLigneFactureDto> lignesDto)
        {
            facture.Lignes.Clear();
            int order = 1;
            foreach (var l in lignesDto)
            {
                var montantHT = l.Quantite * l.PrixUnitaire;
                facture.Lignes.Add(new LigneFacture
                {
                    NumeroLigne = order,
                    Designation = l.Designation,
                    Unite = l.Unite,
                    Quantite = l.Quantite,
                    PrixUnitaire = l.PrixUnitaire,
                    MontantHT = montantHT,
                    OrdreAffichage = l.Ordre > 0 ? l.Ordre : order
                });
                order++;
            }
            facture.MontantHT = facture.Lignes.Sum(l => l.MontantHT);
            facture.MontantTVA = facture.MontantHT * facture.TauxTVA / 100;
            facture.MontantTTC = facture.MontantHT + facture.MontantTVA;
            facture.MontantRetenueGarantie = facture.MontantTTC * facture.TauxRetenueGarantie / 100;
            facture.MontantNetAPayer = facture.MontantTTC - facture.MontantRetenueGarantie;
            facture.ResteAPayer = facture.MontantNetAPayer - facture.MontantPaye;
        }

        private static FactureDto MapFactureDto(Facture f) => new()
        {
            Id = f.Id, Numero = f.Numero, Objet = f.Objet, Type = f.Type, Statut = f.Statut,
            DateFacture = f.DateFacture, DateEcheance = f.DateEcheance, NumeroSituation = f.NumeroSituation,
            MontantHT = f.MontantHT, TauxTVA = f.TauxTVA, MontantTVA = f.MontantTVA, MontantTTC = f.MontantTTC,
            TauxRetenueGarantie = f.TauxRetenueGarantie, MontantRetenueGarantie = f.MontantRetenueGarantie,
            MontantNetAPayer = f.MontantNetAPayer, MontantPaye = f.MontantPaye, ResteAPayer = f.ResteAPayer,
            MontantPenalites = f.MontantPenalites, Notes = f.Notes,
            ClientId = f.ClientId, ClientNom = f.Client?.RaisonSociale ?? string.Empty,
            ChantierId = f.ChantierId, ChantierNom = f.Chantier?.Nom,
            DevisId = f.DevisId, DevisNumero = f.Devis?.Numero, CreeLe = f.CreeLe,
            Lignes = f.Lignes.OrderBy(l => l.OrdreAffichage).Select(l => new LigneFactureDto
            {
                Id = l.Id, Ordre = l.NumeroLigne, Designation = l.Designation,
                Unite = l.Unite ?? "", Quantite = l.Quantite, PrixUnitaire = l.PrixUnitaire,
                TauxRemise = 0, MontantHT = l.MontantHT
            }).ToList(),
            Paiements = f.Paiements.OrderByDescending(p => p.DatePaiement).Select(p => new PaiementDto
            {
                Id = p.Id, FactureId = p.FactureId, FactureNumero = f.Numero,
                Montant = p.Montant, DatePaiement = p.DatePaiement, Mode = p.ModePaiement,
                Reference = p.Reference, Notes = p.Notes, CreeLe = p.CreeLe
            }).ToList()
        };
    }
}
