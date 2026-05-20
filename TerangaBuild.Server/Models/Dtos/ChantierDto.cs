using TerangaBuild.Server.Models.Enums;

namespace TerangaBuild.Server.Models.Dtos
{
    public class ChantierDto
    {
        public Guid Id { get; set; }
        public string Code { get; set; } = string.Empty;
        public string Nom { get; set; } = string.Empty;
        public string? Description { get; set; }
        public TypeChantier Type { get; set; }
        public StatutChantier Statut { get; set; }
        public PrioriteChantier Priorite { get; set; }
        public string? Adresse { get; set; }
        public string? Ville { get; set; }
        public string? Region { get; set; }
        public double? Latitude { get; set; }
        public double? Longitude { get; set; }
        public DateTime? DateDebutPrevue { get; set; }
        public DateTime? DateFinPrevue { get; set; }
        public DateTime? DateDebutReelle { get; set; }
        public DateTime? DateFinReelle { get; set; }
        public int? DureePrevisionnelleJours { get; set; }
        public decimal BudgetPrevisionnel { get; set; }
        public decimal MontantDepense { get; set; }
        public decimal MontantFacture { get; set; }
        public decimal PourcentageAvancement { get; set; }
        public string? NumeroPermis { get; set; }
        public string? NumeroMarche { get; set; }
        public decimal? SurfaceTerrain { get; set; }
        public decimal? SurfacePlancher { get; set; }
        public int? NombreNiveaux { get; set; }
        public string? Notes { get; set; }
        public Guid ClientId { get; set; }
        public string ClientNom { get; set; } = string.Empty;
        public Guid? ChefChantierId { get; set; }
        public string? ChefChantierNom { get; set; }
        public DateTime CreeLe { get; set; }
    }

    public class ChantierListDto
    {
        public Guid Id { get; set; }
        public string Code { get; set; } = string.Empty;
        public string Nom { get; set; } = string.Empty;
        public TypeChantier Type { get; set; }
        public StatutChantier Statut { get; set; }
        public PrioriteChantier Priorite { get; set; }
        public string? Ville { get; set; }
        public DateTime? DateDebutPrevue { get; set; }
        public DateTime? DateFinPrevue { get; set; }
        public decimal BudgetPrevisionnel { get; set; }
        public decimal PourcentageAvancement { get; set; }
        public string ClientNom { get; set; } = string.Empty;
    }

    public class CreateChantierDto
    {
        public string Nom { get; set; } = string.Empty;
        public string? Description { get; set; }
        public TypeChantier Type { get; set; }
        public PrioriteChantier Priorite { get; set; } = PrioriteChantier.Normale;
        public string? Adresse { get; set; }
        public string? Ville { get; set; }
        public string? Region { get; set; }
        public double? Latitude { get; set; }
        public double? Longitude { get; set; }
        public DateTime? DateDebutPrevue { get; set; }
        public DateTime? DateFinPrevue { get; set; }
        public int? DureePrevisionnelleJours { get; set; }
        public decimal BudgetPrevisionnel { get; set; }
        public string? NumeroPermis { get; set; }
        public string? NumeroMarche { get; set; }
        public decimal? SurfaceTerrain { get; set; }
        public decimal? SurfacePlancher { get; set; }
        public int? NombreNiveaux { get; set; }
        public string? Notes { get; set; }
        public Guid ClientId { get; set; }
        public Guid? ChefChantierId { get; set; }
        public Guid? ConducteurTravauxId { get; set; }
    }

    public class UpdateChantierDto
    {
        public string? Nom { get; set; }
        public string? Description { get; set; }
        public TypeChantier? Type { get; set; }
        public StatutChantier? Statut { get; set; }
        public PrioriteChantier? Priorite { get; set; }
        public string? Adresse { get; set; }
        public string? Ville { get; set; }
        public string? Region { get; set; }
        public DateTime? DateDebutPrevue { get; set; }
        public DateTime? DateFinPrevue { get; set; }
        public DateTime? DateDebutReelle { get; set; }
        public DateTime? DateFinReelle { get; set; }
        public decimal? BudgetPrevisionnel { get; set; }
        public decimal? PourcentageAvancement { get; set; }
        public string? NumeroPermis { get; set; }
        public string? NumeroMarche { get; set; }
        public string? Notes { get; set; }
        public Guid? ChefChantierId { get; set; }
        public Guid? ConducteurTravauxId { get; set; }
    }

    public class ChantierStatsDto
    {
        public int Total { get; set; }
        public int EnCours { get; set; }
        public int Termines { get; set; }
        public int Planifies { get; set; }
        public int Suspendus { get; set; }
        public decimal BudgetTotal { get; set; }
        public decimal MontantDepenseTotal { get; set; }
        public decimal MontantFactureTotal { get; set; }
        public decimal AvancementMoyen { get; set; }
    }

    public class ChantierFilterDto
    {
        public string? Search { get; set; }
        public TypeChantier? Type { get; set; }
        public StatutChantier? Statut { get; set; }
        public PrioriteChantier? Priorite { get; set; }
        public Guid? ClientId { get; set; }
        public string? Ville { get; set; }
        public DateTime? DateDebutMin { get; set; }
        public DateTime? DateDebutMax { get; set; }
        public int Page { get; set; } = 1;
        public int PageSize { get; set; } = 20;
        public string? SortBy { get; set; }
        public bool SortDesc { get; set; } = true;
    }
}
