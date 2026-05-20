using Microsoft.EntityFrameworkCore;
using TerangaBuild.Server.Data;
using TerangaBuild.Server.Models.Dtos;
using TerangaBuild.Server.Models.Entities.Achat;
using TerangaBuild.Server.Models.Enums;
using TerangaBuild.Server.Models.Responses;
using TerangaBuild.Server.Services.Interfaces;

namespace TerangaBuild.Server.Services
{
    public class BonCommandeService : IBonCommandeService
    {
        private readonly ApplicationDbContext _db;
        public BonCommandeService(ApplicationDbContext db) => _db = db;

        public async Task<ApiResponse<PagedResult<BonCommandeListDto>>> GetPagedAsync(BonCommandeFilterDto filter, Guid entrepriseId)
        {
            var query = _db.BonsCommande
                .Include(b => b.Fournisseur)
                .Include(b => b.Chantier)
                .Where(b => b.EntrepriseId == entrepriseId && !b.EstSupprime)
                .AsQueryable();

            if (!string.IsNullOrWhiteSpace(filter.Search))
                query = query.Where(b => b.Numero.Contains(filter.Search) || b.Fournisseur.RaisonSociale.Contains(filter.Search));

            if (filter.Statut.HasValue)
                query = query.Where(b => b.Statut == filter.Statut.Value);

            if (filter.FournisseurId.HasValue)
                query = query.Where(b => b.FournisseurId == filter.FournisseurId.Value);

            if (filter.ChantierId.HasValue)
                query = query.Where(b => b.ChantierId == filter.ChantierId.Value);

            if (filter.DateDebut.HasValue)
                query = query.Where(b => b.DateCommande >= filter.DateDebut.Value);

            if (filter.DateFin.HasValue)
                query = query.Where(b => b.DateCommande <= filter.DateFin.Value);

            var total = await query.CountAsync();
            var items = await query
                .OrderByDescending(b => b.DateCommande)
                .Skip((filter.Page - 1) * filter.PageSize)
                .Take(filter.PageSize)
                .Select(b => new BonCommandeListDto
                {
                    Id = b.Id,
                    Numero = b.Numero,
                    Statut = b.Statut,
                    DateCommande = b.DateCommande,
                    DateLivraisonPrevue = b.DateLivraisonPrevue,
                    MontantTTC = b.MontantTTC,
                    FournisseurNom = b.Fournisseur.RaisonSociale,
                    ChantierNom = b.Chantier != null ? b.Chantier.Nom : null
                })
                .ToListAsync();

            return ApiResponse<PagedResult<BonCommandeListDto>>.Ok(
                new PagedResult<BonCommandeListDto> { Items = items, TotalCount = total, Page = filter.Page, PageSize = filter.PageSize });
        }

        public async Task<ApiResponse<BonCommandeDto>> GetByIdAsync(Guid id, Guid entrepriseId)
        {
            var bc = await _db.BonsCommande
                .Include(b => b.Fournisseur)
                .Include(b => b.Chantier)
                .Include(b => b.Lignes).ThenInclude(l => l.Materiaux)
                .FirstOrDefaultAsync(b => b.Id == id && b.EntrepriseId == entrepriseId && !b.EstSupprime);

            if (bc == null)
                return ApiResponse<BonCommandeDto>.Fail("Bon de commande introuvable.");

            return ApiResponse<BonCommandeDto>.Ok(MapToDto(bc));
        }

        public async Task<ApiResponse<BonCommandeDto>> CreateAsync(CreateBonCommandeDto dto, Guid entrepriseId, Guid userId)
        {
            if (!dto.Lignes.Any())
                return ApiResponse<BonCommandeDto>.Fail("Le bon de commande doit contenir au moins une ligne.");

            var numero = await GenerateNumeroAsync(entrepriseId);
            var bc = new BonCommande
            {
                Id = Guid.NewGuid(),
                EntrepriseId = entrepriseId,
                Numero = numero,
                FournisseurId = dto.FournisseurId,
                ChantierId = dto.ChantierId,
                DateCommande = dto.DateCommande,
                DateLivraisonPrevue = dto.DateLivraisonPrevue,
                Notes = dto.Notes,
                CreePar = userId.ToString(),
                CreeLe = DateTime.UtcNow
            };

            decimal montantHT = 0;
            int numeroLigne = 1;
            foreach (var l in dto.Lignes)
            {
                var montantLigneHT = l.QuantiteCommandee * l.PrixUnitaire;
                montantHT += montantLigneHT;
                bc.Lignes.Add(new LigneBonCommande
                {
                    Id = Guid.NewGuid(),
                    MateriauId = l.MateriauxId,
                    NumeroLigne = numeroLigne++,
                    QuantiteCommandee = l.QuantiteCommandee,
                    PrixUnitaire = l.PrixUnitaire,
                    MontantHT = montantLigneHT
                });
            }

            var tauxTVA = dto.TauxTVA / 100;
            bc.MontantHT = montantHT;
            bc.MontantTVA = Math.Round(montantHT * tauxTVA, 2);
            bc.MontantTTC = bc.MontantHT + bc.MontantTVA;

            _db.BonsCommande.Add(bc);
            await _db.SaveChangesAsync();

            return await GetByIdAsync(bc.Id, entrepriseId);
        }

