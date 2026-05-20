using System.ComponentModel.DataAnnotations;
using TerangaBuild.Server.Models.Enums;

namespace TerangaBuild.Server.Models.Entities.Base
{
    public class AuditLog
    {
        [Key]
        public Guid Id { get; set; } = Guid.NewGuid();

        public Guid? UtilisateurId { get; set; }

        [MaxLength(100)]
        public string? NomUtilisateur { get; set; }

        public TypeAction Action { get; set; }

        [MaxLength(100)]
        public string? NomEntite { get; set; }

        public Guid? EntiteId { get; set; }

        public string? AnciennesValeurs { get; set; } // JSON

        public string? NouvellesValeurs { get; set; } // JSON

        [MaxLength(50)]
        public string? AdresseIP { get; set; }

        [MaxLength(500)]
        public string? UserAgent { get; set; }

        public DateTime DateAction { get; set; } = DateTime.UtcNow;

        public Guid? EntrepriseId { get; set; }
    }
}
