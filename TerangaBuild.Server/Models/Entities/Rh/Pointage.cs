using TerangaBuild.Server.Models.Entities.Chantiers;
using System.ComponentModel.DataAnnotations;
using TerangaBuild.Server.Models.Entities.Base;
using TerangaBuild.Server.Models.Enums;

namespace TerangaBuild.Server.Models.Entities.Rh
{
    public class Pointage : TenantEntity
    {
        public Guid EmployeId { get; set; }
        public virtual Employe Employe { get; set; } = null!;

        public DateTime DatePointage { get; set; }

        public StatutPresence Statut { get; set; } = StatutPresence.Present;

        public TimeSpan? HeureArrivee { get; set; }
        public TimeSpan? HeureDepart { get; set; }

        public decimal HeuresNormales { get; set; } = 8;
        public decimal HeuresSupplementaires { get; set; } = 0;
        public decimal HeuresNuit { get; set; } = 0;

        [MaxLength(500)]
        public string? Observations { get; set; }

        // Chantier où il a travaillé ce jour
        public Guid? ChantierId { get; set; }
        public virtual Chantier? Chantier { get; set; }

        // Validé par le chef de chantier
        public bool EstValide { get; set; } = false;
        public Guid? ValideParId { get; set; }
    }
}

