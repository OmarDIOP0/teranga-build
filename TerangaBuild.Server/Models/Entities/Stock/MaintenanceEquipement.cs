using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using TerangaBuild.Server.Models.Entities.Base;

namespace TerangaBuild.Server.Models.Entities.Stock
{
    public class MaintenanceEquipement : TenantEntity
    {
        [MaxLength(20)]
        public string Code { get; set; } = null!;

        public Guid EquipementId { get; set; }
        public virtual Equipement Equipement { get; set; } = null!;

        [MaxLength(50)]
        public string TypeMaintenance { get; set; } = null!; // Préventive, Corrective, Révision

        [MaxLength(500)]
        public string Description { get; set; } = null!;

        public DateTime DateDebut { get; set; }
        public DateTime? DateFin { get; set; }

        [Column(TypeName = "decimal(18,2)")]
        public decimal Cout { get; set; }

        [MaxLength(200)]
        public string? Prestataire { get; set; }

        [MaxLength(1000)]
        public string? Observations { get; set; }

        public bool EstTerminee { get; set; } = false;
    }
}
