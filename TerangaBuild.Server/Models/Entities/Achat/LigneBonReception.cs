using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using TerangaBuild.Server.Models.Entities.Base;
using TerangaBuild.Server.Models.Entities.Stock;

namespace TerangaBuild.Server.Models.Entities.Achat
{
    public class LigneBonReception : BaseEntity
    {
        public Guid BonReceptionId { get; set; }
        public virtual BonReception BonReception { get; set; } = null!;
        public Guid MateriauId { get; set; }
        public virtual Materiaux Materiaux { get; set; } = null!;

        [Column(TypeName = "decimal(18,4)")]
        public decimal QuantiteRecue { get; set; }

        [Column(TypeName = "decimal(18,4)")]
        public decimal? QuantiteRefusee { get; set; }

        [MaxLength(500)]
        public string? MotifRefus { get; set; }

        public bool EstConforme { get; set; } = true;
    }
}
