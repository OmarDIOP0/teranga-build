using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using TerangaBuild.Server.Models.Entities.Achat;
using TerangaBuild.Server.Models.Entities.Base;
using TerangaBuild.Server.Models.Enums;

namespace TerangaBuild.Server.Models.Entities.Stock
{
    public class Materiaux : TenantEntity
    {
        [MaxLength(15)]
        public string Code { get; set; } = null!; // MAT-001

        [MaxLength(300)]
        public string Designation { get; set; } = null!;

        [MaxLength(500)]
        public string? Description { get; set; }

        public CategorieMateriaux Categorie { get; set; }

        [MaxLength(20)]
        public string Unite { get; set; } = null!; // sacs, barres, m³, m², kg, u

        // Prix
        [Column(TypeName = "decimal(18,2)")]
        public decimal PrixUnitaire { get; set; }

        [Column(TypeName = "decimal(18,2)")]
        public decimal? PrixUnitaireMoyen { get; set; } // PUMP

        // Stock
        [Column(TypeName = "decimal(18,4)")]
        public decimal StockActuel { get; set; } = 0;

        [Column(TypeName = "decimal(18,4)")]
        public decimal SeuilAlerte { get; set; }

        [Column(TypeName = "decimal(18,4)")]
        public decimal? StockMinimum { get; set; }

        [Column(TypeName = "decimal(18,4)")]
        public decimal? StockMaximum { get; set; }

        // Emplacement
        [MaxLength(100)]
        public string? Emplacement { get; set; } // Magasin, Zone

        // Fournisseur principal
        public Guid? FournisseurPrincipalId { get; set; }
        public virtual Fournisseur? FournisseurPrincipal { get; set; }

        [MaxLength(100)]
        public string? ReferenceFournisseur { get; set; }

        public StatutGeneral Statut { get; set; } = StatutGeneral.Actif;

        // Navigation
        public virtual ICollection<MouvementStock> Mouvements { get; set; } = new List<MouvementStock>();
        public virtual ICollection<LigneBonCommande> LignesCommande { get; set; } = new List<LigneBonCommande>();
    }
}
