using System.ComponentModel.DataAnnotations;
using TerangaBuild.Server.Models.Entities.Base;

namespace TerangaBuild.Server.Models.Entities.Achat
{
    public class BonReception : TenantEntity
    {
        [MaxLength(20)]
        public string Numero { get; set; } = null!; // BR-2026-001

        public Guid BonCommandeId { get; set; }
        public virtual BonCommande BonCommande { get; set; } = null!;

        public DateTime DateReception { get; set; } = DateTime.UtcNow;

        [MaxLength(200)]
        public string? NomLivreur { get; set; }

        [MaxLength(100)]
        public string? NumeroLivraison { get; set; }

        [MaxLength(1000)]
        public string? Observations { get; set; }

        public bool ReceptionConforme { get; set; } = true;

        public Guid? RecuParId { get; set; }
        public virtual Utilisateur? RecuPar { get; set; }

        public virtual ICollection<LigneBonReception> Lignes { get; set; } = new List<LigneBonReception>();
    }
}
