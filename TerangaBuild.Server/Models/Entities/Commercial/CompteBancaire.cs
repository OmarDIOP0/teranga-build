using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using TerangaBuild.Server.Models.Entities.Base;
using TerangaBuild.Server.Models.Enums;

namespace TerangaBuild.Server.Models.Entities.Commercial
{
    public class CompteBancaire : TenantEntity
    {
        [MaxLength(200)]
        public string NomBanque { get; set; } = null!;

        [MaxLength(100)]
        public string NomCompte { get; set; } = null!;

        [MaxLength(50)]
        public string NumeroCompte { get; set; } = null!;

        [MaxLength(50)]
        public string? IBAN { get; set; }

        [MaxLength(20)]
        public string? CodeSwift { get; set; }

        [MaxLength(100)]
        public string? Agence { get; set; }

        [Column(TypeName = "decimal(18,2)")]
        public decimal SoldeActuel { get; set; } = 0;

        [MaxLength(3)]
        public string Devise { get; set; } = "XOF";

        public bool EstPrincipal { get; set; } = false;

        public StatutGeneral Statut { get; set; } = StatutGeneral.Actif;

        // Navigation
        public virtual ICollection<TransactionFinanciere> Transactions { get; set; } = new List<TransactionFinanciere>();
    }
}
