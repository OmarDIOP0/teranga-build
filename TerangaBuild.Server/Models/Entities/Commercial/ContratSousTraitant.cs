using TerangaBuild.Server.Models.Entities.Chantiers;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using TerangaBuild.Server.Models.Entities.Base;
using TerangaBuild.Server.Models.Enums;

namespace TerangaBuild.Server.Models.Entities.Commercial
{
    public class ContratSousTraitant : TenantEntity
    {
        [MaxLength(20)]
        public string Numero { get; set; } = null!; // CST-2026-001

        public Guid SousTraitantId { get; set; }
        public virtual SousTraitant SousTraitant { get; set; } = null!;

        public Guid ChantierId { get; set; }
        public virtual Chantier Chantier { get; set; } = null!;

        [MaxLength(500)]
        public string Objet { get; set; } = null!;

        public StatutContratSousTraitance Statut { get; set; } = StatutContratSousTraitance.Negociation;

        public DateTime DateDebut { get; set; }
        public DateTime? DateFin { get; set; }

        [Column(TypeName = "decimal(18,2)")]
        public decimal MontantContrat { get; set; }

        [Column(TypeName = "decimal(18,2)")]
        public decimal MontantPaye { get; set; } = 0;

        [Column(TypeName = "decimal(5,2)")]
        public decimal TauxRetenueGarantie { get; set; } = 5m;

        [Column(TypeName = "decimal(5,2)")]
        public decimal PourcentageAvancement { get; set; } = 0;

        [MaxLength(4000)]
        public string? ConditionsParticulieres { get; set; }

        [MaxLength(1000)]
        public string? Notes { get; set; }
    }
}

