using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using System.Text.RegularExpressions;
using TerangaBuild.Server.Models.Entities.Base;
using TerangaBuild.Server.Models.Entities.Commercial;
using TerangaBuild.Server.Models.Entities.Rh;
using TerangaBuild.Server.Models.Entities.Stock;
using TerangaBuild.Server.Models.Enums;

namespace TerangaBuild.Server.Models.Entities.Chantiers
{
    public class Chantier : TenantEntity
    {
        [MaxLength(15)]
        public string Code { get; set; } = null!; // CH-2026-001

        [MaxLength(300)]
        public string Nom { get; set; } = null!;

        [MaxLength(2000)]
        public string? Description { get; set; }

        public TypeChantier Type { get; set; }
        public StatutChantier Statut { get; set; } = StatutChantier.Planifie;
        public PrioriteChantier Priorite { get; set; } = PrioriteChantier.Normale;

        // Localisation
        [MaxLength(500)]
        public string? Adresse { get; set; }

        [MaxLength(100)]
        public string? Ville { get; set; }

        [MaxLength(100)]
        public string? Region { get; set; }

        public double? Latitude { get; set; }
        public double? Longitude { get; set; }

        // Dates
        public DateTime? DateDebutPrevue { get; set; }
        public DateTime? DateFinPrevue { get; set; }
        public DateTime? DateDebutReelle { get; set; }
        public DateTime? DateFinReelle { get; set; }
        public int? DureePrevisionnelleJours { get; set; }

        // Budget
        [Column(TypeName = "decimal(18,2)")]
        public decimal BudgetPrevisionnel { get; set; }

        [Column(TypeName = "decimal(18,2)")]
        public decimal MontantDepense { get; set; } = 0;

        [Column(TypeName = "decimal(18,2)")]
        public decimal MontantFacture { get; set; } = 0;

        // Avancement
        [Column(TypeName = "decimal(5,2)")]
        public decimal PourcentageAvancement { get; set; } = 0;

        // Numéro permis de construire
        [MaxLength(100)]
        public string? NumeroPermis { get; set; }

        [MaxLength(100)]
        public string? NumeroMarche { get; set; } // Numéro du marché public si applicable

        // Surface
        [Column(TypeName = "decimal(12,2)")]
        public decimal? SurfaceTerrain { get; set; } // m²

        [Column(TypeName = "decimal(12,2)")]
        public decimal? SurfacePlancher { get; set; } // m²

        public int? NombreNiveaux { get; set; } // R+1, R+5, etc.

        [MaxLength(2000)]
        public string? Notes { get; set; }

        // Relations
        public Guid ClientId { get; set; }
        public virtual Client Client { get; set; } = null!;

        public Guid? ChefChantierId { get; set; }
        public virtual Employe? ChefChantier { get; set; }

        public Guid? ConducteurTravauxId { get; set; }
        public virtual Employe? ConducteurTravaux { get; set; }

        // Navigation
        public virtual ICollection<PhaseChantierEntity> Phases { get; set; } = new List<PhaseChantierEntity>();
        public virtual ICollection<TacheChantier> Taches { get; set; } = new List<TacheChantier>();
        public virtual ICollection<JournalChantier> Journal { get; set; } = new List<JournalChantier>();
        public virtual ICollection<Devis> Devis { get; set; } = new List<Devis>();
        public virtual ICollection<Facture> Factures { get; set; } = new List<Facture>();
        public virtual ICollection<AffectationPersonnel> AffectationsPersonnel { get; set; } = new List<AffectationPersonnel>();
        public virtual ICollection<AffectationEquipement> AffectationsEquipement { get; set; } = new List<AffectationEquipement>();
        public virtual ICollection<MouvementStock> MouvementsStock { get; set; } = new List<MouvementStock>();
        public virtual ICollection<ContratSousTraitant> ContratsSousTraitants { get; set; } = new List<ContratSousTraitant>();
        public virtual ICollection<DocumentChantier> Documents { get; set; } = new List<DocumentChantier>();
        public virtual ICollection<DepenseChantier> Depenses { get; set; } = new List<DepenseChantier>();
    }
}
