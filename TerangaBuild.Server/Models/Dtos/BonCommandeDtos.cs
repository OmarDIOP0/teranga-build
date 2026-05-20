using TerangaBuild.Server.Models.Enums;

namespace TerangaBuild.Server.Models.Dtos
{
    public class BonCommandeDto
    {
        public Guid Id { get; set; }
        public string Numero { get; set; } = string.Empty;
        public StatutCommande Statut { get; set; }
        public DateTime DateCommande { get; set; }
        public DateTime? DateLivraisonPrevue { get; set; }
        public decimal MontantHT { get; set; }
        public decimal TauxTVA { get; set; }
        public decimal MontantTTC { get; set; }
        public string? Notes { get; set; }
        public Guid FournisseurId { get; set; }
        public string FournisseurNom { get; set; } = string.Empty;
        public Guid? ChantierId { get; set; }
        public string? ChantierNom { get; set; }
        public List<LigneBonCommandeDto> Lignes { get; set; } = new();
        public DateTime CreeLe { get; set; }
    }

    public class BonCommandeListDto
    {
        public Guid Id { get; set; }
        public string Numero { get; set; } = string.Empty;
        public StatutCommande Statut { get; set; }
        public DateTime DateCommande { get; set; }
        public DateTime? DateLivraisonPrevue { get; set; }
        public decimal MontantTTC { get; set; }
        public string FournisseurNom { get; set; } = string.Empty;
        public string? ChantierNom { get; set; }
    }

    public class LigneBonCommandeDto
    {
        public Guid Id { get; set; }
        public Guid MateriauxId { get; set; }
        public string MateriauDesignation { get; set; } = string.Empty;
        public string Unite { get; set; } = string.Empty;
        public decimal QuantiteCommandee { get; set; }
        public decimal QuantiteRecue { get; set; }
        public decimal PrixUnitaire { get; set; }
        public decimal MontantHT { get; set; }
    }

    public class CreateBonCommandeDto
    {
        public DateTime DateCommande { get; set; } = DateTime.UtcNow;
        public DateTime? DateLivraisonPrevue { get; set; }
        public decimal TauxTVA { get; set; } = 18m;
        public string? Notes { get; set; }
        public Guid FournisseurId { get; set; }
        public Guid? ChantierId { get; set; }
        public List<CreateLigneBonCommandeDto> Lignes { get; set; } = new();
    }

    public class CreateLigneBonCommandeDto
    {
        public Guid MateriauxId { get; set; }
        public decimal QuantiteCommandee { get; set; }
        public decimal PrixUnitaire { get; set; }
    }

    public class UpdateBonCommandeDto
    {
        public DateTime? DateLivraisonPrevue { get; set; }
        public string? Notes { get; set; }
        public StatutCommande? Statut { get; set; }
    }

    public class BonCommandeFilterDto
    {
        public string? Search { get; set; }
        public StatutCommande? Statut { get; set; }
        public Guid? FournisseurId { get; set; }
        public Guid? ChantierId { get; set; }
        public DateTime? DateDebut { get; set; }
        public DateTime? DateFin { get; set; }
        public int Page { get; set; } = 1;
        public int PageSize { get; set; } = 20;
    }

    // Bon de réception
    public class BonReceptionDto
    {
        public Guid Id { get; set; }
        public string Numero { get; set; } = string.Empty;
        public DateTime DateReception { get; set; }
        public string? Notes { get; set; }
        public Guid BonCommandeId { get; set; }
        public string BonCommandeNumero { get; set; } = string.Empty;
        public Guid FournisseurId { get; set; }
        public string FournisseurNom { get; set; } = string.Empty;
        public List<LigneBonReceptionDto> Lignes { get; set; } = new();
        public DateTime CreeLe { get; set; }
    }

    public class LigneBonReceptionDto
    {
        public Guid Id { get; set; }
        public Guid LigneBonCommandeId { get; set; }
        public string MateriauDesignation { get; set; } = string.Empty;
        public decimal QuantiteRecue { get; set; }
        public string? Notes { get; set; }
    }

    public class CreateBonReceptionDto
    {
        public DateTime DateReception { get; set; } = DateTime.UtcNow;
        public string? Notes { get; set; }
        public Guid BonCommandeId { get; set; }
        public List<CreateLigneBonReceptionDto> Lignes { get; set; } = new();
    }

    public class CreateLigneBonReceptionDto
    {
        public Guid LigneBonCommandeId { get; set; }
        public decimal QuantiteRecue { get; set; }
        public string? Notes { get; set; }
    }
}
