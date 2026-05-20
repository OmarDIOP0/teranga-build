using TerangaBuild.Server.Models.Enums;

namespace TerangaBuild.Server.Models.Dtos
{
    public class DevisDto
    {
        public Guid Id { get; set; }
        public string Numero { get; set; } = string.Empty;
        public string Objet { get; set; } = string.Empty;
        public string? Description { get; set; }
        public TypeDevis Type { get; set; }
        public StatutDevis Statut { get; set; }
        public DateTime DateDevis { get; set; }
        public DateTime? DateValidite { get; set; }
        public int DelaiValiditeJours { get; set; }
        public decimal MontantHT { get; set; }
        public decimal TauxTVA { get; set; }
        public decimal MontantTVA { get; set; }
        public decimal MontantTTC { get; set; }
        public decimal TauxRemise { get; set; }
        public decimal MontantRemise { get; set; }
        public int? DelaiExecutionJours { get; set; }
        public string? ConditionsPaiement { get; set; }
        public int NumeroRevision { get; set; }
        public string? Notes { get; set; }
        public Guid ClientId { get; set; }
        public string ClientNom { get; set; } = string.Empty;
        public Guid? ChantierId { get; set; }
        public string? ChantierNom { get; set; }
        public List<LigneDevisDto> Lignes { get; set; } = new();
        public DateTime CreeLe { get; set; }
    }

    public class DevisListDto
    {
        public Guid Id { get; set; }
        public string Numero { get; set; } = string.Empty;
        public string Objet { get; set; } = string.Empty;
        public TypeDevis Type { get; set; }
        public StatutDevis Statut { get; set; }
        public DateTime DateDevis { get; set; }
        public DateTime? DateValidite { get; set; }
        public decimal MontantTTC { get; set; }
        public string ClientNom { get; set; } = string.Empty;
        public string? ChantierNom { get; set; }
    }

    public class LigneDevisDto
    {
        public Guid Id { get; set; }
        public int Ordre { get; set; }
        public string Designation { get; set; } = string.Empty;
        public string? Description { get; set; }
        public string Unite { get; set; } = string.Empty;
        public decimal Quantite { get; set; }
        public decimal PrixUnitaire { get; set; }
        public decimal TauxRemise { get; set; }
        public decimal MontantHT { get; set; }
    }

    public class CreateDevisDto
    {
        public string Objet { get; set; } = string.Empty;
        public string? Description { get; set; }
        public TypeDevis Type { get; set; } = TypeDevis.QuantitatifEstimatif;
        public DateTime DateDevis { get; set; } = DateTime.UtcNow;
        public int DelaiValiditeJours { get; set; } = 30;
        public decimal TauxTVA { get; set; } = 18m;
        public decimal TauxRemise { get; set; } = 0;
        public int? DelaiExecutionJours { get; set; }
        public string? ConditionsPaiement { get; set; }
        public string? Notes { get; set; }
        public string? ConditionsParticulieres { get; set; }
        public Guid ClientId { get; set; }
        public Guid? ChantierId { get; set; }
        public List<CreateLigneDevisDto> Lignes { get; set; } = new();
    }

    public class CreateLigneDevisDto
    {
        public int Ordre { get; set; }
        public string Designation { get; set; } = string.Empty;
        public string? Description { get; set; }
        public string Unite { get; set; } = string.Empty;
        public decimal Quantite { get; set; }
        public decimal PrixUnitaire { get; set; }
        public decimal TauxRemise { get; set; } = 0;
    }

    public class UpdateDevisDto
    {
        public string? Objet { get; set; }
        public string? Description { get; set; }
        public TypeDevis? Type { get; set; }
        public DateTime? DateDevis { get; set; }
        public int? DelaiValiditeJours { get; set; }
        public decimal? TauxTVA { get; set; }
        public decimal? TauxRemise { get; set; }
        public int? DelaiExecutionJours { get; set; }
        public string? ConditionsPaiement { get; set; }
        public string? Notes { get; set; }
        public Guid? ChantierId { get; set; }
        public List<CreateLigneDevisDto>? Lignes { get; set; }
    }

    public class ChangerStatutDevisDto
    {
        public StatutDevis Statut { get; set; }
        public string? Commentaire { get; set; }
    }

    public class DevisFilterDto
    {
        public string? Search { get; set; }
        public TypeDevis? Type { get; set; }
        public StatutDevis? Statut { get; set; }
        public Guid? ClientId { get; set; }
        public Guid? ChantierId { get; set; }
        public DateTime? DateDebut { get; set; }
        public DateTime? DateFin { get; set; }
        public int Page { get; set; } = 1;
        public int PageSize { get; set; } = 20;
        public string? SortBy { get; set; }
        public bool SortDesc { get; set; } = true;
    }
}
