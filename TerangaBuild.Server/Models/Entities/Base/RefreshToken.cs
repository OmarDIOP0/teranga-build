using System.ComponentModel.DataAnnotations;

namespace TerangaBuild.Server.Models.Entities.Base
{
    public class RefreshToken
    {
        [Key]
        public Guid Id { get; set; } = Guid.NewGuid();

        public string Token { get; set; } = null!;
        public DateTime ExpirationDate { get; set; }
        public DateTime CreeLe { get; set; } = DateTime.UtcNow;
        public DateTime? RevoqueLe { get; set; }

        [MaxLength(50)]
        public string? AdresseIP { get; set; }

        [MaxLength(500)]
        public string? UserAgent { get; set; }

        public bool EstActif => RevoqueLe == null && DateTime.UtcNow < ExpirationDate;

        public Guid UtilisateurId { get; set; }
        public virtual Utilisateur Utilisateur { get; set; } = null!;
    }
}
