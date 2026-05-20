using TerangaBuild.Server.Models.Enums;

namespace TerangaBuild.Server.Models.Dtos
{
    public class ClientDto
    {
        public Guid Id { get; set; }
        public string Code { get; set; } = string.Empty;
        public string RaisonSociale { get; set; } = string.Empty;
        public string? TypeClient { get; set; }
        public string? NINEA { get; set; }
        public string? Adresse { get; set; }
        public string? Ville { get; set; }
        public string? Pays { get; set; }
        public string? Telephone { get; set; }
        public string? TelephoneMobile { get; set; }
        public string? Email { get; set; }
        public string? ContactNom { get; set; }
        public string? ContactPrenom { get; set; }
        public string? ContactFonction { get; set; }
        public string? ContactTelephone { get; set; }
        public string? ContactEmail { get; set; }
        public int DelaiPaiementJours { get; set; }
        public decimal PlafondCredit { get; set; }
        public string? Notes { get; set; }
        public StatutGeneral Statut { get; set; }
        public int NombreChantiers { get; set; }
        public DateTime CreeLe { get; set; }
    }

    public class ClientListDto
    {
        public Guid Id { get; set; }
        public string Code { get; set; } = string.Empty;
        public string RaisonSociale { get; set; } = string.Empty;
        public string? TypeClient { get; set; }
        public string? Telephone { get; set; }
        public string? Email { get; set; }
        public string? Ville { get; set; }
        public StatutGeneral Statut { get; set; }
        public int NombreChantiers { get; set; }
    }

    public class CreateClientDto
    {
        public string RaisonSociale { get; set; } = string.Empty;
        public string? TypeClient { get; set; }
        public string? NINEA { get; set; }
        public string? Adresse { get; set; }
        public string? Ville { get; set; }
        public string? Pays { get; set; }
        public string? Telephone { get; set; }
        public string? TelephoneMobile { get; set; }
        public string? Email { get; set; }
        public string? ContactNom { get; set; }
        public string? ContactPrenom { get; set; }
        public string? ContactFonction { get; set; }
        public string? ContactTelephone { get; set; }
        public string? ContactEmail { get; set; }
        public int DelaiPaiementJours { get; set; } = 30;
        public decimal PlafondCredit { get; set; } = 0;
        public string? Notes { get; set; }
    }

    public class UpdateClientDto
    {
        public string? RaisonSociale { get; set; }
        public string? TypeClient { get; set; }
        public string? NINEA { get; set; }
        public string? Adresse { get; set; }
        public string? Ville { get; set; }
        public string? Pays { get; set; }
        public string? Telephone { get; set; }
        public string? TelephoneMobile { get; set; }
        public string? Email { get; set; }
        public string? ContactNom { get; set; }
        public string? ContactPrenom { get; set; }
        public string? ContactFonction { get; set; }
        public string? ContactTelephone { get; set; }
        public string? ContactEmail { get; set; }
        public int? DelaiPaiementJours { get; set; }
        public decimal? PlafondCredit { get; set; }
        public string? Notes { get; set; }
        public StatutGeneral? Statut { get; set; }
    }

    public class ClientFilterDto
    {
        public string? Search { get; set; }
        public string? TypeClient { get; set; }
        public StatutGeneral? Statut { get; set; }
        public string? Ville { get; set; }
        public int Page { get; set; } = 1;
        public int PageSize { get; set; } = 20;
        public string? SortBy { get; set; }
        public bool SortDesc { get; set; } = false;
    }
}
