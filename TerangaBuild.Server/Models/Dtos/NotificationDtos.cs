using TerangaBuild.Server.Models.Enums;

namespace TerangaBuild.Server.Models.Dtos
{
    public class NotificationDto
    {
        public Guid Id { get; set; }
        public string Titre { get; set; } = string.Empty;
        public string Message { get; set; } = string.Empty;
        public TypeNotification Type { get; set; }
        public bool EstLue { get; set; }
        public string? Url { get; set; }
        public DateTime CreeLe { get; set; }
    }

    public class CreateNotificationDto
    {
        public Guid UtilisateurId { get; set; }
        public string Titre { get; set; } = string.Empty;
        public string Message { get; set; } = string.Empty;
        public TypeNotification Type { get; set; } = TypeNotification.Info;
        public CanalNotification Canal { get; set; } = CanalNotification.Application;
        public string? Url { get; set; }
    }
}
