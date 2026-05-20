using System.ComponentModel.DataAnnotations;
using TerangaBuild.Server.Models.Entities.Base;
using TerangaBuild.Server.Models.Enums;

namespace TerangaBuild.Server.Models.Entities.Rh
{
    public class DemandeConge : TenantEntity
    {
        [MaxLength(20)]
        public string Code { get; set; } = null!; // CNG-2026-001

        public Guid EmployeId { get; set; }
        public virtual Employe Employe { get; set; } = null!;

        [MaxLength(50)]
        public string TypeConge { get; set; } = null!; // Annuel, Maladie, Maternité, etc.

        public DateTime DateDebut { get; set; }
        public DateTime DateFin { get; set; }

        public int NombreJours { get; set; }

        [MaxLength(500)]
        public string? Motif { get; set; }

        public StatutConge Statut { get; set; } = StatutConge.Demande;

        public Guid? ApprouveParId { get; set; }
        public DateTime? DateDecision { get; set; }

        [MaxLength(500)]
        public string? MotifRefus { get; set; }

        [MaxLength(500)]
        public string? PieceJointeUrl { get; set; } // Certificat médical, etc.
    }
}
