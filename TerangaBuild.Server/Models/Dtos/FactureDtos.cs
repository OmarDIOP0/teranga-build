using TerangaBuild.Server.Models.Enums;

namespace TerangaBuild.Server.Models.Dtos
{
    public class FactureDto
    {
        public Guid Id { get; set; }
        public string Numero { get; set; } = string.Empty;
        public string Objet { get; set; } = string.Empty;
        public TypeFacture Type { get; set; }
        public StatutFacture Statut { get; set; }
        public DateTime DateFacture { get; set; }
        public DateTime DateEcheance { get; set; }
        public int? NumeroSituation { get; set; }
        public decimal MontantHT { get; set; }
        public decimal TauxTVA { get; set; }
        public decimal MontantTVA { get; set; }
        public decimal MontantTTC { get; set; }
        public decimal TauxRetenueGarantie { get; set; }
        public decimal MontantRetenueGarantie { get; set; }
        public decimal MontantNetAPayer { get; set; }
        public decimal MontantPaye { get; set; }
        public decimal ResteAPayer { get; set; }
        public decimal MontantPenalites { get; set; }
        public string? Notes { get; set; }
        public Guid ClientId { get; set; }
        public string ClientNom { get; set; } = string.Empty;
        public Guid? ChantierId { get; set; }
        public string? ChantierNom { get; set; }
        public Guid? DevisId { get; set; }
        public string? DevisNumero { get; set; }
        public List<LigneFactureDto> Lignes { get; set; } = new();
        public List<PaiementDto> Paiements { get; set; } = new();
        public DateTime CreeLe { get; set; }
    }

    public class FactureListDto
    {
        public Guid Id { get; set; }
        public string Numero { get; set; } = string.Empty;
        public string Objet { get; set; } = string.Empty;
        public TypeFacture Type { get; set; }
        public StatutFacture Statut { get; set; }
        public DateTime DateFacture { get; set; }
        public DateTime DateEcheance { get; set; }
        public decimal MontantTTC { get; set; }
        public decimal MontantPaye { get; set; }
        public decimal ResteAPayer { get; set; }
        public string ClientNom { get; set; } = string.Empty;
        public string? ChantierNom { get; set; }
        public bool EstEnRetard { get; set; }
    }

    public class LigneFactureDto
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

    public class CreateFactureDto
    {
        public string Objet { get; set; } = string.Empty;
        public TypeFacture Type { get; set; } = TypeFacture.Situation;
        public DateTime DateFacture { get; set; } = DateTime.UtcNow;
        public DateTime DateEcheance { get; set; }
        public int? NumeroSituation { get; set; }
        public decimal TauxTVA { get; set; } = 18m;
        public decimal TauxRetenueGarantie { get; set; } = 5m;
        public string? Notes { get; set; }
        public Guid ClientId { get; set; }
        public Guid? ChantierId { get; set; }
        public Guid? DevisId { get; set; }
        public List<CreateLigneFactureDto> Lignes { get; set; } = new();
    }

    public class CreateLigneFactureDto
    {
        public int Ordre { get; set; }
        public string Designation { get; set; } = string.Empty;
        public string? Description { get; set; }
        public string Unite { get; set; } = string.Empty;
        public decimal Quantite { get; set; }
        public decimal PrixUnitaire { get; set; }
        public decimal TauxRemise { get; set; } = 0;
    }

    public class UpdateFactureDto
    {
        public string? Objet { get; set; }
        public TypeFacture? Type { get; set; }
        public DateTime? DateFacture { get; set; }
        public DateTime? DateEcheance { get; set; }
        public decimal? TauxTVA { get; set; }
        public decimal? TauxRetenueGarantie { get; set; }
        public string? Notes { get; set; }
        public List<CreateLigneFactureDto>? Lignes { get; set; }
    }

    public class ChangerStatutFactureDto
    {
        public StatutFacture Statut { get; set; }
        public string? Commentaire { get; set; }
    }

    public class FactureFilterDto
    {
        public string? Search { get; set; }
        public TypeFacture? Type { get; set; }
        public StatutFacture? Statut { get; set; }
        public Guid? ClientId { get; set; }
        public Guid? ChantierId { get; set; }
        public bool? EnRetardSeulement { get; set; }
        public DateTime? DateDebut { get; set; }
        public DateTime? DateFin { get; set; }
        public int Page { get; set; } = 1;
        public int PageSize { get; set; } = 20;
        public string? SortBy { get; set; }
        public bool SortDesc { get; set; } = true;
    }

    // Paiement
    public class PaiementDto
    {
        public Guid Id { get; set; }
        public Guid FactureId { get; set; }
        public string FactureNumero { get; set; } = string.Empty;
        public decimal Montant { get; set; }
        public DateTime DatePaiement { get; set; }
        public ModePaiement Mode { get; set; }
        public string? Reference { get; set; }
        public string? Notes { get; set; }
        public DateTime CreeLe { get; set; }
    }

    public class CreatePaiementDto
    {
        public Guid FactureId { get; set; }
        public decimal Montant { get; set; }
        public DateTime DatePaiement { get; set; } = DateTime.UtcNow;
        public ModePaiement Mode { get; set; }
        public string? Reference { get; set; }
        public string? Notes { get; set; }
    }
}
