using System.ComponentModel.DataAnnotations;
using TerangaBuild.Server.Models.Entities.Base;
using TerangaBuild.Server.Models.Enums;

namespace TerangaBuild.Server.Models.Entities.Chantiers
{
    public class DocumentChantier : TenantEntity
    {
        [MaxLength(200)]
        public string Nom { get; set; } = null!;

        [MaxLength(500)]
        public string? Description { get; set; }

        public TypeDocument Type { get; set; }

        [MaxLength(1000)]
        public string CheminFichier { get; set; } = null!;

        [MaxLength(20)]
        public string? Extension { get; set; }

        public long TailleFichier { get; set; } // bytes

        [MaxLength(100)]
        public string? TypeMIME { get; set; }

        public int Version { get; set; } = 1;

        public Guid ChantierId { get; set; }
        public virtual Chantier Chantier { get; set; } = null!;

        public Guid? UploadParId { get; set; }
        public virtual Utilisateur? UploadPar { get; set; }
    }
}