        public async Task<ApiResponse<BonCommandeDto>> UpdateAsync(Guid id, UpdateBonCommandeDto dto, Guid entrepriseId)
        {
            var bc = await _db.BonsCommande
                .FirstOrDefaultAsync(b => b.Id == id && b.EntrepriseId == entrepriseId && !b.EstSupprime);

            if (bc == null)
                return ApiResponse<BonCommandeDto>.Fail("Bon de commande introuvable.");

            if (bc.Statut == StatutCommande.Validee || bc.Statut == StatutCommande.Recue)
                return ApiResponse<BonCommandeDto>.Fail("Un bon de commande valide ou recu ne peut pas etre modifie.");

            if (dto.DateLivraisonPrevue.HasValue) bc.DateLivraisonPrevue = dto.DateLivraisonPrevue;
            if (dto.Notes != null) bc.Notes = dto.Notes;
            if (dto.Statut.HasValue) bc.Statut = dto.Statut.Value;

            await _db.SaveChangesAsync();
            return await GetByIdAsync(id, entrepriseId);
        }

        public async Task<ApiResponse<bool>> DeleteAsync(Guid id, Guid entrepriseId)
        {
            var bc = await _db.BonsCommande
                .FirstOrDefaultAsync(b => b.Id == id && b.EntrepriseId == entrepriseId && !b.EstSupprime);

            if (bc == null)
                return ApiResponse<bool>.Fail("Bon de commande introuvable.");

            if (bc.Statut != StatutCommande.Brouillon)
                return ApiResponse<bool>.Fail("Seul un bon de commande en brouillon peut etre supprime.");

            bc.EstSupprime = true;
            bc.SupprimeLe = DateTime.UtcNow;
            await _db.SaveChangesAsync();

            return ApiResponse<bool>.Ok(true, "Bon de commande supprime.");
        }

        public async Task<ApiResponse<BonCommandeDto>> ValiderAsync(Guid id, Guid entrepriseId, Guid userId)
        {
            var bc = await _db.BonsCommande
                .FirstOrDefaultAsync(b => b.Id == id && b.EntrepriseId == entrepriseId && !b.EstSupprime);

            if (bc == null)
                return ApiResponse<BonCommandeDto>.Fail("Bon de commande introuvable.");

            if (bc.Statut != StatutCommande.Brouillon && bc.Statut != StatutCommande.Envoyee)
                return ApiResponse<BonCommandeDto>.Fail("Ce bon de commande ne peut pas etre valide dans son etat actuel.");

            bc.Statut = StatutCommande.Validee;
            bc.ValideParId = userId;
            bc.DateValidation = DateTime.UtcNow;
            await _db.SaveChangesAsync();

            return await GetByIdAsync(id, entrepriseId);
        }

        public async Task<ApiResponse<BonReceptionDto>> ReceptionnerAsync(CreateBonReceptionDto dto, Guid entrepriseId, Guid userId)
        {
            var bc = await _db.BonsCommande
                .Include(b => b.Lignes)
                .FirstOrDefaultAsync(b => b.Id == dto.BonCommandeId && b.EntrepriseId == entrepriseId && !b.EstSupprime);

            if (bc == null)
                return ApiResponse<BonReceptionDto>.Fail("Bon de commande introuvable.");

            if (bc.Statut != StatutCommande.Validee && bc.Statut != StatutCommande.PartielementRecue)
                return ApiResponse<BonReceptionDto>.Fail("Le bon de commande doit etre valide pour etre receptionne.");

            var numero = await GenerateNumeroReceptionAsync(entrepriseId);
            var br = new BonReception
            {
                Id = Guid.NewGuid(),
                EntrepriseId = entrepriseId,
                Numero = numero,
                BonCommandeId = dto.BonCommandeId,
                DateReception = dto.DateReception,
                Observations = dto.Notes,
                RecuParId = userId,
                CreePar = userId.ToString(),
                CreeLe = DateTime.UtcNow
            };

            foreach (var l in dto.Lignes)
            {
                var ligneBc = bc.Lignes.FirstOrDefault(x => x.Id == l.LigneBonCommandeId);
                if (ligneBc == null) continue;

                br.Lignes.Add(new LigneBonReception
                {
                    Id = Guid.NewGuid(),
                    MateriauId = ligneBc.MateriauId,
                    QuantiteRecue = l.QuantiteRecue,
                    MotifRefus = l.Notes
                });

                ligneBc.QuantiteRecue += l.QuantiteRecue;

                var materiau = await _db.Materiaux.FindAsync(ligneBc.MateriauId);
                if (materiau != null)
                    materiau.StockActuel += l.QuantiteRecue;
            }

            bool toutRecu = bc.Lignes.All(l => l.QuantiteRecue >= l.QuantiteCommandee);
            bc.Statut = toutRecu ? StatutCommande.Recue : StatutCommande.PartielementRecue;
            if (toutRecu) bc.DateLivraisonReelle = dto.DateReception;

            _db.BonsReception.Add(br);
            await _db.SaveChangesAsync();

            return await GetReceptionByIdAsync(br.Id, entrepriseId);
        }

