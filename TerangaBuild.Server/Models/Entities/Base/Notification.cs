using System.ComponentModel.DataAnnotations;
using TerangaBuild.Server.Models.Enums;

namespace TerangaBuild.Server.Models.Entities.Base
{
    public class Notification : BaseEntity
    {
        [MaxLength(200)]
        public string Titre { get; set; } = null!;

        [MaxLength(1000)]
        public string Message { get; set; } = null!;

        public TypeNotification Type { get; set; } = TypeNotification.Info;
        public CanalNotification Canal { get; set; } = CanalNotification.Application;

        public bool EstLue { get; set; } = false;
        public DateTime? LueLe { get; set; }

        [MaxLength(200)]
        public string? LienAction { get; set; } // URL vers l'entité concernée

        public Guid UtilisateurId { get; set; }
        public virtual Utilisateur Utilisateur { get; set; } = null!;

        public Guid? EntrepriseId { get; set; }
    }
}
