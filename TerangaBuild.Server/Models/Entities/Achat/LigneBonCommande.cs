using System.ComponentModel.DataAnnotations.Schema;
using TerangaBuild.Server.Models.Entities.Base;
using TerangaBuild.Server.Models.Entities.Stock;

namespace TerangaBuild.Server.Models.Entities.Achat
{
    public class LigneBonCommande : BaseEntity
    {
        public Guid BonCommandeId { get; set; }
        public virtual BonCommande BonCommande { get; set; } = null!;

        public Guid MateriauId { get; set; }
        public virtual Materiaux Materiaux { get; set; } = null!;

        public int NumeroLigne { get; set; }

        [Column(TypeName = "decimal(18,4)")]
        public decimal QuantiteCommandee { get; set; }

        [Column(TypeName = "decimal(18,4)")]
        public decimal QuantiteRecue { get; set; } = 0;

        [Column(TypeName = "decimal(18,2)")]
        public decimal PrixUnitaire { get; set; }

        [Column(TypeName = "decimal(18,2)")]
        public decimal MontantHT { get; set; }
    }
}