        public async Task<ApiResponse<BonReceptionDto>> GetReceptionByIdAsync(Guid id, Guid entrepriseId)
        {
            var br = await _db.BonsReception
                .Include(b => b.BonCommande).ThenInclude(bc => bc.Fournisseur)
                .Include(b => b.Lignes).ThenInclude(l => l.Materiaux)
                .FirstOrDefaultAsync(b => b.Id == id && b.EntrepriseId == entrepriseId);

            if (br == null)
                return ApiResponse<BonReceptionDto>.Fail("Bon de reception introuvable.");

            return ApiResponse<BonReceptionDto>.Ok(MapReceptionToDto(br));
        }

        public async Task<ApiResponse<List<BonReceptionDto>>> GetReceptionsByBonCommandeAsync(Guid bonCommandeId, Guid entrepriseId)
        {
            var brs = await _db.BonsReception
                .Include(b => b.BonCommande).ThenInclude(bc => bc.Fournisseur)
                .Include(b => b.Lignes).ThenInclude(l => l.Materiaux)
                .Where(b => b.BonCommandeId == bonCommandeId && b.EntrepriseId == entrepriseId)
                .ToListAsync();

            return ApiResponse<List<BonReceptionDto>>.Ok(brs.Select(MapReceptionToDto).ToList());
        }

        private async Task<string> GenerateNumeroAsync(Guid entrepriseId)
        {
            var annee = DateTime.UtcNow.Year;
            var count = await _db.BonsCommande
                .CountAsync(b => b.EntrepriseId == entrepriseId && b.CreeLe.Year == annee);
            return $"BC-{annee}-{(count + 1):D3}";
        }

        private async Task<string> GenerateNumeroReceptionAsync(Guid entrepriseId)
        {
            var annee = DateTime.UtcNow.Year;
            var count = await _db.BonsReception
                .CountAsync(b => b.EntrepriseId == entrepriseId && b.CreeLe.Year == annee);
            return $"BR-{annee}-{(count + 1):D3}";
        }

        private static BonCommandeDto MapToDto(BonCommande bc) => new()
        {
            Id = bc.Id,
            Numero = bc.Numero,
            Statut = bc.Statut,
            DateCommande = bc.DateCommande,
            DateLivraisonPrevue = bc.DateLivraisonPrevue,
            MontantHT = bc.MontantHT,
            MontantTTC = bc.MontantTTC,
            Notes = bc.Notes,
            FournisseurId = bc.FournisseurId,
            FournisseurNom = bc.Fournisseur?.RaisonSociale ?? string.Empty,
            ChantierId = bc.ChantierId,
            ChantierNom = bc.Chantier?.Nom,
            CreeLe = bc.CreeLe,
            Lignes = bc.Lignes.Select(l => new LigneBonCommandeDto
            {
                Id = l.Id,
                MateriauxId = l.MateriauId,
                MateriauDesignation = l.Materiaux?.Designation ?? string.Empty,
                Unite = l.Materiaux?.Unite ?? string.Empty,
                QuantiteCommandee = l.QuantiteCommandee,
                QuantiteRecue = l.QuantiteRecue,
                PrixUnitaire = l.PrixUnitaire,
                MontantHT = l.MontantHT
            }).ToList()
        };

        private static BonReceptionDto MapReceptionToDto(BonReception br) => new()
        {
            Id = br.Id,
            Numero = br.Numero,
            DateReception = br.DateReception,
            Notes = br.Observations,
            BonCommandeId = br.BonCommandeId,
            BonCommandeNumero = br.BonCommande?.Numero ?? string.Empty,
            FournisseurId = br.BonCommande?.FournisseurId ?? Guid.Empty,
            FournisseurNom = br.BonCommande?.Fournisseur?.RaisonSociale ?? string.Empty,
            CreeLe = br.CreeLe,
            Lignes = br.Lignes.Select(l => new LigneBonReceptionDto
            {
                Id = l.Id,
                LigneBonCommandeId = l.BonReceptionId,
                MateriauDesignation = l.Materiaux?.Designation ?? string.Empty,
                QuantiteRecue = l.QuantiteRecue,
                Notes = l.MotifRefus
            }).ToList()
        };
    }
}
