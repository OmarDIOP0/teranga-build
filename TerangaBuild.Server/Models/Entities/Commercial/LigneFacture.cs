using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using TerangaBuild.Server.Models.Entities.Base;

namespace TerangaBuild.Server.Models.Entities.Commercial
{
    public class LigneFacture : BaseEntity
    {
        public Guid FactureId { get; set; }
        public virtual Facture Facture { get; set; } = null!;

        public int NumeroLigne { get; set; }

        [MaxLength(500)]
        public string Designation { get; set; } = null!;

        [MaxLength(20)]
        public string? Unite { get; set; }

        [Column(TypeName = "decimal(18,4)")]
        public decimal Quantite { get; set; }

        [Column(TypeName = "decimal(18,2)")]
        public decimal PrixUnitaire { get; set; }

        [Column(TypeName = "decimal(18,2)")]
        public decimal MontantHT { get; set; }

        // Pour les factures de situation : cumul avancement
        [Column(TypeName = "decimal(5,2)")]
        public decimal? PourcentageAvancement { get; set; }

        [Column(TypeName = "decimal(18,2)")]
        public decimal? MontantPrecedent { get; set; } // Montant situation précédente

        [Column(TypeName = "decimal(18,2)")]
        public decimal? MontantMois { get; set; } // Montant cette situation

        [MaxLength(100)]
        public string? Lot { get; set; }

        public int OrdreAffichage { get; set; }
    }
}
