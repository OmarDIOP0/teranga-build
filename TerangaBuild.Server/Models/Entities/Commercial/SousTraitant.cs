using System.ComponentModel.DataAnnotations;
using TerangaBuild.Server.Models.Entities.Base;
using TerangaBuild.Server.Models.Enums;

namespace TerangaBuild.Server.Models.Entities.Commercial
{
    public class SousTraitant : TenantEntity
    {
        [MaxLength(15)]
        public string Code { get; set; } = null!; // ST-001

        [MaxLength(200)]
        public string RaisonSociale { get; set; } = null!;

        public TypeSousTraitance Specialite { get; set; }

        [MaxLength(50)]
        public string? NINEA { get; set; }

        [MaxLength(500)]
        public string? Adresse { get; set; }

        [MaxLength(30)]
        public string? Telephone { get; set; }

        [MaxLength(150)]
        public string? Email { get; set; }

        [MaxLength(100)]
        public string? ResponsableNom { get; set; }

        [MaxLength(30)]
        public string? ResponsableTelephone { get; set; }

        // Évaluation
        public decimal? NoteGlobale { get; set; }

        [MaxLength(1000)]
        public string? Notes { get; set; }

        public StatutGeneral Statut { get; set; } = StatutGeneral.Actif;

        // Navigation
        public virtual ICollection<ContratSousTraitant> Contrats { get; set; } = new List<ContratSousTraitant>();
    }
}
