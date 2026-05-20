using TerangaBuild.Server.Models.Entities.Chantiers;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using TerangaBuild.Server.Models.Entities.Base;
using TerangaBuild.Server.Models.Enums;

namespace TerangaBuild.Server.Models.Entities.Achat
{
    public class BonCommande : TenantEntity
    {
        [MaxLength(20)]
        public string Numero { get; set; } = null!; // BC-2026-001

        public Guid FournisseurId { get; set; }
        public virtual Fournisseur Fournisseur { get; set; } = null!;

        public StatutCommande Statut { get; set; } = StatutCommande.Brouillon;

        public DateTime DateCommande { get; set; } = DateTime.UtcNow;
        public DateTime? DateLivraisonPrevue { get; set; }
        public DateTime? DateLivraisonReelle { get; set; }

        [Column(TypeName = "decimal(18,2)")]
        public decimal MontantHT { get; set; }

        [Column(TypeName = "decimal(18,2)")]
        public decimal MontantTVA { get; set; }

        [Column(TypeName = "decimal(18,2)")]
        public decimal MontantTTC { get; set; }

        // Chantier destinataire
        public Guid? ChantierId { get; set; }
        public virtual Chantier? Chantier { get; set; }

        [MaxLength(200)]
        public string? LieuLivraison { get; set; }

        [MaxLength(1000)]
        public string? Notes { get; set; }

        public Guid? ValideParId { get; set; }
        public DateTime? DateValidation { get; set; }

        // Navigation
        public virtual ICollection<LigneBonCommande> Lignes { get; set; } = new List<LigneBonCommande>();
        public virtual ICollection<BonReception> BonsReception { get; set; } = new List<BonReception>();
    }
}

