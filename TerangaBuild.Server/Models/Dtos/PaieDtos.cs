using TerangaBuild.Server.Models.Enums;

namespace TerangaBuild.Server.Models.Dtos
{
    public class BulletinPaieDto
    {
        public Guid Id { get; set; }
        public string Numero { get; set; } = string.Empty;
        public Guid EmployeId { get; set; }
        public string EmployeNom { get; set; } = string.Empty;
        public string EmployeMatricule { get; set; } = string.Empty;
        public string EmployePoste { get; set; } = string.Empty;
        public int Mois { get; set; }
        public int Annee { get; set; }
        public string PeriodePaie => $"{Mois:00}/{Annee}";
        public StatutPaie Statut { get; set; }
        public int JoursTravailles { get; set; }
        public decimal HeuresNormales { get; set; }
        public decimal HeuresSupplementaires { get; set; }
        public decimal SalaireBase { get; set; }
        public decimal TotalPrimes { get; set; }
        public decimal TotalIndemnites { get; set; }
        public decimal TotalHeuresSupp { get; set; }
        public decimal SalaireBrut { get; set; }
        public decimal CotisationIPRES_RG { get; set; }
        public decimal CotisationIPRES_RC { get; set; }
        public decimal IR { get; set; }
        public decimal TRIMF { get; set; }
        public decimal TotalRetenues { get; set; }
        public decimal CotisationPatronaleIPRES_RG { get; set; }
        public decimal CotisationPatronaleIPRES_RC { get; set; }
        public decimal CotisationCSS { get; set; }
        public decimal CF { get; set; }
        public decimal TotalCotisationsPatronales { get; set; }
        public decimal Avances { get; set; }
        public decimal Prets { get; set; }
        public decimal SalaireNet { get; set; }
        public decimal NetAPayer { get; set; }
        public ModePaiement ModePaiement { get; set; }
        public DateTime? DatePaiement { get; set; }
        public List<LigneBulletinPaieDto> Lignes { get; set; } = new();
    }

    public class LigneBulletinPaieDto
    {
        public Guid Id { get; set; }
        public TypeRubrique TypeRubrique { get; set; }
        public string Libelle { get; set; } = string.Empty;
        public decimal? Base { get; set; }
        public decimal? Taux { get; set; }
        public decimal Montant { get; set; }
        public bool EstRetenue { get; set; }
    }

    public class BulletinPaieListDto
    {
        public Guid Id { get; set; }
        public string Numero { get; set; } = string.Empty;
        public string EmployeNom { get; set; } = string.Empty;
        public string EmployeMatricule { get; set; } = string.Empty;
        public int Mois { get; set; }
        public int Annee { get; set; }
        public decimal SalaireBrut { get; set; }
        public decimal NetAPayer { get; set; }
        public StatutPaie Statut { get; set; }
    }

    public class CalculerBulletinDto
    {
        public Guid EmployeId { get; set; }
        public int Mois { get; set; }
        public int Annee { get; set; }
        public int JoursTravailles { get; set; } = 26;
        public decimal HeuresSupplementaires { get; set; } = 0;
        public decimal PrimeRendement { get; set; } = 0;
        public decimal PrimeChantier { get; set; } = 0;
        public decimal PrimeTransport { get; set; } = 0;
        public decimal PrimePanier { get; set; } = 0;
        public decimal Avances { get; set; } = 0;
        public decimal Prets { get; set; } = 0;
        public ModePaiement ModePaiement { get; set; } = ModePaiement.VirementBancaire;
    }

    public class ValiderPaieDto
    {
        public List<Guid> BulletinIds { get; set; } = new();
        public DateTime DatePaiement { get; set; } = DateTime.UtcNow;
    }

    public class PaieFilterDto
    {
        public int? Mois { get; set; }
        public int? Annee { get; set; }
        public Guid? EmployeId { get; set; }
        public StatutPaie? Statut { get; set; }
        public int Page { get; set; } = 1;
        public int PageSize { get; set; } = 50;
    }
}
