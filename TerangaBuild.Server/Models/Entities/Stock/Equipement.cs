using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using TerangaBuild.Server.Models.Entities.Achat;
using TerangaBuild.Server.Models.Entities.Base;
using TerangaBuild.Server.Models.Enums;

namespace TerangaBuild.Server.Models.Entities.Stock
{
    public class Equipement : TenantEntity
    {
        [MaxLength(15)]
        public string Code { get; set; } = null!; // EQP-001

        [MaxLength(200)]
        public string Designation { get; set; } = null!;

        public TypeEquipement Type { get; set; }
        public StatutEquipement Statut { get; set; } = StatutEquipement.Disponible;
        public ProprietaireEquipement Proprietaire { get; set; } = ProprietaireEquipement.Propre;

        [MaxLength(100)]
        public string? Marque { get; set; }

        [MaxLength(100)]
        public string? Modele { get; set; }

        [MaxLength(100)]
        public string? NumeroSerie { get; set; }

        [MaxLength(20)]
        public string? Immatriculation { get; set; }

        public int? AnneeAcquisition { get; set; }

        [Column(TypeName = "decimal(18,2)")]
        public decimal? ValeurAcquisition { get; set; }

        [Column(TypeName = "decimal(18,2)")]
        public decimal? CoutLocationJournalier { get; set; }

        // Compteur
        public decimal? CompteurHeures { get; set; }
        public decimal? CompteurKm { get; set; }

        // Maintenance
        public DateTime? DateDerniereRevision { get; set; }
        public DateTime? DateProchaineRevision { get; set; }

        // Assurance
        [MaxLength(100)]
        public string? NumeroAssurance { get; set; }
        public DateTime? DateExpirationAssurance { get; set; }

        // Visite technique
        public DateTime? DateVisiteTechnique { get; set; }
        public DateTime? DateExpirationVisiteTechnique { get; set; }

        [MaxLength(1000)]
        public string? Notes { get; set; }

        [MaxLength(500)]
        public string? PhotoUrl { get; set; }

        // Si loué : fournisseur
        public Guid? FournisseurLocationId { get; set; }
        public virtual Fournisseur? FournisseurLocation { get; set; }

        // Navigation
        public virtual ICollection<AffectationEquipement> Affectations { get; set; } = new List<AffectationEquipement>();
        public virtual ICollection<MaintenanceEquipement> Maintenances { get; set; } = new List<MaintenanceEquipement>();
    }
}
