using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using TerangaBuild.Server.Models.Entities.Base;
using TerangaBuild.Server.Models.Entities.Rh;
using TerangaBuild.Server.Models.Enums;

namespace TerangaBuild.Server.Models.Entities.Chantiers
{
    public class TacheChantier : TenantEntity
    {
        [MaxLength(300)]
        public string Libelle { get; set; } = null!;

        [MaxLength(2000)]
        public string? Description { get; set; }

        public PrioriteChantier Priorite { get; set; } = PrioriteChantier.Normale;

        public DateTime? DateDebutPrevue { get; set; }
        public DateTime? DateFinPrevue { get; set; }
        public DateTime? DateDebutReelle { get; set; }
        public DateTime? DateFinReelle { get; set; }

        [Column(TypeName = "decimal(5,2)")]
        public decimal PourcentageAvancement { get; set; } = 0;

        public bool EstTerminee { get; set; } = false;

        public Guid ChantierId { get; set; }
        public virtual Chantier Chantier { get; set; } = null!;

        public Guid? PhaseId { get; set; }
        public virtual PhaseChantierEntity? Phase { get; set; }

        public Guid? ResponsableId { get; set; }
        public virtual Employe? Responsable { get; set; }

        // Tâche parente (pour sous-tâches)
        public Guid? TacheParenteId { get; set; }
        public virtual TacheChantier? TacheParente { get; set; }
        public virtual ICollection<TacheChantier> SousTaches { get; set; } = new List<TacheChantier>();
    }
}
