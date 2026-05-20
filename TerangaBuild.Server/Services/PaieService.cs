using Microsoft.EntityFrameworkCore;
using TerangaBuild.Server.Data;
using TerangaBuild.Server.Models.Dtos;
using TerangaBuild.Server.Models.Entities.Achat;
using TerangaBuild.Server.Models.Entities.Rh;
using TerangaBuild.Server.Models.Enums;
using TerangaBuild.Server.Models.Responses;
using TerangaBuild.Server.Repositories.Interfaces;

namespace TerangaBuild.Server.Services
{
    public interface IPaieService
    {
        Task<ApiResponse<BulletinPaieDto>> CalculerBulletinAsync(CalculerBulletinDto dto, Guid entrepriseId);
        Task<ApiResponse<PagedResult<BulletinPaieListDto>>> GetPagedAsync(PaieFilterDto filter, Guid entrepriseId);
        Task<ApiResponse<BulletinPaieDto>> GetByIdAsync(Guid id, Guid entrepriseId);
        Task<ApiResponse<bool>> ValiderAsync(ValiderPaieDto dto, Guid entrepriseId);
        Task<ApiResponse<bool>> DeleteAsync(Guid id, Guid entrepriseId);
    }

    public class PaieService : IPaieService
    {
        private readonly IUnitOfWork _unitOfWork;
        private readonly IEmployeRepository _employeRepo;
        private readonly ApplicationDbContext _context;
        private readonly ILogger<PaieService> _logger;

        public PaieService(IUnitOfWork unitOfWork, IEmployeRepository employeRepo,
            ApplicationDbContext context, ILogger<PaieService> logger)
        {
            _unitOfWork = unitOfWork; _employeRepo = employeRepo;
            _context = context; _logger = logger;
        }

