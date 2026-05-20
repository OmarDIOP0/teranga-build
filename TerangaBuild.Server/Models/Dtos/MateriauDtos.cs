using TerangaBuild.Server.Models.Enums;

namespace TerangaBuild.Server.Models.Dtos
{
    public class MateriauDto
    {
        public Guid Id { get; set; }
        public string Code { get; set; } = string.Empty;
        public string Designation { get; set; } = string.Empty;
        public string? Description { get; set; }
        public CategorieMateriaux Categorie { get; set; }
        public string Unite { get; set; } = string.Empty;
        public decimal PrixUnitaire { get; set; }
        public decimal? PrixUnitaireMoyen { get; set; }
        public decimal StockActuel { get; set; }
        public decimal SeuilAlerte { get; set; }
        public decimal? StockMinimum { get; set; }
        public decimal? StockMaximum { get; set; }
        public string? Emplacement { get; set; }
        public Guid? FournisseurPrincipalId { get; set; }
        public string? FournisseurNom { get; set; }
        public string? ReferenceFournisseur { get; set; }
        public StatutGeneral Statut { get; set; }
        public bool EnAlerte => StockActuel <= SeuilAlerte;
        public DateTime CreeLe { get; set; }
    }

    public class MateriauListDto
    {
        public Guid Id { get; set; }
        public string Code { get; set; } = string.Empty;
        public string Designation { get; set; } = string.Empty;
        public CategorieMateriaux Categorie { get; set; }
        public string Unite { get; set; } = string.Empty;
        public decimal PrixUnitaire { get; set; }
        public decimal StockActuel { get; set; }
        public decimal SeuilAlerte { get; set; }
        public bool EnAlerte { get; set; }
        public StatutGeneral Statut { get; set; }
    }

    public class CreateMateriauDto
    {
        public string Designation { get; set; } = string.Empty;
        public string? Description { get; set; }
        public CategorieMateriaux Categorie { get; set; }
        public string Unite { get; set; } = string.Empty;
        public decimal PrixUnitaire { get; set; }
        public decimal SeuilAlerte { get; set; }
        public decimal? StockMinimum { get; set; }
        public decimal? StockMaximum { get; set; }
        public string? Emplacement { get; set; }
        public Guid? FournisseurPrincipalId { get; set; }
        public string? ReferenceFournisseur { get; set; }
    }

    public class UpdateMateriauDto
    {
        public string? Designation { get; set; }
        public string? Description { get; set; }
        public CategorieMateriaux? Categorie { get; set; }
        public string? Unite { get; set; }
        public decimal? PrixUnitaire { get; set; }
        public decimal? SeuilAlerte { get; set; }
        public decimal? StockMinimum { get; set; }
        public decimal? StockMaximum { get; set; }
        public string? Emplacement { get; set; }
        public Guid? FournisseurPrincipalId { get; set; }
        public string? ReferenceFournisseur { get; set; }
        public StatutGeneral? Statut { get; set; }
    }

    public class MateriauFilterDto
    {
        public string? Search { get; set; }
        public CategorieMateriaux? Categorie { get; set; }
        public bool? EnAlerteSeulement { get; set; }
        public StatutGeneral? Statut { get; set; }
        public int Page { get; set; } = 1;
        public int PageSize { get; set; } = 20;
        public string? SortBy { get; set; }
        public bool SortDesc { get; set; } = false;
    }

    // Mouvement Stock
    public class MouvementStockDto
    {
        public Guid Id { get; set; }
        public Guid MateriauxId { get; set; }
        public string MateriauDesignation { get; set; } = string.Empty;
        public TypeMouvementStock Type { get; set; }
        public decimal Quantite { get; set; }
        public decimal? StockAvant { get; set; }
        public decimal? StockApres { get; set; }
        public string? Reference { get; set; }
        public string? Motif { get; set; }
        public Guid? ChantierId { get; set; }
        public string? ChantierNom { get; set; }
        public DateTime CreeLe { get; set; }
    }

    public class CreateMouvementStockDto
    {
        public Guid MateriauxId { get; set; }
        public TypeMouvementStock Type { get; set; }
        public decimal Quantite { get; set; }
        public string? Reference { get; set; }
        public string? Motif { get; set; }
        public Guid? ChantierId { get; set; }
        public decimal? PrixUnitaire { get; set; }
    }
}
