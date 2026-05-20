using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using TerangaBuild.Server.Models.Entities.Achat;
using TerangaBuild.Server.Models.Entities.Base;
using TerangaBuild.Server.Models.Entities.Chantiers;
using TerangaBuild.Server.Models.Enums;

namespace TerangaBuild.Server.Models.Entities.Stock
{
    public class MouvementStock : TenantEntity
    {
        [MaxLength(20)]
        public string Code { get; set; } = null!; // MVT-2026-001

        public Guid MateriauxId { get; set; }
        public virtual Materiaux Materiaux { get; set; } = null!;

        public TypeMouvementStock TypeMouvement { get; set; }

        [Column(TypeName = "decimal(18,4)")]
        public decimal Quantite { get; set; }

        [Column(TypeName = "decimal(18,2)")]
        public decimal? PrixUnitaire { get; set; }

        [Column(TypeName = "decimal(18,2)")]
        public decimal? MontantTotal { get; set; }

        // Stock avant/après pour traçabilité
        [Column(TypeName = "decimal(18,4)")]
        public decimal StockAvant { get; set; }

        [Column(TypeName = "decimal(18,4)")]
        public decimal StockApres { get; set; }

        public DateTime DateMouvement { get; set; } = DateTime.UtcNow;

        [MaxLength(500)]
        public string? Motif { get; set; }

        [MaxLength(100)]
        public string? ReferenceDocument { get; set; } // N° bon de sortie/livraison

        // Chantier destination (pour sorties)
        public Guid? ChantierId { get; set; }
        public virtual Chantier? Chantier { get; set; }

        // Bon de commande source (pour entrées)
        public Guid? BonCommandeId { get; set; }
        public virtual BonCommande? BonCommande { get; set; }

        // Qui a fait le mouvement
        public Guid? EffectueParId { get; set; }
        public virtual Utilisateur? EffectuePar { get; set; }
    }
}
