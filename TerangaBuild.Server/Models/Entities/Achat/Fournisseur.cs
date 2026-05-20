using System.ComponentModel.DataAnnotations;
using TerangaBuild.Server.Models.Entities.Base;
using TerangaBuild.Server.Models.Entities.Stock;
using TerangaBuild.Server.Models.Enums;

namespace TerangaBuild.Server.Models.Entities.Achat
{
    public class Fournisseur : TenantEntity
    {
        [MaxLength(10)]
        public string Code { get; set; } = null!; // FRN-001

        [MaxLength(200)]
        public string RaisonSociale { get; set; } = null!;

        [MaxLength(100)]
        public string? Specialite { get; set; } // Ciment, Acier, Location engins, etc.

        [MaxLength(50)]
        public string? NINEA { get; set; }

        [MaxLength(50)]
        public string? RC { get; set; }

        [MaxLength(500)]
        public string? Adresse { get; set; }

        [MaxLength(100)]
        public string? Ville { get; set; }

        [MaxLength(100)]
        public string? Pays { get; set; } = "Sénégal";

        [MaxLength(30)]
        public string? Telephone { get; set; }

        [MaxLength(30)]
        public string? TelephoneMobile { get; set; }

        [MaxLength(150)]
        public string? Email { get; set; }

        // Contact
        [MaxLength(100)]
        public string? ContactNom { get; set; }

        [MaxLength(30)]
        public string? ContactTelephone { get; set; }

        // Conditions
        public int DelaiLivraisonJours { get; set; } = 7;
        public int DelaiPaiementJours { get; set; } = 30;

        // Évaluation
        public decimal? NoteQualite { get; set; }     // 0-5
        public decimal? NoteDelai { get; set; }        // 0-5
        public decimal? NotePrix { get; set; }         // 0-5

        [MaxLength(1000)]
        public string? Notes { get; set; }

        public StatutGeneral Statut { get; set; } = StatutGeneral.Actif;

        // Navigation
        public virtual ICollection<Materiaux> Materiaux { get; set; } = new List<Materiaux>();
        public virtual ICollection<BonCommande> BonsCommande { get; set; } = new List<BonCommande>();
    }
}
