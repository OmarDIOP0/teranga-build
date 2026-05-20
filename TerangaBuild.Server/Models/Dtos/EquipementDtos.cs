using TerangaBuild.Server.Models.Enums;

namespace TerangaBuild.Server.Models.Dtos
{
    public class EquipementDto
    {
        public Guid Id { get; set; }
        public string Code { get; set; } = string.Empty;
        public string Designation { get; set; } = string.Empty;
        public TypeEquipement Type { get; set; }
        public StatutEquipement Statut { get; set; }
        public ProprietaireEquipement Proprietaire { get; set; }
        public string? Marque { get; set; }
        public string? Modele { get; set; }
        public string? NumeroSerie { get; set; }
        public string? Immatriculation { get; set; }
        public int? AnneeAcquisition { get; set; }
        public decimal? ValeurAcquisition { get; set; }
        public decimal? CoutLocationJournalier { get; set; }
        public decimal? CompteurHeures { get; set; }
        public decimal? CompteurKm { get; set; }
        public DateTime? DateDerniereRevision { get; set; }
        public DateTime? DateProchaineRevision { get; set; }
        public string? NumeroAssurance { get; set; }
        public DateTime? DateExpirationAssurance { get; set; }
        public DateTime? DateVisiteTechnique { get; set; }
        public DateTime? DateExpirationVisiteTechnique { get; set; }
        public string? Notes { get; set; }
        public string? PhotoUrl { get; set; }
        public Guid? FournisseurLocationId { get; set; }
        public string? FournisseurNom { get; set; }
        public DateTime CreeLe { get; set; }
    }

    public class EquipementListDto
    {
        public Guid Id { get; set; }
        public string Code { get; set; } = string.Empty;
        public string Designation { get; set; } = string.Empty;
        public TypeEquipement Type { get; set; }
        public StatutEquipement Statut { get; set; }
        public ProprietaireEquipement Proprietaire { get; set; }
        public string? Marque { get; set; }
        public string? Immatriculation { get; set; }
        public DateTime? DateProchaineRevision { get; set; }
        public bool MaintenanceUrgente { get; set; }
    }

    public class CreateEquipementDto
    {
        public string Designation { get; set; } = string.Empty;
        public TypeEquipement Type { get; set; }
        public ProprietaireEquipement Proprietaire { get; set; } = ProprietaireEquipement.Propre;
        public string? Marque { get; set; }
        public string? Modele { get; set; }
        public string? NumeroSerie { get; set; }
        public string? Immatriculation { get; set; }
        public int? AnneeAcquisition { get; set; }
        public decimal? ValeurAcquisition { get; set; }
        public decimal? CoutLocationJournalier { get; set; }
        public DateTime? DateDerniereRevision { get; set; }
        public DateTime? DateProchaineRevision { get; set; }
        public string? NumeroAssurance { get; set; }
        public DateTime? DateExpirationAssurance { get; set; }
        public DateTime? DateVisiteTechnique { get; set; }
        public DateTime? DateExpirationVisiteTechnique { get; set; }
        public string? Notes { get; set; }
        public Guid? FournisseurLocationId { get; set; }
    }

    public class UpdateEquipementDto
    {
        public string? Designation { get; set; }
        public TypeEquipement? Type { get; set; }
        public StatutEquipement? Statut { get; set; }
        public string? Marque { get; set; }
        public string? Modele { get; set; }
        public string? Immatriculation { get; set; }
        public decimal? CoutLocationJournalier { get; set; }
        public decimal? CompteurHeures { get; set; }
        public decimal? CompteurKm { get; set; }
        public DateTime? DateDerniereRevision { get; set; }
        public DateTime? DateProchaineRevision { get; set; }
        public string? NumeroAssurance { get; set; }
        public DateTime? DateExpirationAssurance { get; set; }
        public DateTime? DateVisiteTechnique { get; set; }
        public DateTime? DateExpirationVisiteTechnique { get; set; }
        public string? Notes { get; set; }
    }

    public class EquipementFilterDto
    {
        public string? Search { get; set; }
        public TypeEquipement? Type { get; set; }
        public StatutEquipement? Statut { get; set; }
        public ProprietaireEquipement? Proprietaire { get; set; }
        public bool? MaintenanceUrgenteSeulement { get; set; }
        public int Page { get; set; } = 1;
        public int PageSize { get; set; } = 20;
    }

    // Affectation Equipement
    public class AffectationEquipementDto
    {
        public Guid Id { get; set; }
        public Guid EquipementId { get; set; }
        public string EquipementDesignation { get; set; } = string.Empty;
        public Guid ChantierId { get; set; }
        public string ChantierNom { get; set; } = string.Empty;
        public DateTime DateDebut { get; set; }
        public DateTime? DateFin { get; set; }
        public string? Notes { get; set; }
    }

    public class CreateAffectationEquipementDto
    {
        public Guid EquipementId { get; set; }
        public Guid ChantierId { get; set; }
        public DateTime DateDebut { get; set; }
        public DateTime? DateFin { get; set; }
        public string? Notes { get; set; }
    }

    // Maintenance
    public class MaintenanceEquipementDto
    {
        public Guid Id { get; set; }
        public Guid EquipementId { get; set; }
        public string EquipementDesignation { get; set; } = string.Empty;
        public string TypeMaintenance { get; set; } = string.Empty;
        public DateTime DateMaintenance { get; set; }
        public decimal? Cout { get; set; }
        public string? Description { get; set; }
        public string? Prestataire { get; set; }
        public DateTime? DateProchaineRevision { get; set; }
    }

    public class CreateMaintenanceEquipementDto
    {
        public Guid EquipementId { get; set; }
        public string TypeMaintenance { get; set; } = string.Empty;
        public DateTime DateMaintenance { get; set; }
        public decimal? Cout { get; set; }
        public string? Description { get; set; }
        public string? Prestataire { get; set; }
        public DateTime? DateProchaineRevision { get; set; }
    }
}