        public async Task<ApiResponse<BulletinPaieDto>> CalculerBulletinAsync(CalculerBulletinDto dto, Guid entrepriseId)
        {
            var employe = await _employeRepo.GetByIdAsync(dto.EmployeId);
            if (employe == null || employe.EntrepriseId != entrepriseId)
                return ApiResponse<BulletinPaieDto>.Fail("Employé introuvable.");

            var existant = await _context.BulletinsPaie.FirstOrDefaultAsync(b =>
                b.EmployeId == dto.EmployeId && b.Mois == dto.Mois && b.Annee == dto.Annee && !b.EstSupprime);
            if (existant != null)
                return ApiResponse<BulletinPaieDto>.Fail($"Un bulletin de paie existe déjà pour {employe.Prenom} {employe.Nom} pour {dto.Mois:00}/{dto.Annee}.");

            var count = await _context.BulletinsPaie.CountAsync(b => b.EntrepriseId == entrepriseId
                && b.Annee == dto.Annee && b.Mois == dto.Mois) + 1;
            var numero = $"BP-{dto.Annee}-{dto.Mois:00}-{count:D4}";

            // --- Calcul salaire brut ---
            var salaireMensuel = employe.SalaireBase;
            var salaireJournalier = salaireMensuel / 26m;
            var salaireBase = salaireJournalier * dto.JoursTravailles;

            // Heures supplémentaires : 125% pour 41-48h, 150% pour >48h (simplifié)
            var tauxHoraire = salaireMensuel / (26m * 8m);
            var gainHeuresSupp = dto.HeuresSupplementaires * tauxHoraire * 1.25m;

            var totalPrimes = dto.PrimeRendement + dto.PrimeChantier + dto.PrimeTransport + dto.PrimePanier;
            var salaireBrut = salaireBase + gainHeuresSupp + totalPrimes;

            // --- Cotisations IPRES ---
            // Régime Général (RG): plafonné à 63 000 FCFA (12x SMIG 2024)
            const decimal plafondIPRES_RG = 63000m;
            var baseIPRES_RG = Math.Min(salaireBrut, plafondIPRES_RG);
            var cotisationIPRES_RG_Salarie = baseIPRES_RG * 0.056m;   // 5.6%
            var cotisationIPRES_RG_Patron = baseIPRES_RG * 0.084m;    // 8.4%

            // Régime Complémentaire (RC): plafonné à 504 000 FCFA
            const decimal plafondIPRES_RC = 504000m;
            var baseIPRES_RC = Math.Min(salaireBrut, plafondIPRES_RC);
            var cotisationIPRES_RC_Salarie = baseIPRES_RC * 0.036m;   // 3.6%
            var cotisationIPRES_RC_Patron = baseIPRES_RC * 0.036m;    // 3.6%

            // CSS (Caisse de Sécurité Sociale): patronal 7%
            var cotisationCSS = salaireBrut * 0.07m;

            // Contribution Forfaitaire (CF): patronal 3%
            var cf = salaireBrut * 0.03m;

            // --- Calcul IR (Impôt sur le Revenu - barème progressif sénégalais) ---
            // Base imposable = Salaire brut - IPRES - 15% déduction forfaitaire
            var baseImposable = salaireBrut - cotisationIPRES_RG_Salarie - cotisationIPRES_RC_Salarie;
            baseImposable -= baseImposable * 0.15m; // 15% déduction forfaitaire

            var irAnnuel = CalculerIR(baseImposable * 12, employe.NombrePartsIR);
            var irMensuel = irAnnuel / 12m;

            // --- TRIMF (Taxe représentative d'impôt minimum sur fortune) ---
            // TRIMF mensuel: forfait selon salaire (simplifié)
            var trimf = CalculerTRIMF(salaireBrut);

            var totalRetenues = cotisationIPRES_RG_Salarie + cotisationIPRES_RC_Salarie + irMensuel + trimf;
            var salaireNet = salaireBrut - totalRetenues;
            var netAPayer = salaireNet - dto.Avances - dto.Prets;

            // --- Construction bulletin ---
            var bulletin = new BulletinPaie
            {
                Numero = numero,
                EmployeId = dto.EmployeId,
                Mois = dto.Mois, Annee = dto.Annee,
                Statut = StatutPaie.Calcule,
                JoursTravailles = dto.JoursTravailles,
                HeuresNormales = dto.JoursTravailles * 8m,
                HeuresSupplementaires = dto.HeuresSupplementaires,
                SalaireBase = salaireBase,
                TotalPrimes = totalPrimes,
                TotalIndemnites = 0,
                TotalHeuresSupp = gainHeuresSupp,
                SalaireBrut = salaireBrut,
                CotisationIPRES_RG = cotisationIPRES_RG_Salarie,
                CotisationIPRES_RC = cotisationIPRES_RC_Salarie,
                IR = irMensuel,
                TRIMF = trimf,
                TotalRetenues = totalRetenues,
                CotisationPatronaleIPRES_RG = cotisationIPRES_RG_Patron,
                CotisationPatronaleIPRES_RC = cotisationIPRES_RC_Patron,
                CotisationCSS = cotisationCSS,
                CF = cf,
                TotalCotisationsPatronales = cotisationIPRES_RG_Patron + cotisationIPRES_RC_Patron + cotisationCSS + cf,
                Avances = dto.Avances,
                Prets = dto.Prets,
                SalaireNet = salaireNet,
                NetAPayer = netAPayer,
                ModePaiement = dto.ModePaiement,
                EntrepriseId = entrepriseId
            };

            AjouterLignes(bulletin, dto, salaireBase, gainHeuresSupp, totalPrimes,
                cotisationIPRES_RG_Salarie, cotisationIPRES_RC_Salarie, irMensuel, trimf);

            await _unitOfWork.Repository<BulletinPaie>().AddAsync(bulletin);
            await _unitOfWork.SaveChangesAsync();

            _logger.LogInformation("Bulletin paie calculé: {Numero} - {Employe}",
                bulletin.Numero, $"{employe.Prenom} {employe.Nom}");

            return ApiResponse<BulletinPaieDto>.Created(MapBulletinDto(bulletin, employe));
        }

        public async Task<ApiResponse<PagedResult<BulletinPaieListDto>>> GetPagedAsync(PaieFilterDto filter, Guid entrepriseId)
        {
            var query = _context.BulletinsPaie.Include(b => b.Employe)
                .Where(b => b.EntrepriseId == entrepriseId && !b.EstSupprime);

            if (filter.Mois.HasValue) query = query.Where(b => b.Mois == filter.Mois.Value);
            if (filter.Annee.HasValue) query = query.Where(b => b.Annee == filter.Annee.Value);
            if (filter.EmployeId.HasValue) query = query.Where(b => b.EmployeId == filter.EmployeId.Value);
            if (filter.Statut.HasValue) query = query.Where(b => b.Statut == filter.Statut.Value);

            var total = await query.CountAsync();
            var items = await query.OrderByDescending(b => b.Annee).ThenByDescending(b => b.Mois)
                .ThenBy(b => b.Employe.Nom)
                .Skip((filter.Page - 1) * filter.PageSize).Take(filter.PageSize)
                .Select(b => new BulletinPaieListDto
                {
                    Id = b.Id, Numero = b.Numero,
                    EmployeNom = b.Employe.Prenom + " " + b.Employe.Nom,
                    EmployeMatricule = b.Employe.Matricule,
                    Mois = b.Mois, Annee = b.Annee,
                    SalaireBrut = b.SalaireBrut, NetAPayer = b.NetAPayer, Statut = b.Statut
                }).ToListAsync();

            return ApiResponse<PagedResult<BulletinPaieListDto>>.Ok(new PagedResult<BulletinPaieListDto>
            { Items = items, TotalCount = total, Page = filter.Page, PageSize = filter.PageSize });
        }

