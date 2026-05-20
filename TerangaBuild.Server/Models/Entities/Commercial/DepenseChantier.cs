using TerangaBuild.Server.Models.Entities.Chantiers;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using TerangaBuild.Server.Models.Entities.Base;
using TerangaBuild.Server.Models.Enums;

namespace TerangaBuild.Server.Models.Entities.Commercial
{
    public class DepenseChantier : TenantEntity
    {
        [MaxLength(20)]
        public string Code { get; set; } = null!;

        public Guid ChantierId { get; set; }
        public virtual Chantier Chantier { get; set; } = null!;

        public CategorieDepense Categorie { get; set; }

        [MaxLength(500)]
        public string Description { get; set; } = null!;

        [Column(TypeName = "decimal(18,2)")]
        public decimal Montant { get; set; }

        public DateTime DateDepense { get; set; }

        [MaxLength(200)]
        public string? Beneficiaire { get; set; }

        [MaxLength(100)]
        public string? Reference { get; set; } // N° reçu, bon, etc.

        public ModePaiement ModePaiement { get; set; }

        public bool EstValidee { get; set; } = false;
        public Guid? ValideeParId { get; set; }

        [MaxLength(500)]
        public string? PieceJointeUrl { get; set; }
    }
}

