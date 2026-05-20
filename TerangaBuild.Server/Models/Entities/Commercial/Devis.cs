using TerangaBuild.Server.Models.Entities.Chantiers;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using System.Text.RegularExpressions;
using TerangaBuild.Server.Models.Entities.Base;
using TerangaBuild.Server.Models.Enums;

namespace TerangaBuild.Server.Models.Entities.Commercial
{
    public class Devis : TenantEntity
    {
        [MaxLength(20)]
        public string Numero { get; set; } = null!; // DV-2026-001

        [MaxLength(300)]
        public string Objet { get; set; } = null!;

        [MaxLength(2000)]
        public string? Description { get; set; }

        public TypeDevis Type { get; set; } = TypeDevis.QuantitatifEstimatif;
        public StatutDevis Statut { get; set; } = StatutDevis.Brouillon;

        public DateTime DateDevis { get; set; } = DateTime.UtcNow;
        public DateTime? DateValidite { get; set; }
        public int DelaiValiditeJours { get; set; } = 30;

        // Montants
        [Column(TypeName = "decimal(18,2)")]
        public decimal MontantHT { get; set; }

        [Column(TypeName = "decimal(5,2)")]
        public decimal TauxTVA { get; set; } = 18m;

        [Column(TypeName = "decimal(18,2)")]
        public decimal MontantTVA { get; set; }

        [Column(TypeName = "decimal(18,2)")]
        public decimal MontantTTC { get; set; }

        [Column(TypeName = "decimal(5,2)")]
        public decimal TauxRemise { get; set; } = 0;

        [Column(TypeName = "decimal(18,2)")]
        public decimal MontantRemise { get; set; } = 0;

        // Délais
        public int? DelaiExecutionJours { get; set; }

        [MaxLength(200)]
        public string? ConditionsPaiement { get; set; }

        // Révision
        public int NumeroRevision { get; set; } = 0;

        [MaxLength(4000)]
        public string? Notes { get; set; }

        [MaxLength(4000)]
        public string? ConditionsParticulieres { get; set; }

        // Relations
        public Guid ClientId { get; set; }
        public virtual Client Client { get; set; } = null!;

        public Guid? ChantierId { get; set; }
        public virtual Chantier? Chantier { get; set; }

        public Guid? ValideParId { get; set; }
        public DateTime? DateValidation { get; set; }

        // Navigation
        public virtual ICollection<LigneDevis> Lignes { get; set; } = new List<LigneDevis>();
        public virtual ICollection<Facture> Factures { get; set; } = new List<Facture>();
    }
}

