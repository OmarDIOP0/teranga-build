using System.ComponentModel.DataAnnotations;
using TerangaBuild.Server.Models.Entities.Base;
using TerangaBuild.Server.Models.Entities.Rh;

namespace TerangaBuild.Server.Models.Entities.Chantiers
{
    public class AffectationPersonnel : TenantEntity
    {
        public Guid EmployeId { get; set; }
        public virtual Employe Employe { get; set; } = null!;

        public Guid ChantierId { get; set; }
        public virtual Chantier Chantier { get; set; } = null!;

        [MaxLength(100)]
        public string? Fonction { get; set; } // Rôle sur le chantier

        public DateTime DateDebut { get; set; }
        public DateTime? DateFin { get; set; }

        public bool EstActif { get; set; } = true;
    }
}
