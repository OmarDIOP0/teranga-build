using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using TerangaBuild.Server.Models.Entities.Base;

namespace TerangaBuild.Server.Models.Entities.Commercial
{
    public class LigneDevis : BaseEntity
    {
        public Guid DevisId { get; set; }
        public virtual Devis Devis { get; set; } = null!;

        public int NumeroLigne { get; set; }

        [MaxLength(20)]
        public string? CodeArticle { get; set; }

        [MaxLength(500)]
        public string Designation { get; set; } = null!;

        [MaxLength(2000)]
        public string? Description { get; set; }

        [MaxLength(20)]
        public string? Unite { get; set; } // m², m³, ml, kg, u, ff, ens

        [Column(TypeName = "decimal(18,4)")]
        public decimal Quantite { get; set; }

        [Column(TypeName = "decimal(18,2)")]
        public decimal PrixUnitaire { get; set; }

        [Column(TypeName = "decimal(18,2)")]
        public decimal MontantHT { get; set; }

        // Lot / Chapitre pour organisation
        [MaxLength(100)]
        public string? Lot { get; set; } // Ex: Lot 1 - Gros Œuvre

        [MaxLength(100)]
        public string? SousLot { get; set; }

        public int OrdreAffichage { get; set; }

        public bool EstTitre { get; set; } = false;  // Ligne titre de section
        public bool EstSousTotal { get; set; } = false;
    }
}
