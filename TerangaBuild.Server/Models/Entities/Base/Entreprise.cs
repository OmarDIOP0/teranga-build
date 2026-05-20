using System.ComponentModel.DataAnnotations;
using TerangaBuild.Server.Models.Entities.Achat;
using TerangaBuild.Server.Models.Entities.Chantiers;
using TerangaBuild.Server.Models.Entities.Commercial;
using TerangaBuild.Server.Models.Entities.Rh;
using TerangaBuild.Server.Models.Enums;

namespace TerangaBuild.Server.Models.Entities.Base
{
    public class Entreprise : BaseEntity
    {
        [MaxLength(100)]
        public string Nom { get; set; } = null!;
        [MaxLength(200)]
        public string RaisonSociale { get; set; } = null!;

        [MaxLength(100)]
        public string? FormeJuridique { get; set; }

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

        [MaxLength(200)]
        public string? SiteWeb { get; set; }

        [MaxLength(500)]
        public string? LogoUrl { get; set; }

        [MaxLength(3)]
        public string Devise { get; set; } = "XOF"; 

        public decimal TauxTVA { get; set; } = 18m; // TVA Sénégal 18%

        public StatutGeneral Statut { get; set; } = StatutGeneral.Actif;

        // Navigation
        public virtual ICollection<Utilisateur> Utilisateurs { get; set; } = new List<Utilisateur>();
        public virtual ICollection<Chantier> Chantiers { get; set; } = new List<Chantier>();
        public virtual ICollection<Client> Clients { get; set; } = new List<Client>();
        public virtual ICollection<Fournisseur> Fournisseurs { get; set; } = new List<Fournisseur>();
        public virtual ICollection<Employe> Employes { get; set; } = new List<Employe>();
        public virtual ICollection<CompteBancaire> ComptesBancaires { get; set; } = new List<CompteBancaire>();
    }
}
