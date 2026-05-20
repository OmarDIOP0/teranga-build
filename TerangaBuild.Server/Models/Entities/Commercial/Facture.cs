using TerangaBuild.Server.Models.Entities.Chantiers;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using TerangaBuild.Server.Models.Entities.Base;
using TerangaBuild.Server.Models.Enums;

namespace TerangaBuild.Server.Models.Entities.Commercial
{
    public class Facture : TenantEntity
    {
        [MaxLength(20)]
        public string Numero { get; set; } = null!; // FA-2026-001

        [MaxLength(300)]
        public string Objet { get; set; } = null!;

        public TypeFacture Type { get; set; } = TypeFacture.Situation;
        public StatutFacture Statut { get; set; } = StatutFacture.Brouillon;

        public DateTime DateFacture { get; set; } = DateTime.UtcNow;
        public DateTime DateEcheance { get; set; }

        // Numéro de situation pour factures de situation
        public int? NumeroSituation { get; set; }

        // Montants
        [Column(TypeName = "decimal(18,2)")]
        public decimal MontantHT { get; set; }

        [Column(TypeName = "decimal(5,2)")]
        public decimal TauxTVA { get; set; } = 18m;

        [Column(TypeName = "decimal(18,2)")]
        public decimal MontantTVA { get; set; }

        [Column(TypeName = "decimal(18,2)")]
        public decimal MontantTTC { get; set; }

        // Retenue de garantie (5% standard BTP Sénégal)
        [Column(TypeName = "decimal(5,2)")]
        public decimal TauxRetenueGarantie { get; set; } = 5m;

        [Column(TypeName = "decimal(18,2)")]
        public decimal MontantRetenueGarantie { get; set; }

        // Montant net à payer
        [Column(TypeName = "decimal(18,2)")]
        public decimal MontantNetAPayer { get; set; }

        // Paiements
        [Column(TypeName = "decimal(18,2)")]
        public decimal MontantPaye { get; set; } = 0;

        [Column(TypeName = "decimal(18,2)")]
        public decimal ResteAPayer { get; set; }

        [MaxLength(4000)]
        public string? Notes { get; set; }

        // Pénalités de retard
        [Column(TypeName = "decimal(18,2)")]
        public decimal MontantPenalites { get; set; } = 0;

        // Relations
        public Guid ClientId { get; set; }
        public virtual Client Client { get; set; } = null!;

        public Guid? ChantierId { get; set; }
        public virtual Chantier? Chantier { get; set; }

        public Guid? DevisId { get; set; }
        public virtual Devis? Devis { get; set; }

        // Navigation
        public virtual ICollection<LigneFacture> Lignes { get; set; } = new List<LigneFacture>();
        public virtual ICollection<Paiement> Paiements { get; set; } = new List<Paiement>();
    }
}

