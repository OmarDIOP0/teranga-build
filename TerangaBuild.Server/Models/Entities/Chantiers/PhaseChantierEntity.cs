using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using TerangaBuild.Server.Models.Entities.Base;
using TerangaBuild.Server.Models.Enums;

namespace TerangaBuild.Server.Models.Entities.Chantiers
{
    public class PhaseChantierEntity : TenantEntity
    {
        public Guid ChantierId { get; set; }
        public virtual Chantier Chantier { get; set; } = null!;

        public PhaseChantier Phase { get; set; }

        [MaxLength(200)]
        public string Libelle { get; set; } = null!;

        public int Ordre { get; set; }

        public DateTime? DateDebutPrevue { get; set; }
        public DateTime? DateFinPrevue { get; set; }
        public DateTime? DateDebutReelle { get; set; }
        public DateTime? DateFinReelle { get; set; }

        [Column(TypeName = "decimal(5,2)")]
        public decimal PourcentageAvancement { get; set; } = 0;

        [Column(TypeName = "decimal(18,2)")]
        public decimal BudgetAlloue { get; set; }

        [MaxLength(1000)]
        public string? Notes { get; set; }

        public virtual ICollection<TacheChantier> Taches { get; set; } = new List<TacheChantier>();
    }
}