        public async Task<ApiResponse<BulletinPaieDto>> GetByIdAsync(Guid id, Guid entrepriseId)
        {
            var bulletin = await _context.BulletinsPaie.Include(b => b.Employe)
                .Include(b => b.Lignes)
                .FirstOrDefaultAsync(b => b.Id == id && b.EntrepriseId == entrepriseId && !b.EstSupprime);
            if (bulletin == null) return ApiResponse<BulletinPaieDto>.Fail("Bulletin de paie introuvable.");
            return ApiResponse<BulletinPaieDto>.Ok(MapBulletinDto(bulletin, bulletin.Employe));
        }

        public async Task<ApiResponse<bool>> ValiderAsync(ValiderPaieDto dto, Guid entrepriseId)
        {
            var bulletins = await _context.BulletinsPaie
                .Where(b => dto.BulletinIds.Contains(b.Id) && b.EntrepriseId == entrepriseId && !b.EstSupprime)
                .ToListAsync();

            foreach (var b in bulletins)
            {
                b.Statut = StatutPaie.Valide;
                b.DatePaiement = dto.DatePaiement;
                b.ModifieLe = DateTime.UtcNow;
            }
            await _unitOfWork.SaveChangesAsync();
            return ApiResponse<bool>.Ok(true, $"{bulletins.Count} bulletins validés.");
        }

        public async Task<ApiResponse<bool>> DeleteAsync(Guid id, Guid entrepriseId)
        {
            var b = await _context.BulletinsPaie.FirstOrDefaultAsync(
                x => x.Id == id && x.EntrepriseId == entrepriseId && !x.EstSupprime);
            if (b == null) return ApiResponse<bool>.Fail("Bulletin introuvable.");
            if (b.Statut == StatutPaie.Paye) return ApiResponse<bool>.Fail("Un bulletin payé ne peut pas être supprimé.");
            b.EstSupprime = true; b.SupprimeLe = DateTime.UtcNow;
            await _unitOfWork.SaveChangesAsync();
            return ApiResponse<bool>.Ok(true, "Bulletin supprimé.");
        }

        // Barème IR annuel progressif Sénégal 2024 (CGI art. 162)
        private static decimal CalculerIR(decimal revenuAnnuel, int nombreParts)
        {
            var revenuParPart = revenuAnnuel / nombreParts;
            decimal ir = 0;

            if (revenuParPart <= 630000) ir = 0;
            else if (revenuParPart <= 1500000) ir = (revenuParPart - 630000) * 0.20m;
            else if (revenuParPart <= 4000000) ir = 174000 + (revenuParPart - 1500000) * 0.30m;
            else if (revenuParPart <= 8000000) ir = 924000 + (revenuParPart - 4000000) * 0.35m;
            else if (revenuParPart <= 13500000) ir = 2324000 + (revenuParPart - 8000000) * 0.37m;
            else ir = 4359000 + (revenuParPart - 13500000) * 0.40m;

            return Math.Round(ir * nombreParts, 0);
        }

        // TRIMF mensuel (forfait par tranche de salaire)
        private static decimal CalculerTRIMF(decimal salaireBrut)
        {
            if (salaireBrut <= 25000) return 900;
            if (salaireBrut <= 50000) return 1800;
            if (salaireBrut <= 75000) return 3600;
            if (salaireBrut <= 100000) return 5400;
            if (salaireBrut <= 150000) return 7200;
            if (salaireBrut <= 200000) return 9000;
            return 12600;
        }

