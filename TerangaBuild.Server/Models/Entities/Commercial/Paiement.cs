using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using TerangaBuild.Server.Models.Entities.Base;
using TerangaBuild.Server.Models.Enums;

namespace TerangaBuild.Server.Models.Entities.Commercial
{
    public class Paiement : TenantEntity
    {
        [MaxLength(20)]
        public string Reference { get; set; } = null!; // PAI-2026-001

        public Guid FactureId { get; set; }
        public virtual Facture Facture { get; set; } = null!;

        [Column(TypeName = "decimal(18,2)")]
        public decimal Montant { get; set; }

        public DateTime DatePaiement { get; set; }

        public ModePaiement ModePaiement { get; set; }

        [MaxLength(100)]
        public string? NumeroCheque { get; set; }

        [MaxLength(200)]
        public string? Banque { get; set; }

        [MaxLength(100)]
        public string? ReferenceVirement { get; set; }

        [MaxLength(100)]
        public string? NumeroMobileMoney { get; set; }

        [MaxLength(500)]
        public string? Notes { get; set; }

        public bool EstValide { get; set; } = false;

        public Guid? CompteBancaireId { get; set; }
        public virtual CompteBancaire? CompteBancaire { get; set; }
    }
}
