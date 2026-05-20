using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using TerangaBuild.Server.Models.Entities.Achat;
using TerangaBuild.Server.Models.Entities.Base;
using TerangaBuild.Server.Models.Enums;

namespace TerangaBuild.Server.Models.Entities.Rh
{
    public class BulletinPaie : TenantEntity
    {
        [MaxLength(20)]
        public string Numero { get; set; } = null!; // BP-2026-05-001

        public Guid EmployeId { get; set; }
        public virtual Employe Employe { get; set; } = null!;

        public int Mois { get; set; }
        public int Annee { get; set; }

        public StatutPaie Statut { get; set; } = StatutPaie.Brouillon;

        // Jours et heures
        public int JoursTravailles { get; set; }
        public decimal HeuresNormales { get; set; }
        public decimal HeuresSupplementaires { get; set; }

        // Rémunération brute
        [Column(TypeName = "decimal(18,2)")]
        public decimal SalaireBase { get; set; }

        [Column(TypeName = "decimal(18,2)")]
        public decimal TotalPrimes { get; set; } = 0;

        [Column(TypeName = "decimal(18,2)")]
        public decimal TotalIndemnites { get; set; } = 0;

        [Column(TypeName = "decimal(18,2)")]
        public decimal TotalHeuresSupp { get; set; } = 0;

        [Column(TypeName = "decimal(18,2)")]
        public decimal SalaireBrut { get; set; }

        // Cotisations salariales
        [Column(TypeName = "decimal(18,2)")]
        public decimal CotisationIPRES_RG { get; set; }    // Régime général 5.6%

        [Column(TypeName = "decimal(18,2)")]
        public decimal CotisationIPRES_RC { get; set; }    // Régime complémentaire 3.6%

        [Column(TypeName = "decimal(18,2)")]
        public decimal IR { get; set; }                     // Impôt sur le revenu

        [Column(TypeName = "decimal(18,2)")]
        public decimal TRIMF { get; set; }                  // Taxe min forfaitaire

        [Column(TypeName = "decimal(18,2)")]
        public decimal TotalRetenues { get; set; }

        // Cotisations patronales
        [Column(TypeName = "decimal(18,2)")]
        public decimal CotisationPatronaleIPRES_RG { get; set; }  // 8.4%

        [Column(TypeName = "decimal(18,2)")]
        public decimal CotisationPatronaleIPRES_RC { get; set; }  // 3.6%

        [Column(TypeName = "decimal(18,2)")]
        public decimal CotisationCSS { get; set; }                 // CSS 7%

        [Column(TypeName = "decimal(18,2)")]
        public decimal CF { get; set; }                             // Contribution forfaitaire 3%

        [Column(TypeName = "decimal(18,2)")]
        public decimal TotalCotisationsPatronales { get; set; }

        // Avances et prêts
        [Column(TypeName = "decimal(18,2)")]
        public decimal Avances { get; set; } = 0;

        [Column(TypeName = "decimal(18,2)")]
        public decimal Prets { get; set; } = 0;

        // Net
        [Column(TypeName = "decimal(18,2)")]
        public decimal SalaireNet { get; set; }

        [Column(TypeName = "decimal(18,2)")]
        public decimal NetAPayer { get; set; }

        public ModePaiement ModePaiement { get; set; }
        public DateTime? DatePaiement { get; set; }

        // Navigation
        public virtual ICollection<LigneBulletinPaie> Lignes { get; set; } = new List<LigneBulletinPaie>();
    }
}