        private static void AjouterLignes(BulletinPaie b, CalculerBulletinDto dto,
            decimal salaireBase, decimal gainHeuresSupp, decimal totalPrimes,
            decimal ipresRG, decimal ipresRC, decimal ir, decimal trimf)
        {
            int ordre = 1;
            b.Lignes.Add(new LigneBulletinPaie { Ordre = ordre++, Rubrique = TypeRubrique.SalaireBase, Libelle = "Salaire de base", Gain = salaireBase, Base = salaireBase, Taux = null });
            if (gainHeuresSupp > 0) b.Lignes.Add(new LigneBulletinPaie { Ordre = ordre++, Rubrique = TypeRubrique.HeuresSupp, Libelle = "Heures supplémentaires", Gain = gainHeuresSupp });
            if (dto.PrimeRendement > 0) b.Lignes.Add(new LigneBulletinPaie { Ordre = ordre++, Rubrique = TypeRubrique.PrimeRendement, Libelle = "Prime de rendement", Gain = dto.PrimeRendement });
            if (dto.PrimeChantier > 0) b.Lignes.Add(new LigneBulletinPaie { Ordre = ordre++, Rubrique = TypeRubrique.PrimeChantier, Libelle = "Prime de chantier", Gain = dto.PrimeChantier });
            if (dto.PrimeTransport > 0) b.Lignes.Add(new LigneBulletinPaie { Ordre = ordre++, Rubrique = TypeRubrique.PrimeTransport, Libelle = "Prime de transport", Gain = dto.PrimeTransport });
            if (dto.PrimePanier > 0) b.Lignes.Add(new LigneBulletinPaie { Ordre = ordre++, Rubrique = TypeRubrique.PrimePanier, Libelle = "Prime de panier", Gain = dto.PrimePanier });
            b.Lignes.Add(new LigneBulletinPaie { Ordre = ordre++, Rubrique = TypeRubrique.CotisationIPRES, Libelle = "IPRES Régime Général (5.6%)", MontantSalarial = ipresRG, Taux = 5.6m, Base = b.SalaireBrut });
            b.Lignes.Add(new LigneBulletinPaie { Ordre = ordre++, Rubrique = TypeRubrique.CotisationIPRES, Libelle = "IPRES Régime Complémentaire (3.6%)", MontantSalarial = ipresRC, Taux = 3.6m, Base = b.SalaireBrut });
            b.Lignes.Add(new LigneBulletinPaie { Ordre = ordre++, Rubrique = TypeRubrique.IR, Libelle = "Impôt sur le Revenu (IR)", MontantSalarial = ir, Base = b.SalaireBrut });
            b.Lignes.Add(new LigneBulletinPaie { Ordre = ordre++, Rubrique = TypeRubrique.TRIMF, Libelle = "TRIMF", MontantSalarial = trimf });
            if (dto.Avances > 0) b.Lignes.Add(new LigneBulletinPaie { Ordre = ordre++, Rubrique = TypeRubrique.Avance, Libelle = "Avance sur salaire", MontantSalarial = dto.Avances });
            if (dto.Prets > 0) b.Lignes.Add(new LigneBulletinPaie { Ordre = ordre++, Rubrique = TypeRubrique.Pret, Libelle = "Remboursement prêt", MontantSalarial = dto.Prets });
        }

        private static BulletinPaieDto MapBulletinDto(BulletinPaie b, Employe e) => new()
        {
            Id = b.Id, Numero = b.Numero, EmployeId = b.EmployeId,
            EmployeNom = $"{e.Prenom} {e.Nom}", EmployeMatricule = e.Matricule, EmployePoste = e.Poste,
            Mois = b.Mois, Annee = b.Annee, Statut = b.Statut,
            JoursTravailles = b.JoursTravailles, HeuresNormales = b.HeuresNormales, HeuresSupplementaires = b.HeuresSupplementaires,
            SalaireBase = b.SalaireBase, TotalPrimes = b.TotalPrimes, TotalIndemnites = b.TotalIndemnites,
            TotalHeuresSupp = b.TotalHeuresSupp, SalaireBrut = b.SalaireBrut,
            CotisationIPRES_RG = b.CotisationIPRES_RG, CotisationIPRES_RC = b.CotisationIPRES_RC,
            IR = b.IR, TRIMF = b.TRIMF, TotalRetenues = b.TotalRetenues,
            CotisationPatronaleIPRES_RG = b.CotisationPatronaleIPRES_RG,
            CotisationPatronaleIPRES_RC = b.CotisationPatronaleIPRES_RC,
            CotisationCSS = b.CotisationCSS, CF = b.CF,
            TotalCotisationsPatronales = b.TotalCotisationsPatronales,
            Avances = b.Avances, Prets = b.Prets, SalaireNet = b.SalaireNet, NetAPayer = b.NetAPayer,
            ModePaiement = b.ModePaiement, DatePaiement = b.DatePaiement,
            Lignes = b.Lignes.OrderBy(l => l.Ordre).Select(l => new LigneBulletinPaieDto
            {
                Id = l.Id, TypeRubrique = l.Rubrique, Libelle = l.Libelle,
                Base = l.Base == 0 ? null : l.Base, Taux = l.Taux,
                Montant = l.Gain > 0 ? l.Gain : l.MontantSalarial,
                EstRetenue = l.MontantSalarial > 0 && l.Gain == 0
            }).ToList()
        };
    }
}
