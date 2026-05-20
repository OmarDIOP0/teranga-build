using TerangaBuild.Server.Models.Enums;

namespace TerangaBuild.Server.Models.Dtos
{
    public class FournisseurDto
    {
        public Guid Id { get; set; }
        public string Code { get; set; } = string.Empty;
        public string RaisonSociale { get; set; } = string.Empty;
        public string? Specialite { get; set; }
        public string? NINEA { get; set; }
        public string? RC { get; set; }
        public string? Adresse { get; set; }
        public string? Ville { get; set; }
        public string? Pays { get; set; }
        public string? Telephone { get; set; }
        public string? Email { get; set; }
        public string? ContactNom { get; set; }
        public string? ContactTelephone { get; set; }
        public int DelaiLivraisonJours { get; set; }
        public int DelaiPaiementJours { get; set; }
        public decimal? NoteQualite { get; set; }
        public decimal? NoteDelai { get; set; }
        public decimal? NotePrix { get; set; }
        public string? Notes { get; set; }
        public StatutGeneral Statut { get; set; }
        public DateTime CreeLe { get; set; }
    }

    public class FournisseurListDto
    {
        public Guid Id { get; set; }
        public string Code { get; set; } = string.Empty;
        public string RaisonSociale { get; set; } = string.Empty;
        public string? Specialite { get; set; }
        public string? Telephone { get; set; }
        public string? Email { get; set; }
        public string? Ville { get; set; }
        public StatutGeneral Statut { get; set; }
        public decimal? NoteGlobale { get; set; }
    }

    public class CreateFournisseurDto
    {
        public string RaisonSociale { get; set; } = string.Empty;
        public string? Specialite { get; set; }
        public string? NINEA { get; set; }
        public string? RC { get; set; }
        public string? Adresse { get; set; }
        public string? Ville { get; set; }
        public string? Pays { get; set; }
        public string? Telephone { get; set; }
        public string? TelephoneMobile { get; set; }
        public string? Email { get; set; }
        public string? ContactNom { get; set; }
        public string? ContactTelephone { get; set; }
        public int DelaiLivraisonJours { get; set; } = 7;
        public int DelaiPaiementJours { get; set; } = 30;
        public string? Notes { get; set; }
    }

    public class UpdateFournisseurDto
    {
        public string? RaisonSociale { get; set; }
        public string? Specialite { get; set; }
        public string? NINEA { get; set; }
        public string? RC { get; set; }
        public string? Adresse { get; set; }
        public string? Ville { get; set; }
        public string? Pays { get; set; }
        public string? Telephone { get; set; }
        public string? Email { get; set; }
        public string? ContactNom { get; set; }
        public string? ContactTelephone { get; set; }
        public int? DelaiLivraisonJours { get; set; }
        public int? DelaiPaiementJours { get; set; }
        public decimal? NoteQualite { get; set; }
        public decimal? NoteDelai { get; set; }
        public decimal? NotePrix { get; set; }
        public string? Notes { get; set; }
        public StatutGeneral? Statut { get; set; }
    }

    public class FournisseurFilterDto
    {
        public string? Search { get; set; }
        public string? Specialite { get; set; }
        public StatutGeneral? Statut { get; set; }
        public int Page { get; set; } = 1;
        public int PageSize { get; set; } = 20;
        public string? SortBy { get; set; }
        public bool SortDesc { get; set; } = false;
    }
}
