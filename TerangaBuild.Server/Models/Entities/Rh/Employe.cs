using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using TerangaBuild.Server.Models.Entities.Base;
using TerangaBuild.Server.Models.Entities.Chantiers;
using TerangaBuild.Server.Models.Enums;

namespace TerangaBuild.Server.Models.Entities.Rh
{
    public class Employe : TenantEntity
    {
        [MaxLength(15)]
        public string Matricule { get; set; } = null!; // EMP-001

        [MaxLength(100)]
        public string Nom { get; set; } = null!;

        [MaxLength(100)]
        public string Prenom { get; set; } = null!;

        public DateTime? DateNaissance { get; set; }

        [MaxLength(200)]
        public string? LieuNaissance { get; set; }

        [MaxLength(20)]
        public string? Sexe { get; set; } // M, F

        [MaxLength(100)]
        public string? Nationalite { get; set; } = "Sénégalaise";

        // Pièce d'identité
        [MaxLength(50)]
        public string? NumeroCNI { get; set; }

        [MaxLength(50)]
        public string? NumeroPasseport { get; set; }

        // Contact
        [MaxLength(500)]
        public string? Adresse { get; set; }

        [MaxLength(100)]
        public string? Ville { get; set; }

        [MaxLength(30)]
        public string Telephone { get; set; } = null!;

        [MaxLength(30)]
        public string? TelephoneUrgence { get; set; }

        [MaxLength(100)]
        public string? PersonneUrgence { get; set; }

        [MaxLength(150)]
        public string? Email { get; set; }

        // Poste
        [MaxLength(150)]
        public string Poste { get; set; } = null!;

        public CategorieEmploye Categorie { get; set; }

        [MaxLength(100)]
        public string? Qualification { get; set; } // Maçon qualifié, Électricien N2, etc.

        // Contrat
        public TypeContrat TypeContrat { get; set; } = TypeContrat.CDI;
        public DateTime DateEmbauche { get; set; }
        public DateTime? DateFinContrat { get; set; }

        // Rémunération
        [Column(TypeName = "decimal(18,2)")]
        public decimal SalaireBase { get; set; }

        // Sécurité sociale Sénégal
        [MaxLength(50)]
        public string? NumeroIPRES { get; set; }

        [MaxLength(50)]
        public string? NumeroCSS { get; set; }

        // Banque
        [MaxLength(200)]
        public string? Banque { get; set; }

        [MaxLength(50)]
        public string? NumeroCompte { get; set; }

        [MaxLength(50)]
        public string? IBAN { get; set; }

        // Situation familiale
        [MaxLength(50)]
        public string? SituationMatrimoniale { get; set; } // Célibataire, Marié(e)

        public int NombreEnfants { get; set; } = 0;
        public int NombrePartsIR { get; set; } = 1; // Parts fiscales

        [MaxLength(500)]
        public string? PhotoUrl { get; set; }

        [MaxLength(1000)]
        public string? Notes { get; set; }

        public StatutGeneral Statut { get; set; } = StatutGeneral.Actif;

        // Navigation
        public virtual ICollection<AffectationPersonnel> Affectations { get; set; } = new List<AffectationPersonnel>();
        public virtual ICollection<Pointage> Pointages { get; set; } = new List<Pointage>();
        public virtual ICollection<DemandeConge> DemandesConge { get; set; } = new List<DemandeConge>();
        public virtual ICollection<BulletinPaie> BulletinsPaie { get; set; } = new List<BulletinPaie>();
        public virtual Utilisateur? Utilisateur { get; set; }
    }
}
