using System.ComponentModel.DataAnnotations;
using TerangaBuild.Server.Models.Entities.Base;
using TerangaBuild.Server.Models.Entities.Rh;

namespace TerangaBuild.Server.Models.Entities.Chantiers
{
    public class JournalChantier : TenantEntity
    {
        public Guid ChantierId { get; set; }
        public virtual Chantier Chantier { get; set; } = null!;

        public DateTime DateJournal { get; set; }

        // Météo
        [MaxLength(50)]
        public string? Meteo { get; set; } // Ensoleillé, Pluie, etc.

        public decimal? Temperature { get; set; }

        // Effectif du jour
        public int NombreOuvriers { get; set; }
        public int NombreCadres { get; set; }
        public int NombreSousTraitants { get; set; }

        // Heures
        public decimal HeuresTravaillees { get; set; }
        public decimal? HeuresArret { get; set; }

        [MaxLength(500)]
        public string? MotifArret { get; set; }

        // Travaux réalisés
        [MaxLength(4000)]
        public string TravauxRealises { get; set; } = null!;

        // Matériaux utilisés
        [MaxLength(2000)]
        public string? MateriauxUtilises { get; set; }

        // Observations
        [MaxLength(2000)]
        public string? Observations { get; set; }

        [MaxLength(2000)]
        public string? ProblemesSecurity { get; set; }

        [MaxLength(2000)]
        public string? Incidents { get; set; }

        // Visiteurs
        [MaxLength(1000)]
        public string? Visiteurs { get; set; }

        // Rédacteur
        public Guid? RedacteurId { get; set; }
        public virtual Employe? Redacteur { get; set; }
    }
}
