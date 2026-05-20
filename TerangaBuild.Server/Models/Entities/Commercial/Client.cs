using TerangaBuild.Server.Models.Entities.Chantiers;
using System.ComponentModel.DataAnnotations;
using System.Text.RegularExpressions;
using TerangaBuild.Server.Models.Entities.Base;
using TerangaBuild.Server.Models.Enums;

namespace TerangaBuild.Server.Models.Entities.Commercial
{
    public class Client : TenantEntity
    {
        [MaxLength(10)]
        public string Code { get; set; } = null!; // CLI-001

        [MaxLength(200)]
        public string RaisonSociale { get; set; } = null!;

        [MaxLength(100)]
        public string? TypeClient { get; set; } // Particulier, Entreprise, État, ONG

        [MaxLength(50)]
        public string? NINEA { get; set; }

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

        [MaxLength(200)]
        public string? SiteWeb { get; set; }

        // Contact principal
        [MaxLength(100)]
        public string? ContactNom { get; set; }

        [MaxLength(100)]
        public string? ContactPrenom { get; set; }

        [MaxLength(100)]
        public string? ContactFonction { get; set; }

        [MaxLength(30)]
        public string? ContactTelephone { get; set; }

        [MaxLength(150)]
        public string? ContactEmail { get; set; }

        // Conditions commerciales
        public int DelaiPaiementJours { get; set; } = 30;
        public decimal PlafondCredit { get; set; } = 0;

        [MaxLength(1000)]
        public string? Notes { get; set; }

        public StatutGeneral Statut { get; set; } = StatutGeneral.Actif;

        // Navigation
        public virtual ICollection<Chantier> Chantiers { get; set; } = new List<Chantier>();
        public virtual ICollection<Devis> Devis { get; set; } = new List<Devis>();
        public virtual ICollection<Facture> Factures { get; set; } = new List<Facture>();
    }
}

