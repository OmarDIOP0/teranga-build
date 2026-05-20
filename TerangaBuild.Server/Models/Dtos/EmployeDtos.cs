using TerangaBuild.Server.Models.Enums;

namespace TerangaBuild.Server.Models.Dtos
{
    public class EmployeDto
    {
        public Guid Id { get; set; }
        public string Matricule { get; set; } = string.Empty;
        public string Nom { get; set; } = string.Empty;
        public string Prenom { get; set; } = string.Empty;
        public string NomComplet => $"{Prenom} {Nom}";
        public DateTime? DateNaissance { get; set; }
        public string? Sexe { get; set; }
        public string? Nationalite { get; set; }
        public string? NumeroCNI { get; set; }
        public string? Adresse { get; set; }
        public string? Ville { get; set; }
        public string Telephone { get; set; } = string.Empty;
        public string? Email { get; set; }
        public string Poste { get; set; } = string.Empty;
        public CategorieEmploye Categorie { get; set; }
        public string? Qualification { get; set; }
        public TypeContrat TypeContrat { get; set; }
        public DateTime DateEmbauche { get; set; }
        public DateTime? DateFinContrat { get; set; }
        public decimal SalaireBase { get; set; }
        public string? NumeroIPRES { get; set; }
        public string? NumeroCSS { get; set; }
        public string? Banque { get; set; }
        public string? NumeroCompte { get; set; }
        public string? SituationMatrimoniale { get; set; }
        public int NombreEnfants { get; set; }
        public int NombrePartsIR { get; set; }
        public string? PhotoUrl { get; set; }
        public StatutGeneral Statut { get; set; }
        public DateTime CreeLe { get; set; }
    }

    public class EmployeListDto
    {
        public Guid Id { get; set; }
        public string Matricule { get; set; } = string.Empty;
        public string Nom { get; set; } = string.Empty;
        public string Prenom { get; set; } = string.Empty;
        public string Poste { get; set; } = string.Empty;
        public CategorieEmploye Categorie { get; set; }
        public TypeContrat TypeContrat { get; set; }
        public string Telephone { get; set; } = string.Empty;
        public decimal SalaireBase { get; set; }
        public StatutGeneral Statut { get; set; }
    }

    public class CreateEmployeDto
    {
        public string Nom { get; set; } = string.Empty;
        public string Prenom { get; set; } = string.Empty;
        public DateTime? DateNaissance { get; set; }
        public string? LieuNaissance { get; set; }
        public string? Sexe { get; set; }
        public string? Nationalite { get; set; }
        public string? NumeroCNI { get; set; }
        public string? NumeroPasseport { get; set; }
        public string? Adresse { get; set; }
        public string? Ville { get; set; }
        public string Telephone { get; set; } = string.Empty;
        public string? TelephoneUrgence { get; set; }
        public string? PersonneUrgence { get; set; }
        public string? Email { get; set; }
        public string Poste { get; set; } = string.Empty;
        public CategorieEmploye Categorie { get; set; }
        public string? Qualification { get; set; }
        public TypeContrat TypeContrat { get; set; } = TypeContrat.CDI;
        public DateTime DateEmbauche { get; set; }
        public DateTime? DateFinContrat { get; set; }
        public decimal SalaireBase { get; set; }
        public string? NumeroIPRES { get; set; }
        public string? NumeroCSS { get; set; }
        public string? Banque { get; set; }
        public string? NumeroCompte { get; set; }
        public string? IBAN { get; set; }
        public string? SituationMatrimoniale { get; set; }
        public int NombreEnfants { get; set; } = 0;
        public int NombrePartsIR { get; set; } = 1;
        public string? Notes { get; set; }
    }

    public class UpdateEmployeDto
    {
        public string? Nom { get; set; }
        public string? Prenom { get; set; }
        public string? Adresse { get; set; }
        public string? Ville { get; set; }
        public string? Telephone { get; set; }
        public string? TelephoneUrgence { get; set; }
        public string? PersonneUrgence { get; set; }
        public string? Email { get; set; }
        public string? Poste { get; set; }
        public CategorieEmploye? Categorie { get; set; }
        public string? Qualification { get; set; }
        public TypeContrat? TypeContrat { get; set; }
        public DateTime? DateFinContrat { get; set; }
        public decimal? SalaireBase { get; set; }
        public string? NumeroIPRES { get; set; }
        public string? NumeroCSS { get; set; }
        public string? Banque { get; set; }
        public string? NumeroCompte { get; set; }
        public string? SituationMatrimoniale { get; set; }
        public int? NombreEnfants { get; set; }
        public int? NombrePartsIR { get; set; }
        public string? Notes { get; set; }
        public StatutGeneral? Statut { get; set; }
    }

    public class EmployeFilterDto
    {
        public string? Search { get; set; }
        public CategorieEmploye? Categorie { get; set; }
        public TypeContrat? TypeContrat { get; set; }
        public StatutGeneral? Statut { get; set; }
        public int Page { get; set; } = 1;
        public int PageSize { get; set; } = 20;
        public string? SortBy { get; set; }
        public bool SortDesc { get; set; } = false;
    }

    // Pointage
    public class PointageDto
    {
        public Guid Id { get; set; }
        public Guid EmployeId { get; set; }
        public string EmployeNom { get; set; } = string.Empty;
        public DateTime Date { get; set; }
        public StatutPresence Statut { get; set; }
        public decimal? HeuresTravaillees { get; set; }
        public decimal? HeuresSupplementaires { get; set; }
        public Guid? ChantierId { get; set; }
        public string? ChantierNom { get; set; }
        public string? Notes { get; set; }
    }

    public class CreatePointageDto
    {
        public Guid EmployeId { get; set; }
        public DateTime Date { get; set; }
        public StatutPresence Statut { get; set; }
        public decimal? HeuresTravaillees { get; set; }
        public decimal? HeuresSupplementaires { get; set; }
        public Guid? ChantierId { get; set; }
        public string? Notes { get; set; }
    }

    public class CreatePointageBulkDto
    {
        public DateTime Date { get; set; }
        public Guid? ChantierId { get; set; }
        public List<CreatePointageDto> Pointages { get; set; } = new();
    }

    // Congé
    public class CongeDto
    {
        public Guid Id { get; set; }
        public Guid EmployeId { get; set; }
        public string EmployeNom { get; set; } = string.Empty;
        public DateTime DateDebut { get; set; }
        public DateTime DateFin { get; set; }
        public int NombreJours { get; set; }
        public string TypeConge { get; set; } = string.Empty;
        public string? Motif { get; set; }
        public StatutConge Statut { get; set; }
        public string? CommentaireValidation { get; set; }
        public DateTime CreeLe { get; set; }
    }

    public class CreateCongeDto
    {
        public Guid EmployeId { get; set; }
        public DateTime DateDebut { get; set; }
        public DateTime DateFin { get; set; }
        public string TypeConge { get; set; } = "CongeAnnuel";
        public string? Motif { get; set; }
    }

    public class ValiderCongeDto
    {
        public bool Approuve { get; set; }
        public string? Commentaire { get; set; }
    }
}
