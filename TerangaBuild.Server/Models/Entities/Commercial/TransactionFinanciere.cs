using TerangaBuild.Server.Models.Entities.Chantiers;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using TerangaBuild.Server.Models.Entities.Base;
using TerangaBuild.Server.Models.Enums;

namespace TerangaBuild.Server.Models.Entities.Commercial
{
    public class TransactionFinanciere : TenantEntity
    {
        [MaxLength(20)]
        public string Code { get; set; } = null!; // TRX-2026-001

        public TypeTransaction Type { get; set; }
        public CategorieDepense? Categorie { get; set; }

        [MaxLength(500)]
        public string Description { get; set; } = null!;

        [Column(TypeName = "decimal(18,2)")]
        public decimal Montant { get; set; }

        public DateTime DateTransaction { get; set; }

        [MaxLength(100)]
        public string? Reference { get; set; }

        public ModePaiement ModePaiement { get; set; }

        [MaxLength(200)]
        public string? Beneficiaire { get; set; }

        public Guid? CompteBancaireId { get; set; }
        public virtual CompteBancaire? CompteBancaire { get; set; }

        public Guid? ChantierId { get; set; }
        public virtual Chantier? Chantier { get; set; }

        public Guid? FactureId { get; set; }
        public Guid? BonCommandeId { get; set; }

        public bool EstValidee { get; set; } = false;

        [MaxLength(500)]
        public string? PieceJointeUrl { get; set; }
    }
}

