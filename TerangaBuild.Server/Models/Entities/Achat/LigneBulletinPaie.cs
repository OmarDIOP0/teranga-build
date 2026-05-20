using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using TerangaBuild.Server.Models.Entities.Base;
using TerangaBuild.Server.Models.Entities.Rh;
using TerangaBuild.Server.Models.Enums;

namespace TerangaBuild.Server.Models.Entities.Achat
{
    public class LigneBulletinPaie : BaseEntity
    {
        public Guid BulletinPaieId { get; set; }
        public virtual BulletinPaie BulletinPaie { get; set; } = null!;

        public TypeRubrique Rubrique { get; set; }

        [MaxLength(200)]
        public string Libelle { get; set; } = null!;

        [Column(TypeName = "decimal(18,2)")]
        public decimal Base { get; set; }

        [Column(TypeName = "decimal(5,2)")]
        public decimal? Taux { get; set; }

        [Column(TypeName = "decimal(18,2)")]
        public decimal MontantSalarial { get; set; } = 0;  // Retenue

        [Column(TypeName = "decimal(18,2)")]
        public decimal MontantPatronal { get; set; } = 0;  // Charge

        [Column(TypeName = "decimal(18,2)")]
        public decimal Gain { get; set; } = 0;              // Prime/Indemnité

        public int Ordre { get; set; }
    }
}
