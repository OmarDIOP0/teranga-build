using System.ComponentModel.DataAnnotations;
using TerangaBuild.Server.Models.Entities.Rh;
using TerangaBuild.Server.Models.Enums;

namespace TerangaBuild.Server.Models.Entities.Base
{
    public class Utilisateur : BaseEntity
    {
        [MaxLength(100)]
        public string Nom { get; set; } = null!;

        [MaxLength(100)]
        public string Prenom { get; set; } = null!;

        [MaxLength(150)]
        public string Email { get; set; } = null!;

        [MaxLength(30)]
        public string? Telephone { get; set; }

        public string MotDePasseHash { get; set; } = null!;
        public bool EstActif { get; set; } = true;

        public RoleUtilisateur Role { get; set; } = RoleUtilisateur.Ouvrier;

        public StatutGeneral Statut { get; set; } = StatutGeneral.Actif;

        [MaxLength(500)]
        public string? PhotoUrl { get; set; }

        public DateTime? DerniereConnexion { get; set; }
        public int TentativesConnexion { get; set; } = 0;
        public DateTime? VerrouillageJusquA { get; set; }
        public bool DoitChangerMotDePasse { get; set; } = false;

        // Multi-tenant
        public Guid EntrepriseId { get; set; }
        public virtual Entreprise Entreprise { get; set; } = null!;

        // Lien optionnel vers employé
        public Guid? EmployeId { get; set; }
        public virtual Employe? Employe { get; set; }

        // Navigation
        public virtual ICollection<RefreshToken> RefreshTokens { get; set; } = new List<RefreshToken>();
        public virtual ICollection<PermissionUtilisateur> Permissions { get; set; } = new List<PermissionUtilisateur>();
        public virtual ICollection<Notification> Notifications { get; set; } = new List<Notification>();
    }
}
