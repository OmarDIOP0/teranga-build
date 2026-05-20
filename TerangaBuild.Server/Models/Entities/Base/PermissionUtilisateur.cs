using TerangaBuild.Server.Models.Enums;

namespace TerangaBuild.Server.Models.Entities.Base
{
    public class PermissionUtilisateur : BaseEntity
    {
        public Guid UtilisateurId { get; set; }
        public virtual Utilisateur Utilisateur { get; set; } = null!;

        public ModuleERP Module { get; set; }
        public TypePermission Permission { get; set; }
        public bool EstAutorise { get; set; } = true;
    }
}
