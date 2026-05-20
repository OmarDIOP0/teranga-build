using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using TerangaBuild.Server.Models.Entities.Base;
using TerangaBuild.Server.Models.Entities.Chantiers;

namespace TerangaBuild.Server.Models.Entities.Stock
{
    public class AffectationEquipement : TenantEntity
    {
        public Guid EquipementId { get; set; }
        public virtual Equipement Equipement { get; set; } = null!;

        public Guid ChantierId { get; set; }
        public virtual Chantier Chantier { get; set; } = null!;

        public DateTime DateDebut { get; set; }
        public DateTime? DateFin { get; set; }

        public decimal? HeuresUtilisees { get; set; }

        [Column(TypeName = "decimal(18,2)")]
        public decimal? CoutTotal { get; set; }

        [MaxLength(500)]
        public string? Notes { get; set; }

        public bool EstActif { get; set; } = true;
    }
}
