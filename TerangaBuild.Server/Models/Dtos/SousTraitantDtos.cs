using TerangaBuild.Server.Models.Enums;

namespace TerangaBuild.Server.Models.Dtos
{
    public class SousTraitantDto
    {
        public Guid Id { get; set; }
        public string RaisonSociale { get; set; } = string.Empty;
        public string? Specialite { get; set; }
        public TypeSousTraitance TypeSousTraitance { get; set; }
        public string? NINEA { get; set; }
        public string? RC { get; set; }
        public string? Adresse { get; set; }
        public string? Ville { get; set; }
        public string? Telephone { get; set; }
        public string? Email { get; set; }
        public string? ContactNom { get; set; }
        public string? ContactTelephone { get; set; }
        public decimal? NoteQualite { get; set; }
        public string? Notes { get; set; }
        public StatutGeneral Statut { get; set; }
        public DateTime CreeLe { get; set; }
    }

    public class SousTraitantListDto
    {
        public Guid Id { get; set; }
        public string RaisonSociale { get; set; } = string.Empty;
        public TypeSousTraitance TypeSousTraitance { get; set; }
        public string? Telephone { get; set; }
        public string? Email { get; set; }
        public string? Ville { get; set; }
        public StatutGeneral Statut { get; set; }
        public int NombreContrats { get; set; }
    }

    public class CreateSousTraitantDto
    {
        public string RaisonSociale { get; set; } = string.Empty;
        public string? Specialite { get; set; }
        public TypeSousTraitance TypeSousTraitance { get; set; }
        public string? NINEA { get; set; }
        public string? RC { get; set; }
        public string? Adresse { get; set; }
        public string? Ville { get; set; }
        public string? Telephone { get; set; }
        public string? TelephoneMobile { get; set; }
        public string? Email { get; set; }
        public string? ContactNom { get; set; }
        public string? ContactTelephone { get; set; }
        public string? Notes { get; set; }
    }

    public class UpdateSousTraitantDto
    {
        public string? RaisonSociale { get; set; }
        public string? Specialite { get; set; }
        public string? Telephone { get; set; }
        public string? Email { get; set; }
        public string? ContactNom { get; set; }
        public string? ContactTelephone { get; set; }
        public decimal? NoteQualite { get; set; }
        public string? Notes { get; set; }
        public StatutGeneral? Statut { get; set; }
    }

    // Contrat sous-traitant
    public class ContratSousTraitantDto
    {
        public Guid Id { get; set; }
        public string Numero { get; set; } = string.Empty;
        public string Objet { get; set; } = string.Empty;
        public StatutContratSousTraitance Statut { get; set; }
        public TypeSousTraitance TypeTravaux { get; set; }
        public DateTime DateDebut { get; set; }
        public DateTime? DateFin { get; set; }
        public decimal MontantContrat { get; set; }
        public decimal MontantPaye { get; set; }
        public decimal ResteAPayer { get; set; }
        public string? Notes { get; set; }
        public Guid SousTraitantId { get; set; }
        public string SousTraitantNom { get; set; } = string.Empty;
        public Guid ChantierId { get; set; }
        public string ChantierNom { get; set; } = string.Empty;
        public DateTime CreeLe { get; set; }
    }

    public class CreateContratSousTraitantDto
    {
        public string Objet { get; set; } = string.Empty;
        public TypeSousTraitance TypeTravaux { get; set; }
        public DateTime DateDebut { get; set; }
        public DateTime? DateFin { get; set; }
        public decimal MontantContrat { get; set; }
        public string? Notes { get; set; }
        public Guid SousTraitantId { get; set; }
        public Guid ChantierId { get; set; }
    }
}
