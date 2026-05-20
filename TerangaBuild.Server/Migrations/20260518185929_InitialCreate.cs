using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace TerangaBuild.Server.Migrations
{
    /// <inheritdoc />
    public partial class InitialCreate : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.CreateTable(
                name: "AuditLogs",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    UtilisateurId = table.Column<Guid>(type: "uniqueidentifier", nullable: true),
                    NomUtilisateur = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: true),
                    Action = table.Column<int>(type: "int", nullable: false),
                    NomEntite = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: true),
                    EntiteId = table.Column<Guid>(type: "uniqueidentifier", nullable: true),
                    AnciennesValeurs = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    NouvellesValeurs = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    AdresseIP = table.Column<string>(type: "nvarchar(50)", maxLength: 50, nullable: true),
                    UserAgent = table.Column<string>(type: "nvarchar(500)", maxLength: 500, nullable: true),
                    DateAction = table.Column<DateTime>(type: "datetime2", nullable: false),
                    EntrepriseId = table.Column<Guid>(type: "uniqueidentifier", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_AuditLogs", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "Entreprises",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    Nom = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: false),
                    RaisonSociale = table.Column<string>(type: "nvarchar(200)", maxLength: 200, nullable: false),
                    FormeJuridique = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: true),
                    NINEA = table.Column<string>(type: "nvarchar(50)", maxLength: 50, nullable: true),
                    RC = table.Column<string>(type: "nvarchar(50)", maxLength: 50, nullable: true),
                    Adresse = table.Column<string>(type: "nvarchar(500)", maxLength: 500, nullable: true),
                    Ville = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: true),
                    Pays = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: true),
                    Telephone = table.Column<string>(type: "nvarchar(30)", maxLength: 30, nullable: true),
                    TelephoneMobile = table.Column<string>(type: "nvarchar(30)", maxLength: 30, nullable: true),
                    Email = table.Column<string>(type: "nvarchar(150)", maxLength: 150, nullable: true),
                    SiteWeb = table.Column<string>(type: "nvarchar(200)", maxLength: 200, nullable: true),
                    LogoUrl = table.Column<string>(type: "nvarchar(500)", maxLength: 500, nullable: true),
                    Devise = table.Column<string>(type: "nvarchar(3)", maxLength: 3, nullable: false),
                    TauxTVA = table.Column<decimal>(type: "decimal(5,2)", nullable: false),
                    Statut = table.Column<int>(type: "int", nullable: false),
                    DateCreation = table.Column<DateTime>(type: "datetime2", nullable: false, defaultValueSql: "GETUTCDATE()"),
                    DateModification = table.Column<DateTime>(type: "datetime2", nullable: true),
                    CreeLe = table.Column<DateTime>(type: "datetime2", nullable: false),
                    CreePar = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    ModifieLe = table.Column<DateTime>(type: "datetime2", nullable: true),
                    ModifiePar = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    EstSupprime = table.Column<bool>(type: "bit", nullable: false),
                    SupprimeLe = table.Column<DateTime>(type: "datetime2", nullable: true),
                    SupprimePar = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    RowVersion = table.Column<byte[]>(type: "rowversion", rowVersion: true, nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Entreprises", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "Clients",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    Code = table.Column<string>(type: "nvarchar(10)", maxLength: 10, nullable: false),
                    RaisonSociale = table.Column<string>(type: "nvarchar(200)", maxLength: 200, nullable: false),
                    TypeClient = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: true),
                    NINEA = table.Column<string>(type: "nvarchar(50)", maxLength: 50, nullable: true),
                    Adresse = table.Column<string>(type: "nvarchar(500)", maxLength: 500, nullable: true),
                    Ville = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: true),
                    Pays = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: true),
                    Telephone = table.Column<string>(type: "nvarchar(30)", maxLength: 30, nullable: true),
                    TelephoneMobile = table.Column<string>(type: "nvarchar(30)", maxLength: 30, nullable: true),
                    Email = table.Column<string>(type: "nvarchar(150)", maxLength: 150, nullable: true),
                    SiteWeb = table.Column<string>(type: "nvarchar(200)", maxLength: 200, nullable: true),
                    ContactNom = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: true),
                    ContactPrenom = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: true),
                    ContactFonction = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: true),
                    ContactTelephone = table.Column<string>(type: "nvarchar(30)", maxLength: 30, nullable: true),
                    ContactEmail = table.Column<string>(type: "nvarchar(150)", maxLength: 150, nullable: true),
                    DelaiPaiementJours = table.Column<int>(type: "int", nullable: false),
                    PlafondCredit = table.Column<decimal>(type: "decimal(18,2)", nullable: false),
                    Notes = table.Column<string>(type: "nvarchar(1000)", maxLength: 1000, nullable: true),
                    Statut = table.Column<int>(type: "int", nullable: false),
                    DateCreation = table.Column<DateTime>(type: "datetime2", nullable: false, defaultValueSql: "GETUTCDATE()"),
                    DateModification = table.Column<DateTime>(type: "datetime2", nullable: true),
                    CreeLe = table.Column<DateTime>(type: "datetime2", nullable: false),
                    CreePar = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    ModifieLe = table.Column<DateTime>(type: "datetime2", nullable: true),
                    ModifiePar = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    EstSupprime = table.Column<bool>(type: "bit", nullable: false),
                    SupprimeLe = table.Column<DateTime>(type: "datetime2", nullable: true),
                    SupprimePar = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    RowVersion = table.Column<byte[]>(type: "rowversion", rowVersion: true, nullable: true),
                    EntrepriseId = table.Column<Guid>(type: "uniqueidentifier", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Clients", x => x.Id);
                    table.ForeignKey(
                        name: "FK_Clients_Entreprises_EntrepriseId",
                        column: x => x.EntrepriseId,
                        principalTable: "Entreprises",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Restrict);
                });

            migrationBuilder.CreateTable(
                name: "ComptesBancaires",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    NomBanque = table.Column<string>(type: "nvarchar(200)", maxLength: 200, nullable: false),
                    NomCompte = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: false),
                    NumeroCompte = table.Column<string>(type: "nvarchar(50)", maxLength: 50, nullable: false),
                    IBAN = table.Column<string>(type: "nvarchar(50)", maxLength: 50, nullable: true),
                    CodeSwift = table.Column<string>(type: "nvarchar(20)", maxLength: 20, nullable: true),
                    Agence = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: true),
                    SoldeActuel = table.Column<decimal>(type: "decimal(18,2)", nullable: false),
                    Devise = table.Column<string>(type: "nvarchar(3)", maxLength: 3, nullable: false),
                    EstPrincipal = table.Column<bool>(type: "bit", nullable: false),
                    Statut = table.Column<int>(type: "int", nullable: false),
                    DateCreation = table.Column<DateTime>(type: "datetime2", nullable: false, defaultValueSql: "GETUTCDATE()"),
                    DateModification = table.Column<DateTime>(type: "datetime2", nullable: true),
                    CreeLe = table.Column<DateTime>(type: "datetime2", nullable: false),
                    CreePar = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    ModifieLe = table.Column<DateTime>(type: "datetime2", nullable: true),
                    ModifiePar = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    EstSupprime = table.Column<bool>(type: "bit", nullable: false),
                    SupprimeLe = table.Column<DateTime>(type: "datetime2", nullable: true),
                    SupprimePar = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    RowVersion = table.Column<byte[]>(type: "rowversion", rowVersion: true, nullable: true),
                    EntrepriseId = table.Column<Guid>(type: "uniqueidentifier", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_ComptesBancaires", x => x.Id);
                    table.ForeignKey(
                        name: "FK_ComptesBancaires_Entreprises_EntrepriseId",
                        column: x => x.EntrepriseId,
                        principalTable: "Entreprises",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Restrict);
                });

            migrationBuilder.CreateTable(
                name: "Employes",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    Matricule = table.Column<string>(type: "nvarchar(15)", maxLength: 15, nullable: false),
                    Nom = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: false),
                    Prenom = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: false),
                    DateNaissance = table.Column<DateTime>(type: "datetime2", nullable: true),
                    LieuNaissance = table.Column<string>(type: "nvarchar(200)", maxLength: 200, nullable: true),
                    Sexe = table.Column<string>(type: "nvarchar(20)", maxLength: 20, nullable: true),
                    Nationalite = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: true),
                    NumeroCNI = table.Column<string>(type: "nvarchar(50)", maxLength: 50, nullable: true),
                    NumeroPasseport = table.Column<string>(type: "nvarchar(50)", maxLength: 50, nullable: true),
                    Adresse = table.Column<string>(type: "nvarchar(500)", maxLength: 500, nullable: true),
                    Ville = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: true),
                    Telephone = table.Column<string>(type: "nvarchar(30)", maxLength: 30, nullable: false),
                    TelephoneUrgence = table.Column<string>(type: "nvarchar(30)", maxLength: 30, nullable: true),
                    PersonneUrgence = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: true),
                    Email = table.Column<string>(type: "nvarchar(150)", maxLength: 150, nullable: true),
                    Poste = table.Column<string>(type: "nvarchar(150)", maxLength: 150, nullable: false),
                    Categorie = table.Column<int>(type: "int", nullable: false),
                    Qualification = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: true),
                    TypeContrat = table.Column<int>(type: "int", nullable: false),
                    DateEmbauche = table.Column<DateTime>(type: "datetime2", nullable: false),
                    DateFinContrat = table.Column<DateTime>(type: "datetime2", nullable: true),
                    SalaireBase = table.Column<decimal>(type: "decimal(18,2)", nullable: false),
                    NumeroIPRES = table.Column<string>(type: "nvarchar(50)", maxLength: 50, nullable: true),
                    NumeroCSS = table.Column<string>(type: "nvarchar(50)", maxLength: 50, nullable: true),
                    Banque = table.Column<string>(type: "nvarchar(200)", maxLength: 200, nullable: true),
                    NumeroCompte = table.Column<string>(type: "nvarchar(50)", maxLength: 50, nullable: true),
                    IBAN = table.Column<string>(type: "nvarchar(50)", maxLength: 50, nullable: true),
                    SituationMatrimoniale = table.Column<string>(type: "nvarchar(50)", maxLength: 50, nullable: true),
                    NombreEnfants = table.Column<int>(type: "int", nullable: false),
                    NombrePartsIR = table.Column<int>(type: "int", nullable: false),
                    PhotoUrl = table.Column<string>(type: "nvarchar(500)", maxLength: 500, nullable: true),
                    Notes = table.Column<string>(type: "nvarchar(1000)", maxLength: 1000, nullable: true),
                    Statut = table.Column<int>(type: "int", nullable: false),
                    DateCreation = table.Column<DateTime>(type: "datetime2", nullable: false, defaultValueSql: "GETUTCDATE()"),
                    DateModification = table.Column<DateTime>(type: "datetime2", nullable: true),
                    CreeLe = table.Column<DateTime>(type: "datetime2", nullable: false),
                    CreePar = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    ModifieLe = table.Column<DateTime>(type: "datetime2", nullable: true),
                    ModifiePar = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    EstSupprime = table.Column<bool>(type: "bit", nullable: false),
                    SupprimeLe = table.Column<DateTime>(type: "datetime2", nullable: true),
                    SupprimePar = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    RowVersion = table.Column<byte[]>(type: "rowversion", rowVersion: true, nullable: true),
                    EntrepriseId = table.Column<Guid>(type: "uniqueidentifier", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Employes", x => x.Id);
                    table.ForeignKey(
                        name: "FK_Employes_Entreprises_EntrepriseId",
                        column: x => x.EntrepriseId,
                        principalTable: "Entreprises",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Restrict);
                });

            migrationBuilder.CreateTable(
                name: "Fournisseurs",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    Code = table.Column<string>(type: "nvarchar(10)", maxLength: 10, nullable: false),
                    RaisonSociale = table.Column<string>(type: "nvarchar(200)", maxLength: 200, nullable: false),
                    Specialite = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: true),
                    NINEA = table.Column<string>(type: "nvarchar(50)", maxLength: 50, nullable: true),
                    RC = table.Column<string>(type: "nvarchar(50)", maxLength: 50, nullable: true),
                    Adresse = table.Column<string>(type: "nvarchar(500)", maxLength: 500, nullable: true),
                    Ville = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: true),
                    Pays = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: true),
                    Telephone = table.Column<string>(type: "nvarchar(30)", maxLength: 30, nullable: true),
                    TelephoneMobile = table.Column<string>(type: "nvarchar(30)", maxLength: 30, nullable: true),
                    Email = table.Column<string>(type: "nvarchar(150)", maxLength: 150, nullable: true),
                    ContactNom = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: true),
                    ContactTelephone = table.Column<string>(type: "nvarchar(30)", maxLength: 30, nullable: true),
                    DelaiLivraisonJours = table.Column<int>(type: "int", nullable: false),
                    DelaiPaiementJours = table.Column<int>(type: "int", nullable: false),
                    NoteQualite = table.Column<decimal>(type: "decimal(3,1)", nullable: true),
                    NoteDelai = table.Column<decimal>(type: "decimal(3,1)", nullable: true),
                    NotePrix = table.Column<decimal>(type: "decimal(3,1)", nullable: true),
                    Notes = table.Column<string>(type: "nvarchar(1000)", maxLength: 1000, nullable: true),
                    Statut = table.Column<int>(type: "int", nullable: false),
                    DateCreation = table.Column<DateTime>(type: "datetime2", nullable: false, defaultValueSql: "GETUTCDATE()"),
                    DateModification = table.Column<DateTime>(type: "datetime2", nullable: true),
                    CreeLe = table.Column<DateTime>(type: "datetime2", nullable: false),
                    CreePar = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    ModifieLe = table.Column<DateTime>(type: "datetime2", nullable: true),
                    ModifiePar = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    EstSupprime = table.Column<bool>(type: "bit", nullable: false),
                    SupprimeLe = table.Column<DateTime>(type: "datetime2", nullable: true),
                    SupprimePar = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    RowVersion = table.Column<byte[]>(type: "rowversion", rowVersion: true, nullable: true),
                    EntrepriseId = table.Column<Guid>(type: "uniqueidentifier", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Fournisseurs", x => x.Id);
                    table.ForeignKey(
                        name: "FK_Fournisseurs_Entreprises_EntrepriseId",
                        column: x => x.EntrepriseId,
                        principalTable: "Entreprises",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Restrict);
                });

            migrationBuilder.CreateTable(
                name: "SousTraitants",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    Code = table.Column<string>(type: "nvarchar(15)", maxLength: 15, nullable: false),
                    RaisonSociale = table.Column<string>(type: "nvarchar(200)", maxLength: 200, nullable: false),
                    Specialite = table.Column<int>(type: "int", nullable: false),
                    NINEA = table.Column<string>(type: "nvarchar(50)", maxLength: 50, nullable: true),
                    Adresse = table.Column<string>(type: "nvarchar(500)", maxLength: 500, nullable: true),
                    Telephone = table.Column<string>(type: "nvarchar(30)", maxLength: 30, nullable: true),
                    Email = table.Column<string>(type: "nvarchar(150)", maxLength: 150, nullable: true),
                    ResponsableNom = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: true),
                    ResponsableTelephone = table.Column<string>(type: "nvarchar(30)", maxLength: 30, nullable: true),
                    NoteGlobale = table.Column<decimal>(type: "decimal(3,1)", nullable: true),
                    Notes = table.Column<string>(type: "nvarchar(1000)", maxLength: 1000, nullable: true),
                    Statut = table.Column<int>(type: "int", nullable: false),
                    DateCreation = table.Column<DateTime>(type: "datetime2", nullable: false, defaultValueSql: "GETUTCDATE()"),
                    DateModification = table.Column<DateTime>(type: "datetime2", nullable: true),
                    CreeLe = table.Column<DateTime>(type: "datetime2", nullable: false),
                    CreePar = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    ModifieLe = table.Column<DateTime>(type: "datetime2", nullable: true),
                    ModifiePar = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    EstSupprime = table.Column<bool>(type: "bit", nullable: false),
                    SupprimeLe = table.Column<DateTime>(type: "datetime2", nullable: true),
                    SupprimePar = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    RowVersion = table.Column<byte[]>(type: "rowversion", rowVersion: true, nullable: true),
                    EntrepriseId = table.Column<Guid>(type: "uniqueidentifier", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_SousTraitants", x => x.Id);
                    table.ForeignKey(
                        name: "FK_SousTraitants_Entreprises_EntrepriseId",
                        column: x => x.EntrepriseId,
                        principalTable: "Entreprises",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Restrict);
                });

            migrationBuilder.CreateTable(
                name: "BulletinsPaie",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    Numero = table.Column<string>(type: "nvarchar(20)", maxLength: 20, nullable: false),
                    EmployeId = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    Mois = table.Column<int>(type: "int", nullable: false),
                    Annee = table.Column<int>(type: "int", nullable: false),
                    Statut = table.Column<int>(type: "int", nullable: false),
                    JoursTravailles = table.Column<int>(type: "int", nullable: false),
                    HeuresNormales = table.Column<decimal>(type: "decimal(6,2)", nullable: false),
                    HeuresSupplementaires = table.Column<decimal>(type: "decimal(6,2)", nullable: false),
                    SalaireBase = table.Column<decimal>(type: "decimal(18,2)", nullable: false),
                    TotalPrimes = table.Column<decimal>(type: "decimal(18,2)", nullable: false),
                    TotalIndemnites = table.Column<decimal>(type: "decimal(18,2)", nullable: false),
                    TotalHeuresSupp = table.Column<decimal>(type: "decimal(18,2)", nullable: false),
                    SalaireBrut = table.Column<decimal>(type: "decimal(18,2)", nullable: false),
                    CotisationIPRES_RG = table.Column<decimal>(type: "decimal(18,2)", nullable: false),
                    CotisationIPRES_RC = table.Column<decimal>(type: "decimal(18,2)", nullable: false),
                    IR = table.Column<decimal>(type: "decimal(18,2)", nullable: false),
                    TRIMF = table.Column<decimal>(type: "decimal(18,2)", nullable: false),
                    TotalRetenues = table.Column<decimal>(type: "decimal(18,2)", nullable: false),
                    CotisationPatronaleIPRES_RG = table.Column<decimal>(type: "decimal(18,2)", nullable: false),
                    CotisationPatronaleIPRES_RC = table.Column<decimal>(type: "decimal(18,2)", nullable: false),
                    CotisationCSS = table.Column<decimal>(type: "decimal(18,2)", nullable: false),
                    CF = table.Column<decimal>(type: "decimal(18,2)", nullable: false),
                    TotalCotisationsPatronales = table.Column<decimal>(type: "decimal(18,2)", nullable: false),
                    Avances = table.Column<decimal>(type: "decimal(18,2)", nullable: false),
                    Prets = table.Column<decimal>(type: "decimal(18,2)", nullable: false),
                    SalaireNet = table.Column<decimal>(type: "decimal(18,2)", nullable: false),
                    NetAPayer = table.Column<decimal>(type: "decimal(18,2)", nullable: false),
                    ModePaiement = table.Column<int>(type: "int", nullable: false),
                    DatePaiement = table.Column<DateTime>(type: "datetime2", nullable: true),
                    DateCreation = table.Column<DateTime>(type: "datetime2", nullable: false, defaultValueSql: "GETUTCDATE()"),
                    DateModification = table.Column<DateTime>(type: "datetime2", nullable: true),
                    CreeLe = table.Column<DateTime>(type: "datetime2", nullable: false),
                    CreePar = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    ModifieLe = table.Column<DateTime>(type: "datetime2", nullable: true),
                    ModifiePar = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    EstSupprime = table.Column<bool>(type: "bit", nullable: false),
                    SupprimeLe = table.Column<DateTime>(type: "datetime2", nullable: true),
                    SupprimePar = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    RowVersion = table.Column<byte[]>(type: "rowversion", rowVersion: true, nullable: true),
                    EntrepriseId = table.Column<Guid>(type: "uniqueidentifier", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_BulletinsPaie", x => x.Id);
                    table.ForeignKey(
                        name: "FK_BulletinsPaie_Employes_EmployeId",
                        column: x => x.EmployeId,
                        principalTable: "Employes",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                    table.ForeignKey(
                        name: "FK_BulletinsPaie_Entreprises_EntrepriseId",
                        column: x => x.EntrepriseId,
                        principalTable: "Entreprises",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Restrict);
                });

            migrationBuilder.CreateTable(
                name: "Chantiers",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    Code = table.Column<string>(type: "nvarchar(15)", maxLength: 15, nullable: false),
                    Nom = table.Column<string>(type: "nvarchar(300)", maxLength: 300, nullable: false),
                    Description = table.Column<string>(type: "nvarchar(2000)", maxLength: 2000, nullable: true),
                    Type = table.Column<int>(type: "int", nullable: false),
                    Statut = table.Column<int>(type: "int", nullable: false),
                    Priorite = table.Column<int>(type: "int", nullable: false),
                    Adresse = table.Column<string>(type: "nvarchar(500)", maxLength: 500, nullable: true),
                    Ville = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: true),
                    Region = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: true),
                    Latitude = table.Column<double>(type: "float", nullable: true),
                    Longitude = table.Column<double>(type: "float", nullable: true),
                    DateDebutPrevue = table.Column<DateTime>(type: "datetime2", nullable: true),
                    DateFinPrevue = table.Column<DateTime>(type: "datetime2", nullable: true),
                    DateDebutReelle = table.Column<DateTime>(type: "datetime2", nullable: true),
                    DateFinReelle = table.Column<DateTime>(type: "datetime2", nullable: true),
                    DureePrevisionnelleJours = table.Column<int>(type: "int", nullable: true),
                    BudgetPrevisionnel = table.Column<decimal>(type: "decimal(18,2)", nullable: false),
                    MontantDepense = table.Column<decimal>(type: "decimal(18,2)", nullable: false),
                    MontantFacture = table.Column<decimal>(type: "decimal(18,2)", nullable: false),
                    PourcentageAvancement = table.Column<decimal>(type: "decimal(5,2)", nullable: false),
                    NumeroPermis = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: true),
                    NumeroMarche = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: true),
                    SurfaceTerrain = table.Column<decimal>(type: "decimal(12,2)", nullable: true),
                    SurfacePlancher = table.Column<decimal>(type: "decimal(12,2)", nullable: true),
                    NombreNiveaux = table.Column<int>(type: "int", nullable: true),
                    Notes = table.Column<string>(type: "nvarchar(2000)", maxLength: 2000, nullable: true),
                    ClientId = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    ChefChantierId = table.Column<Guid>(type: "uniqueidentifier", nullable: true),
                    ConducteurTravauxId = table.Column<Guid>(type: "uniqueidentifier", nullable: true),
                    DateCreation = table.Column<DateTime>(type: "datetime2", nullable: false, defaultValueSql: "GETUTCDATE()"),
                    DateModification = table.Column<DateTime>(type: "datetime2", nullable: true),
                    CreeLe = table.Column<DateTime>(type: "datetime2", nullable: false),
                    CreePar = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    ModifieLe = table.Column<DateTime>(type: "datetime2", nullable: true),
                    ModifiePar = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    EstSupprime = table.Column<bool>(type: "bit", nullable: false),
                    SupprimeLe = table.Column<DateTime>(type: "datetime2", nullable: true),
                    SupprimePar = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    RowVersion = table.Column<byte[]>(type: "rowversion", rowVersion: true, nullable: true),
                    EntrepriseId = table.Column<Guid>(type: "uniqueidentifier", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Chantiers", x => x.Id);
                    table.ForeignKey(
                        name: "FK_Chantiers_Clients_ClientId",
                        column: x => x.ClientId,
                        principalTable: "Clients",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Restrict);
                    table.ForeignKey(
                        name: "FK_Chantiers_Employes_ChefChantierId",
                        column: x => x.ChefChantierId,
                        principalTable: "Employes",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Restrict);
                    table.ForeignKey(
                        name: "FK_Chantiers_Employes_ConducteurTravauxId",
                        column: x => x.ConducteurTravauxId,
                        principalTable: "Employes",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Restrict);
                    table.ForeignKey(
                        name: "FK_Chantiers_Entreprises_EntrepriseId",
                        column: x => x.EntrepriseId,
                        principalTable: "Entreprises",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Restrict);
                });

            migrationBuilder.CreateTable(
                name: "DemandesConge",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    Code = table.Column<string>(type: "nvarchar(20)", maxLength: 20, nullable: false),
                    EmployeId = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    TypeConge = table.Column<string>(type: "nvarchar(50)", maxLength: 50, nullable: false),
                    DateDebut = table.Column<DateTime>(type: "datetime2", nullable: false),
                    DateFin = table.Column<DateTime>(type: "datetime2", nullable: false),
                    NombreJours = table.Column<int>(type: "int", nullable: false),
                    Motif = table.Column<string>(type: "nvarchar(500)", maxLength: 500, nullable: true),
                    Statut = table.Column<int>(type: "int", nullable: false),
                    ApprouveParId = table.Column<Guid>(type: "uniqueidentifier", nullable: true),
                    DateDecision = table.Column<DateTime>(type: "datetime2", nullable: true),
                    MotifRefus = table.Column<string>(type: "nvarchar(500)", maxLength: 500, nullable: true),
                    PieceJointeUrl = table.Column<string>(type: "nvarchar(500)", maxLength: 500, nullable: true),
                    DateCreation = table.Column<DateTime>(type: "datetime2", nullable: false, defaultValueSql: "GETUTCDATE()"),
                    DateModification = table.Column<DateTime>(type: "datetime2", nullable: true),
                    CreeLe = table.Column<DateTime>(type: "datetime2", nullable: false),
                    CreePar = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    ModifieLe = table.Column<DateTime>(type: "datetime2", nullable: true),
                    ModifiePar = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    EstSupprime = table.Column<bool>(type: "bit", nullable: false),
                    SupprimeLe = table.Column<DateTime>(type: "datetime2", nullable: true),
                    SupprimePar = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    RowVersion = table.Column<byte[]>(type: "rowversion", rowVersion: true, nullable: true),
                    EntrepriseId = table.Column<Guid>(type: "uniqueidentifier", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_DemandesConge", x => x.Id);
                    table.ForeignKey(
                        name: "FK_DemandesConge_Employes_EmployeId",
                        column: x => x.EmployeId,
                        principalTable: "Employes",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                    table.ForeignKey(
                        name: "FK_DemandesConge_Entreprises_EntrepriseId",
                        column: x => x.EntrepriseId,
                        principalTable: "Entreprises",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Restrict);
                });

            migrationBuilder.CreateTable(
                name: "Utilisateurs",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    Nom = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: false),
                    Prenom = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: false),
                    Email = table.Column<string>(type: "nvarchar(150)", maxLength: 150, nullable: false),
                    Telephone = table.Column<string>(type: "nvarchar(30)", maxLength: 30, nullable: true),
                    MotDePasseHash = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    EstActif = table.Column<bool>(type: "bit", nullable: false),
                    Role = table.Column<int>(type: "int", nullable: false),
                    Statut = table.Column<int>(type: "int", nullable: false),
                    PhotoUrl = table.Column<string>(type: "nvarchar(500)", maxLength: 500, nullable: true),
                    DerniereConnexion = table.Column<DateTime>(type: "datetime2", nullable: true),
                    TentativesConnexion = table.Column<int>(type: "int", nullable: false),
                    VerrouillageJusquA = table.Column<DateTime>(type: "datetime2", nullable: true),
                    DoitChangerMotDePasse = table.Column<bool>(type: "bit", nullable: false),
                    EntrepriseId = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    EmployeId = table.Column<Guid>(type: "uniqueidentifier", nullable: true),
                    DateCreation = table.Column<DateTime>(type: "datetime2", nullable: false, defaultValueSql: "GETUTCDATE()"),
                    DateModification = table.Column<DateTime>(type: "datetime2", nullable: true),
                    CreeLe = table.Column<DateTime>(type: "datetime2", nullable: false),
                    CreePar = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    ModifieLe = table.Column<DateTime>(type: "datetime2", nullable: true),
                    ModifiePar = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    EstSupprime = table.Column<bool>(type: "bit", nullable: false),
                    SupprimeLe = table.Column<DateTime>(type: "datetime2", nullable: true),
                    SupprimePar = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    RowVersion = table.Column<byte[]>(type: "rowversion", rowVersion: true, nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Utilisateurs", x => x.Id);
                    table.ForeignKey(
                        name: "FK_Utilisateurs_Employes_EmployeId",
                        column: x => x.EmployeId,
                        principalTable: "Employes",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Restrict);
                    table.ForeignKey(
                        name: "FK_Utilisateurs_Entreprises_EntrepriseId",
                        column: x => x.EntrepriseId,
                        principalTable: "Entreprises",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Restrict);
                });

            migrationBuilder.CreateTable(
                name: "Equipements",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    Code = table.Column<string>(type: "nvarchar(15)", maxLength: 15, nullable: false),
                    Designation = table.Column<string>(type: "nvarchar(200)", maxLength: 200, nullable: false),
                    Type = table.Column<int>(type: "int", nullable: false),
                    Statut = table.Column<int>(type: "int", nullable: false),
                    Proprietaire = table.Column<int>(type: "int", nullable: false),
                    Marque = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: true),
                    Modele = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: true),
                    NumeroSerie = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: true),
                    Immatriculation = table.Column<string>(type: "nvarchar(20)", maxLength: 20, nullable: true),
                    AnneeAcquisition = table.Column<int>(type: "int", nullable: true),
                    ValeurAcquisition = table.Column<decimal>(type: "decimal(18,2)", nullable: true),
                    CoutLocationJournalier = table.Column<decimal>(type: "decimal(18,2)", nullable: true),
                    CompteurHeures = table.Column<decimal>(type: "decimal(10,2)", nullable: true),
                    CompteurKm = table.Column<decimal>(type: "decimal(10,2)", nullable: true),
                    DateDerniereRevision = table.Column<DateTime>(type: "datetime2", nullable: true),
                    DateProchaineRevision = table.Column<DateTime>(type: "datetime2", nullable: true),
                    NumeroAssurance = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: true),
                    DateExpirationAssurance = table.Column<DateTime>(type: "datetime2", nullable: true),
                    DateVisiteTechnique = table.Column<DateTime>(type: "datetime2", nullable: true),
                    DateExpirationVisiteTechnique = table.Column<DateTime>(type: "datetime2", nullable: true),
                    Notes = table.Column<string>(type: "nvarchar(1000)", maxLength: 1000, nullable: true),
                    PhotoUrl = table.Column<string>(type: "nvarchar(500)", maxLength: 500, nullable: true),
                    FournisseurLocationId = table.Column<Guid>(type: "uniqueidentifier", nullable: true),
                    DateCreation = table.Column<DateTime>(type: "datetime2", nullable: false, defaultValueSql: "GETUTCDATE()"),
                    DateModification = table.Column<DateTime>(type: "datetime2", nullable: true),
                    CreeLe = table.Column<DateTime>(type: "datetime2", nullable: false),
                    CreePar = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    ModifieLe = table.Column<DateTime>(type: "datetime2", nullable: true),
                    ModifiePar = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    EstSupprime = table.Column<bool>(type: "bit", nullable: false),
                    SupprimeLe = table.Column<DateTime>(type: "datetime2", nullable: true),
                    SupprimePar = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    RowVersion = table.Column<byte[]>(type: "rowversion", rowVersion: true, nullable: true),
                    EntrepriseId = table.Column<Guid>(type: "uniqueidentifier", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Equipements", x => x.Id);
                    table.ForeignKey(
                        name: "FK_Equipements_Entreprises_EntrepriseId",
                        column: x => x.EntrepriseId,
                        principalTable: "Entreprises",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Restrict);
                    table.ForeignKey(
                        name: "FK_Equipements_Fournisseurs_FournisseurLocationId",
                        column: x => x.FournisseurLocationId,
                        principalTable: "Fournisseurs",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Restrict);
                });

            migrationBuilder.CreateTable(
                name: "Materiaux",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    Code = table.Column<string>(type: "nvarchar(15)", maxLength: 15, nullable: false),
                    Designation = table.Column<string>(type: "nvarchar(300)", maxLength: 300, nullable: false),
                    Description = table.Column<string>(type: "nvarchar(500)", maxLength: 500, nullable: true),
                    Categorie = table.Column<int>(type: "int", nullable: false),
                    Unite = table.Column<string>(type: "nvarchar(20)", maxLength: 20, nullable: false),
                    PrixUnitaire = table.Column<decimal>(type: "decimal(18,2)", nullable: false),
                    PrixUnitaireMoyen = table.Column<decimal>(type: "decimal(18,2)", nullable: true),
                    StockActuel = table.Column<decimal>(type: "decimal(18,4)", nullable: false),
                    SeuilAlerte = table.Column<decimal>(type: "decimal(18,4)", nullable: false),
                    StockMinimum = table.Column<decimal>(type: "decimal(18,4)", nullable: true),
                    StockMaximum = table.Column<decimal>(type: "decimal(18,4)", nullable: true),
                    Emplacement = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: true),
                    FournisseurPrincipalId = table.Column<Guid>(type: "uniqueidentifier", nullable: true),
                    ReferenceFournisseur = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: true),
                    Statut = table.Column<int>(type: "int", nullable: false),
                    DateCreation = table.Column<DateTime>(type: "datetime2", nullable: false, defaultValueSql: "GETUTCDATE()"),
                    DateModification = table.Column<DateTime>(type: "datetime2", nullable: true),
                    CreeLe = table.Column<DateTime>(type: "datetime2", nullable: false),
                    CreePar = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    ModifieLe = table.Column<DateTime>(type: "datetime2", nullable: true),
                    ModifiePar = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    EstSupprime = table.Column<bool>(type: "bit", nullable: false),
                    SupprimeLe = table.Column<DateTime>(type: "datetime2", nullable: true),
                    SupprimePar = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    RowVersion = table.Column<byte[]>(type: "rowversion", rowVersion: true, nullable: true),
                    EntrepriseId = table.Column<Guid>(type: "uniqueidentifier", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Materiaux", x => x.Id);
                    table.ForeignKey(
                        name: "FK_Materiaux_Entreprises_EntrepriseId",
                        column: x => x.EntrepriseId,
                        principalTable: "Entreprises",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Restrict);
                    table.ForeignKey(
                        name: "FK_Materiaux_Fournisseurs_FournisseurPrincipalId",
                        column: x => x.FournisseurPrincipalId,
                        principalTable: "Fournisseurs",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Restrict);
                });

            migrationBuilder.CreateTable(
                name: "LignesBulletinPaie",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    BulletinPaieId = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    Rubrique = table.Column<int>(type: "int", nullable: false),
                    Libelle = table.Column<string>(type: "nvarchar(200)", maxLength: 200, nullable: false),
                    Base = table.Column<decimal>(type: "decimal(18,2)", nullable: false),
                    Taux = table.Column<decimal>(type: "decimal(5,2)", nullable: true),
                    MontantSalarial = table.Column<decimal>(type: "decimal(18,2)", nullable: false),
                    MontantPatronal = table.Column<decimal>(type: "decimal(18,2)", nullable: false),
                    Gain = table.Column<decimal>(type: "decimal(18,2)", nullable: false),
                    Ordre = table.Column<int>(type: "int", nullable: false),
                    DateCreation = table.Column<DateTime>(type: "datetime2", nullable: false, defaultValueSql: "GETUTCDATE()"),
                    DateModification = table.Column<DateTime>(type: "datetime2", nullable: true),
                    CreeLe = table.Column<DateTime>(type: "datetime2", nullable: false),
                    CreePar = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    ModifieLe = table.Column<DateTime>(type: "datetime2", nullable: true),
                    ModifiePar = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    EstSupprime = table.Column<bool>(type: "bit", nullable: false),
                    SupprimeLe = table.Column<DateTime>(type: "datetime2", nullable: true),
                    SupprimePar = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    RowVersion = table.Column<byte[]>(type: "rowversion", rowVersion: true, nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_LignesBulletinPaie", x => x.Id);
                    table.ForeignKey(
                        name: "FK_LignesBulletinPaie_BulletinsPaie_BulletinPaieId",
                        column: x => x.BulletinPaieId,
                        principalTable: "BulletinsPaie",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateTable(
                name: "AffectationsPersonnel",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    EmployeId = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    ChantierId = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    Fonction = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: true),
                    DateDebut = table.Column<DateTime>(type: "datetime2", nullable: false),
                    DateFin = table.Column<DateTime>(type: "datetime2", nullable: true),
                    EstActif = table.Column<bool>(type: "bit", nullable: false),
                    DateCreation = table.Column<DateTime>(type: "datetime2", nullable: false, defaultValueSql: "GETUTCDATE()"),
                    DateModification = table.Column<DateTime>(type: "datetime2", nullable: true),
                    CreeLe = table.Column<DateTime>(type: "datetime2", nullable: false),
                    CreePar = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    ModifieLe = table.Column<DateTime>(type: "datetime2", nullable: true),
                    ModifiePar = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    EstSupprime = table.Column<bool>(type: "bit", nullable: false),
                    SupprimeLe = table.Column<DateTime>(type: "datetime2", nullable: true),
                    SupprimePar = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    RowVersion = table.Column<byte[]>(type: "rowversion", rowVersion: true, nullable: true),
                    EntrepriseId = table.Column<Guid>(type: "uniqueidentifier", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_AffectationsPersonnel", x => x.Id);
                    table.ForeignKey(
                        name: "FK_AffectationsPersonnel_Chantiers_ChantierId",
                        column: x => x.ChantierId,
                        principalTable: "Chantiers",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                    table.ForeignKey(
                        name: "FK_AffectationsPersonnel_Employes_EmployeId",
                        column: x => x.EmployeId,
                        principalTable: "Employes",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Restrict);
                    table.ForeignKey(
                        name: "FK_AffectationsPersonnel_Entreprises_EntrepriseId",
                        column: x => x.EntrepriseId,
                        principalTable: "Entreprises",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Restrict);
                });

            migrationBuilder.CreateTable(
                name: "BonsCommande",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    Numero = table.Column<string>(type: "nvarchar(20)", maxLength: 20, nullable: false),
                    FournisseurId = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    Statut = table.Column<int>(type: "int", nullable: false),
                    DateCommande = table.Column<DateTime>(type: "datetime2", nullable: false),
                    DateLivraisonPrevue = table.Column<DateTime>(type: "datetime2", nullable: true),
                    DateLivraisonReelle = table.Column<DateTime>(type: "datetime2", nullable: true),
                    MontantHT = table.Column<decimal>(type: "decimal(18,2)", nullable: false),
                    MontantTVA = table.Column<decimal>(type: "decimal(18,2)", nullable: false),
                    MontantTTC = table.Column<decimal>(type: "decimal(18,2)", nullable: false),
                    ChantierId = table.Column<Guid>(type: "uniqueidentifier", nullable: true),
                    LieuLivraison = table.Column<string>(type: "nvarchar(200)", maxLength: 200, nullable: true),
                    Notes = table.Column<string>(type: "nvarchar(1000)", maxLength: 1000, nullable: true),
                    ValideParId = table.Column<Guid>(type: "uniqueidentifier", nullable: true),
                    DateValidation = table.Column<DateTime>(type: "datetime2", nullable: true),
                    DateCreation = table.Column<DateTime>(type: "datetime2", nullable: false, defaultValueSql: "GETUTCDATE()"),
                    DateModification = table.Column<DateTime>(type: "datetime2", nullable: true),
                    CreeLe = table.Column<DateTime>(type: "datetime2", nullable: false),
                    CreePar = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    ModifieLe = table.Column<DateTime>(type: "datetime2", nullable: true),
                    ModifiePar = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    EstSupprime = table.Column<bool>(type: "bit", nullable: false),
                    SupprimeLe = table.Column<DateTime>(type: "datetime2", nullable: true),
                    SupprimePar = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    RowVersion = table.Column<byte[]>(type: "rowversion", rowVersion: true, nullable: true),
                    EntrepriseId = table.Column<Guid>(type: "uniqueidentifier", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_BonsCommande", x => x.Id);
                    table.ForeignKey(
                        name: "FK_BonsCommande_Chantiers_ChantierId",
                        column: x => x.ChantierId,
                        principalTable: "Chantiers",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Restrict);
                    table.ForeignKey(
                        name: "FK_BonsCommande_Entreprises_EntrepriseId",
                        column: x => x.EntrepriseId,
                        principalTable: "Entreprises",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Restrict);
                    table.ForeignKey(
                        name: "FK_BonsCommande_Fournisseurs_FournisseurId",
                        column: x => x.FournisseurId,
                        principalTable: "Fournisseurs",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Restrict);
                });

            migrationBuilder.CreateTable(
                name: "ContratsSousTraitant",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    Numero = table.Column<string>(type: "nvarchar(20)", maxLength: 20, nullable: false),
                    SousTraitantId = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    ChantierId = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    Objet = table.Column<string>(type: "nvarchar(500)", maxLength: 500, nullable: false),
                    Statut = table.Column<int>(type: "int", nullable: false),
                    DateDebut = table.Column<DateTime>(type: "datetime2", nullable: false),
                    DateFin = table.Column<DateTime>(type: "datetime2", nullable: true),
                    MontantContrat = table.Column<decimal>(type: "decimal(18,2)", nullable: false),
                    MontantPaye = table.Column<decimal>(type: "decimal(18,2)", nullable: false),
                    TauxRetenueGarantie = table.Column<decimal>(type: "decimal(5,2)", nullable: false),
                    PourcentageAvancement = table.Column<decimal>(type: "decimal(5,2)", nullable: false),
                    ConditionsParticulieres = table.Column<string>(type: "nvarchar(4000)", maxLength: 4000, nullable: true),
                    Notes = table.Column<string>(type: "nvarchar(1000)", maxLength: 1000, nullable: true),
                    DateCreation = table.Column<DateTime>(type: "datetime2", nullable: false, defaultValueSql: "GETUTCDATE()"),
                    DateModification = table.Column<DateTime>(type: "datetime2", nullable: true),
                    CreeLe = table.Column<DateTime>(type: "datetime2", nullable: false),
                    CreePar = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    ModifieLe = table.Column<DateTime>(type: "datetime2", nullable: true),
                    ModifiePar = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    EstSupprime = table.Column<bool>(type: "bit", nullable: false),
                    SupprimeLe = table.Column<DateTime>(type: "datetime2", nullable: true),
                    SupprimePar = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    RowVersion = table.Column<byte[]>(type: "rowversion", rowVersion: true, nullable: true),
                    EntrepriseId = table.Column<Guid>(type: "uniqueidentifier", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_ContratsSousTraitant", x => x.Id);
                    table.ForeignKey(
                        name: "FK_ContratsSousTraitant_Chantiers_ChantierId",
                        column: x => x.ChantierId,
                        principalTable: "Chantiers",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Restrict);
                    table.ForeignKey(
                        name: "FK_ContratsSousTraitant_Entreprises_EntrepriseId",
                        column: x => x.EntrepriseId,
                        principalTable: "Entreprises",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Restrict);
                    table.ForeignKey(
                        name: "FK_ContratsSousTraitant_SousTraitants_SousTraitantId",
                        column: x => x.SousTraitantId,
                        principalTable: "SousTraitants",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Restrict);
                });

            migrationBuilder.CreateTable(
                name: "DepensesChantier",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    Code = table.Column<string>(type: "nvarchar(20)", maxLength: 20, nullable: false),
                    ChantierId = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    Categorie = table.Column<int>(type: "int", nullable: false),
                    Description = table.Column<string>(type: "nvarchar(500)", maxLength: 500, nullable: false),
                    Montant = table.Column<decimal>(type: "decimal(18,2)", nullable: false),
                    DateDepense = table.Column<DateTime>(type: "datetime2", nullable: false),
                    Beneficiaire = table.Column<string>(type: "nvarchar(200)", maxLength: 200, nullable: true),
                    Reference = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: true),
                    ModePaiement = table.Column<int>(type: "int", nullable: false),
                    EstValidee = table.Column<bool>(type: "bit", nullable: false),
                    ValideeParId = table.Column<Guid>(type: "uniqueidentifier", nullable: true),
                    PieceJointeUrl = table.Column<string>(type: "nvarchar(500)", maxLength: 500, nullable: true),
                    DateCreation = table.Column<DateTime>(type: "datetime2", nullable: false, defaultValueSql: "GETUTCDATE()"),
                    DateModification = table.Column<DateTime>(type: "datetime2", nullable: true),
                    CreeLe = table.Column<DateTime>(type: "datetime2", nullable: false),
                    CreePar = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    ModifieLe = table.Column<DateTime>(type: "datetime2", nullable: true),
                    ModifiePar = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    EstSupprime = table.Column<bool>(type: "bit", nullable: false),
                    SupprimeLe = table.Column<DateTime>(type: "datetime2", nullable: true),
                    SupprimePar = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    RowVersion = table.Column<byte[]>(type: "rowversion", rowVersion: true, nullable: true),
                    EntrepriseId = table.Column<Guid>(type: "uniqueidentifier", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_DepensesChantier", x => x.Id);
                    table.ForeignKey(
                        name: "FK_DepensesChantier_Chantiers_ChantierId",
                        column: x => x.ChantierId,
                        principalTable: "Chantiers",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                    table.ForeignKey(
                        name: "FK_DepensesChantier_Entreprises_EntrepriseId",
                        column: x => x.EntrepriseId,
                        principalTable: "Entreprises",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Restrict);
                });

            migrationBuilder.CreateTable(
                name: "Devis",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    Numero = table.Column<string>(type: "nvarchar(20)", maxLength: 20, nullable: false),
                    Objet = table.Column<string>(type: "nvarchar(300)", maxLength: 300, nullable: false),
                    Description = table.Column<string>(type: "nvarchar(2000)", maxLength: 2000, nullable: true),
                    Type = table.Column<int>(type: "int", nullable: false),
                    Statut = table.Column<int>(type: "int", nullable: false),
                    DateDevis = table.Column<DateTime>(type: "datetime2", nullable: false),
                    DateValidite = table.Column<DateTime>(type: "datetime2", nullable: true),
                    DelaiValiditeJours = table.Column<int>(type: "int", nullable: false),
                    MontantHT = table.Column<decimal>(type: "decimal(18,2)", nullable: false),
                    TauxTVA = table.Column<decimal>(type: "decimal(5,2)", nullable: false),
                    MontantTVA = table.Column<decimal>(type: "decimal(18,2)", nullable: false),
                    MontantTTC = table.Column<decimal>(type: "decimal(18,2)", nullable: false),
                    TauxRemise = table.Column<decimal>(type: "decimal(5,2)", nullable: false),
                    MontantRemise = table.Column<decimal>(type: "decimal(18,2)", nullable: false),
                    DelaiExecutionJours = table.Column<int>(type: "int", nullable: true),
                    ConditionsPaiement = table.Column<string>(type: "nvarchar(200)", maxLength: 200, nullable: true),
                    NumeroRevision = table.Column<int>(type: "int", nullable: false),
                    Notes = table.Column<string>(type: "nvarchar(4000)", maxLength: 4000, nullable: true),
                    ConditionsParticulieres = table.Column<string>(type: "nvarchar(4000)", maxLength: 4000, nullable: true),
                    ClientId = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    ChantierId = table.Column<Guid>(type: "uniqueidentifier", nullable: true),
                    ValideParId = table.Column<Guid>(type: "uniqueidentifier", nullable: true),
                    DateValidation = table.Column<DateTime>(type: "datetime2", nullable: true),
                    DateCreation = table.Column<DateTime>(type: "datetime2", nullable: false, defaultValueSql: "GETUTCDATE()"),
                    DateModification = table.Column<DateTime>(type: "datetime2", nullable: true),
                    CreeLe = table.Column<DateTime>(type: "datetime2", nullable: false),
                    CreePar = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    ModifieLe = table.Column<DateTime>(type: "datetime2", nullable: true),
                    ModifiePar = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    EstSupprime = table.Column<bool>(type: "bit", nullable: false),
                    SupprimeLe = table.Column<DateTime>(type: "datetime2", nullable: true),
                    SupprimePar = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    RowVersion = table.Column<byte[]>(type: "rowversion", rowVersion: true, nullable: true),
                    EntrepriseId = table.Column<Guid>(type: "uniqueidentifier", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Devis", x => x.Id);
                    table.ForeignKey(
                        name: "FK_Devis_Chantiers_ChantierId",
                        column: x => x.ChantierId,
                        principalTable: "Chantiers",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Restrict);
                    table.ForeignKey(
                        name: "FK_Devis_Clients_ClientId",
                        column: x => x.ClientId,
                        principalTable: "Clients",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Restrict);
                    table.ForeignKey(
                        name: "FK_Devis_Entreprises_EntrepriseId",
                        column: x => x.EntrepriseId,
                        principalTable: "Entreprises",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Restrict);
                });

            migrationBuilder.CreateTable(
                name: "JournauxChantier",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    ChantierId = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    DateJournal = table.Column<DateTime>(type: "datetime2", nullable: false),
                    Meteo = table.Column<string>(type: "nvarchar(50)", maxLength: 50, nullable: true),
                    Temperature = table.Column<decimal>(type: "decimal(5,1)", nullable: true),
                    NombreOuvriers = table.Column<int>(type: "int", nullable: false),
                    NombreCadres = table.Column<int>(type: "int", nullable: false),
                    NombreSousTraitants = table.Column<int>(type: "int", nullable: false),
                    HeuresTravaillees = table.Column<decimal>(type: "decimal(6,2)", nullable: false),
                    HeuresArret = table.Column<decimal>(type: "decimal(6,2)", nullable: true),
                    MotifArret = table.Column<string>(type: "nvarchar(500)", maxLength: 500, nullable: true),
                    TravauxRealises = table.Column<string>(type: "nvarchar(4000)", maxLength: 4000, nullable: false),
                    MateriauxUtilises = table.Column<string>(type: "nvarchar(2000)", maxLength: 2000, nullable: true),
                    Observations = table.Column<string>(type: "nvarchar(2000)", maxLength: 2000, nullable: true),
                    ProblemesSecurity = table.Column<string>(type: "nvarchar(2000)", maxLength: 2000, nullable: true),
                    Incidents = table.Column<string>(type: "nvarchar(2000)", maxLength: 2000, nullable: true),
                    Visiteurs = table.Column<string>(type: "nvarchar(1000)", maxLength: 1000, nullable: true),
                    RedacteurId = table.Column<Guid>(type: "uniqueidentifier", nullable: true),
                    DateCreation = table.Column<DateTime>(type: "datetime2", nullable: false, defaultValueSql: "GETUTCDATE()"),
                    DateModification = table.Column<DateTime>(type: "datetime2", nullable: true),
                    CreeLe = table.Column<DateTime>(type: "datetime2", nullable: false),
                    CreePar = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    ModifieLe = table.Column<DateTime>(type: "datetime2", nullable: true),
                    ModifiePar = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    EstSupprime = table.Column<bool>(type: "bit", nullable: false),
                    SupprimeLe = table.Column<DateTime>(type: "datetime2", nullable: true),
                    SupprimePar = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    RowVersion = table.Column<byte[]>(type: "rowversion", rowVersion: true, nullable: true),
                    EntrepriseId = table.Column<Guid>(type: "uniqueidentifier", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_JournauxChantier", x => x.Id);
                    table.ForeignKey(
                        name: "FK_JournauxChantier_Chantiers_ChantierId",
                        column: x => x.ChantierId,
                        principalTable: "Chantiers",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                    table.ForeignKey(
                        name: "FK_JournauxChantier_Employes_RedacteurId",
                        column: x => x.RedacteurId,
                        principalTable: "Employes",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Restrict);
                    table.ForeignKey(
                        name: "FK_JournauxChantier_Entreprises_EntrepriseId",
                        column: x => x.EntrepriseId,
                        principalTable: "Entreprises",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Restrict);
                });

            migrationBuilder.CreateTable(
                name: "PhasesChantier",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    ChantierId = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    Phase = table.Column<int>(type: "int", nullable: false),
                    Libelle = table.Column<string>(type: "nvarchar(200)", maxLength: 200, nullable: false),
                    Ordre = table.Column<int>(type: "int", nullable: false),
                    DateDebutPrevue = table.Column<DateTime>(type: "datetime2", nullable: true),
                    DateFinPrevue = table.Column<DateTime>(type: "datetime2", nullable: true),
                    DateDebutReelle = table.Column<DateTime>(type: "datetime2", nullable: true),
                    DateFinReelle = table.Column<DateTime>(type: "datetime2", nullable: true),
                    PourcentageAvancement = table.Column<decimal>(type: "decimal(5,2)", nullable: false),
                    BudgetAlloue = table.Column<decimal>(type: "decimal(18,2)", nullable: false),
                    Notes = table.Column<string>(type: "nvarchar(1000)", maxLength: 1000, nullable: true),
                    DateCreation = table.Column<DateTime>(type: "datetime2", nullable: false, defaultValueSql: "GETUTCDATE()"),
                    DateModification = table.Column<DateTime>(type: "datetime2", nullable: true),
                    CreeLe = table.Column<DateTime>(type: "datetime2", nullable: false),
                    CreePar = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    ModifieLe = table.Column<DateTime>(type: "datetime2", nullable: true),
                    ModifiePar = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    EstSupprime = table.Column<bool>(type: "bit", nullable: false),
                    SupprimeLe = table.Column<DateTime>(type: "datetime2", nullable: true),
                    SupprimePar = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    RowVersion = table.Column<byte[]>(type: "rowversion", rowVersion: true, nullable: true),
                    EntrepriseId = table.Column<Guid>(type: "uniqueidentifier", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_PhasesChantier", x => x.Id);
                    table.ForeignKey(
                        name: "FK_PhasesChantier_Chantiers_ChantierId",
                        column: x => x.ChantierId,
                        principalTable: "Chantiers",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                    table.ForeignKey(
                        name: "FK_PhasesChantier_Entreprises_EntrepriseId",
                        column: x => x.EntrepriseId,
                        principalTable: "Entreprises",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Restrict);
                });

            migrationBuilder.CreateTable(
                name: "Pointages",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    EmployeId = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    DatePointage = table.Column<DateTime>(type: "datetime2", nullable: false),
                    Statut = table.Column<int>(type: "int", nullable: false),
                    HeureArrivee = table.Column<TimeSpan>(type: "time", nullable: true),
                    HeureDepart = table.Column<TimeSpan>(type: "time", nullable: true),
                    HeuresNormales = table.Column<decimal>(type: "decimal(6,2)", nullable: false),
                    HeuresSupplementaires = table.Column<decimal>(type: "decimal(6,2)", nullable: false),
                    HeuresNuit = table.Column<decimal>(type: "decimal(6,2)", nullable: false),
                    Observations = table.Column<string>(type: "nvarchar(500)", maxLength: 500, nullable: true),
                    ChantierId = table.Column<Guid>(type: "uniqueidentifier", nullable: true),
                    EstValide = table.Column<bool>(type: "bit", nullable: false),
                    ValideParId = table.Column<Guid>(type: "uniqueidentifier", nullable: true),
                    DateCreation = table.Column<DateTime>(type: "datetime2", nullable: false, defaultValueSql: "GETUTCDATE()"),
                    DateModification = table.Column<DateTime>(type: "datetime2", nullable: true),
                    CreeLe = table.Column<DateTime>(type: "datetime2", nullable: false),
                    CreePar = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    ModifieLe = table.Column<DateTime>(type: "datetime2", nullable: true),
                    ModifiePar = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    EstSupprime = table.Column<bool>(type: "bit", nullable: false),
                    SupprimeLe = table.Column<DateTime>(type: "datetime2", nullable: true),
                    SupprimePar = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    RowVersion = table.Column<byte[]>(type: "rowversion", rowVersion: true, nullable: true),
                    EntrepriseId = table.Column<Guid>(type: "uniqueidentifier", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Pointages", x => x.Id);
                    table.ForeignKey(
                        name: "FK_Pointages_Chantiers_ChantierId",
                        column: x => x.ChantierId,
                        principalTable: "Chantiers",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Restrict);
                    table.ForeignKey(
                        name: "FK_Pointages_Employes_EmployeId",
                        column: x => x.EmployeId,
                        principalTable: "Employes",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                    table.ForeignKey(
                        name: "FK_Pointages_Entreprises_EntrepriseId",
                        column: x => x.EntrepriseId,
                        principalTable: "Entreprises",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Restrict);
                });

            migrationBuilder.CreateTable(
                name: "TransactionsFinancieres",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    Code = table.Column<string>(type: "nvarchar(20)", maxLength: 20, nullable: false),
                    Type = table.Column<int>(type: "int", nullable: false),
                    Categorie = table.Column<int>(type: "int", nullable: true),
                    Description = table.Column<string>(type: "nvarchar(500)", maxLength: 500, nullable: false),
                    Montant = table.Column<decimal>(type: "decimal(18,2)", nullable: false),
                    DateTransaction = table.Column<DateTime>(type: "datetime2", nullable: false),
                    Reference = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: true),
                    ModePaiement = table.Column<int>(type: "int", nullable: false),
                    Beneficiaire = table.Column<string>(type: "nvarchar(200)", maxLength: 200, nullable: true),
                    CompteBancaireId = table.Column<Guid>(type: "uniqueidentifier", nullable: true),
                    ChantierId = table.Column<Guid>(type: "uniqueidentifier", nullable: true),
                    FactureId = table.Column<Guid>(type: "uniqueidentifier", nullable: true),
                    BonCommandeId = table.Column<Guid>(type: "uniqueidentifier", nullable: true),
                    EstValidee = table.Column<bool>(type: "bit", nullable: false),
                    PieceJointeUrl = table.Column<string>(type: "nvarchar(500)", maxLength: 500, nullable: true),
                    DateCreation = table.Column<DateTime>(type: "datetime2", nullable: false, defaultValueSql: "GETUTCDATE()"),
                    DateModification = table.Column<DateTime>(type: "datetime2", nullable: true),
                    CreeLe = table.Column<DateTime>(type: "datetime2", nullable: false),
                    CreePar = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    ModifieLe = table.Column<DateTime>(type: "datetime2", nullable: true),
                    ModifiePar = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    EstSupprime = table.Column<bool>(type: "bit", nullable: false),
                    SupprimeLe = table.Column<DateTime>(type: "datetime2", nullable: true),
                    SupprimePar = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    RowVersion = table.Column<byte[]>(type: "rowversion", rowVersion: true, nullable: true),
                    EntrepriseId = table.Column<Guid>(type: "uniqueidentifier", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_TransactionsFinancieres", x => x.Id);
                    table.ForeignKey(
                        name: "FK_TransactionsFinancieres_Chantiers_ChantierId",
                        column: x => x.ChantierId,
                        principalTable: "Chantiers",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Restrict);
                    table.ForeignKey(
                        name: "FK_TransactionsFinancieres_ComptesBancaires_CompteBancaireId",
                        column: x => x.CompteBancaireId,
                        principalTable: "ComptesBancaires",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Restrict);
                    table.ForeignKey(
                        name: "FK_TransactionsFinancieres_Entreprises_EntrepriseId",
                        column: x => x.EntrepriseId,
                        principalTable: "Entreprises",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Restrict);
                });

            migrationBuilder.CreateTable(
                name: "DocumentsChantier",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    Nom = table.Column<string>(type: "nvarchar(200)", maxLength: 200, nullable: false),
                    Description = table.Column<string>(type: "nvarchar(500)", maxLength: 500, nullable: true),
                    Type = table.Column<int>(type: "int", nullable: false),
                    CheminFichier = table.Column<string>(type: "nvarchar(1000)", maxLength: 1000, nullable: false),
                    Extension = table.Column<string>(type: "nvarchar(20)", maxLength: 20, nullable: true),
                    TailleFichier = table.Column<long>(type: "bigint", nullable: false),
                    TypeMIME = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: true),
                    Version = table.Column<int>(type: "int", nullable: false),
                    ChantierId = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    UploadParId = table.Column<Guid>(type: "uniqueidentifier", nullable: true),
                    DateCreation = table.Column<DateTime>(type: "datetime2", nullable: false, defaultValueSql: "GETUTCDATE()"),
                    DateModification = table.Column<DateTime>(type: "datetime2", nullable: true),
                    CreeLe = table.Column<DateTime>(type: "datetime2", nullable: false),
                    CreePar = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    ModifieLe = table.Column<DateTime>(type: "datetime2", nullable: true),
                    ModifiePar = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    EstSupprime = table.Column<bool>(type: "bit", nullable: false),
                    SupprimeLe = table.Column<DateTime>(type: "datetime2", nullable: true),
                    SupprimePar = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    RowVersion = table.Column<byte[]>(type: "rowversion", rowVersion: true, nullable: true),
                    EntrepriseId = table.Column<Guid>(type: "uniqueidentifier", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_DocumentsChantier", x => x.Id);
                    table.ForeignKey(
                        name: "FK_DocumentsChantier_Chantiers_ChantierId",
                        column: x => x.ChantierId,
                        principalTable: "Chantiers",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                    table.ForeignKey(
                        name: "FK_DocumentsChantier_Entreprises_EntrepriseId",
                        column: x => x.EntrepriseId,
                        principalTable: "Entreprises",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Restrict);
                    table.ForeignKey(
                        name: "FK_DocumentsChantier_Utilisateurs_UploadParId",
                        column: x => x.UploadParId,
                        principalTable: "Utilisateurs",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Restrict);
                });

            migrationBuilder.CreateTable(
                name: "Notifications",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    Titre = table.Column<string>(type: "nvarchar(200)", maxLength: 200, nullable: false),
                    Message = table.Column<string>(type: "nvarchar(1000)", maxLength: 1000, nullable: false),
                    Type = table.Column<int>(type: "int", nullable: false),
                    Canal = table.Column<int>(type: "int", nullable: false),
                    EstLue = table.Column<bool>(type: "bit", nullable: false),
                    LueLe = table.Column<DateTime>(type: "datetime2", nullable: true),
                    LienAction = table.Column<string>(type: "nvarchar(200)", maxLength: 200, nullable: true),
                    UtilisateurId = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    EntrepriseId = table.Column<Guid>(type: "uniqueidentifier", nullable: true),
                    DateCreation = table.Column<DateTime>(type: "datetime2", nullable: false, defaultValueSql: "GETUTCDATE()"),
                    DateModification = table.Column<DateTime>(type: "datetime2", nullable: true),
                    CreeLe = table.Column<DateTime>(type: "datetime2", nullable: false),
                    CreePar = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    ModifieLe = table.Column<DateTime>(type: "datetime2", nullable: true),
                    ModifiePar = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    EstSupprime = table.Column<bool>(type: "bit", nullable: false),
                    SupprimeLe = table.Column<DateTime>(type: "datetime2", nullable: true),
                    SupprimePar = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    RowVersion = table.Column<byte[]>(type: "rowversion", rowVersion: true, nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Notifications", x => x.Id);
                    table.ForeignKey(
                        name: "FK_Notifications_Utilisateurs_UtilisateurId",
                        column: x => x.UtilisateurId,
                        principalTable: "Utilisateurs",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateTable(
                name: "PermissionsUtilisateur",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    UtilisateurId = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    Module = table.Column<int>(type: "int", nullable: false),
                    Permission = table.Column<int>(type: "int", nullable: false),
                    EstAutorise = table.Column<bool>(type: "bit", nullable: false),
                    DateCreation = table.Column<DateTime>(type: "datetime2", nullable: false, defaultValueSql: "GETUTCDATE()"),
                    DateModification = table.Column<DateTime>(type: "datetime2", nullable: true),
                    CreeLe = table.Column<DateTime>(type: "datetime2", nullable: false),
                    CreePar = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    ModifieLe = table.Column<DateTime>(type: "datetime2", nullable: true),
                    ModifiePar = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    EstSupprime = table.Column<bool>(type: "bit", nullable: false),
                    SupprimeLe = table.Column<DateTime>(type: "datetime2", nullable: true),
                    SupprimePar = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    RowVersion = table.Column<byte[]>(type: "rowversion", rowVersion: true, nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_PermissionsUtilisateur", x => x.Id);
                    table.ForeignKey(
                        name: "FK_PermissionsUtilisateur_Utilisateurs_UtilisateurId",
                        column: x => x.UtilisateurId,
                        principalTable: "Utilisateurs",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateTable(
                name: "RefreshTokens",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    Token = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    ExpirationDate = table.Column<DateTime>(type: "datetime2", nullable: false),
                    CreeLe = table.Column<DateTime>(type: "datetime2", nullable: false),
                    RevoqueLe = table.Column<DateTime>(type: "datetime2", nullable: true),
                    AdresseIP = table.Column<string>(type: "nvarchar(50)", maxLength: 50, nullable: true),
                    UserAgent = table.Column<string>(type: "nvarchar(500)", maxLength: 500, nullable: true),
                    UtilisateurId = table.Column<Guid>(type: "uniqueidentifier", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_RefreshTokens", x => x.Id);
                    table.ForeignKey(
                        name: "FK_RefreshTokens_Utilisateurs_UtilisateurId",
                        column: x => x.UtilisateurId,
                        principalTable: "Utilisateurs",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateTable(
                name: "AffectationsEquipement",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    EquipementId = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    ChantierId = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    DateDebut = table.Column<DateTime>(type: "datetime2", nullable: false),
                    DateFin = table.Column<DateTime>(type: "datetime2", nullable: true),
                    HeuresUtilisees = table.Column<decimal>(type: "decimal(10,2)", nullable: true),
                    CoutTotal = table.Column<decimal>(type: "decimal(18,2)", nullable: true),
                    Notes = table.Column<string>(type: "nvarchar(500)", maxLength: 500, nullable: true),
                    EstActif = table.Column<bool>(type: "bit", nullable: false),
                    DateCreation = table.Column<DateTime>(type: "datetime2", nullable: false, defaultValueSql: "GETUTCDATE()"),
                    DateModification = table.Column<DateTime>(type: "datetime2", nullable: true),
                    CreeLe = table.Column<DateTime>(type: "datetime2", nullable: false),
                    CreePar = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    ModifieLe = table.Column<DateTime>(type: "datetime2", nullable: true),
                    ModifiePar = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    EstSupprime = table.Column<bool>(type: "bit", nullable: false),
                    SupprimeLe = table.Column<DateTime>(type: "datetime2", nullable: true),
                    SupprimePar = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    RowVersion = table.Column<byte[]>(type: "rowversion", rowVersion: true, nullable: true),
                    EntrepriseId = table.Column<Guid>(type: "uniqueidentifier", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_AffectationsEquipement", x => x.Id);
                    table.ForeignKey(
                        name: "FK_AffectationsEquipement_Chantiers_ChantierId",
                        column: x => x.ChantierId,
                        principalTable: "Chantiers",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Restrict);
                    table.ForeignKey(
                        name: "FK_AffectationsEquipement_Entreprises_EntrepriseId",
                        column: x => x.EntrepriseId,
                        principalTable: "Entreprises",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Restrict);
                    table.ForeignKey(
                        name: "FK_AffectationsEquipement_Equipements_EquipementId",
                        column: x => x.EquipementId,
                        principalTable: "Equipements",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateTable(
                name: "MaintenancesEquipement",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    Code = table.Column<string>(type: "nvarchar(20)", maxLength: 20, nullable: false),
                    EquipementId = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    TypeMaintenance = table.Column<string>(type: "nvarchar(50)", maxLength: 50, nullable: false),
                    Description = table.Column<string>(type: "nvarchar(500)", maxLength: 500, nullable: false),
                    DateDebut = table.Column<DateTime>(type: "datetime2", nullable: false),
                    DateFin = table.Column<DateTime>(type: "datetime2", nullable: true),
                    Cout = table.Column<decimal>(type: "decimal(18,2)", nullable: false),
                    Prestataire = table.Column<string>(type: "nvarchar(200)", maxLength: 200, nullable: true),
                    Observations = table.Column<string>(type: "nvarchar(1000)", maxLength: 1000, nullable: true),
                    EstTerminee = table.Column<bool>(type: "bit", nullable: false),
                    DateCreation = table.Column<DateTime>(type: "datetime2", nullable: false, defaultValueSql: "GETUTCDATE()"),
                    DateModification = table.Column<DateTime>(type: "datetime2", nullable: true),
                    CreeLe = table.Column<DateTime>(type: "datetime2", nullable: false),
                    CreePar = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    ModifieLe = table.Column<DateTime>(type: "datetime2", nullable: true),
                    ModifiePar = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    EstSupprime = table.Column<bool>(type: "bit", nullable: false),
                    SupprimeLe = table.Column<DateTime>(type: "datetime2", nullable: true),
                    SupprimePar = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    RowVersion = table.Column<byte[]>(type: "rowversion", rowVersion: true, nullable: true),
                    EntrepriseId = table.Column<Guid>(type: "uniqueidentifier", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_MaintenancesEquipement", x => x.Id);
                    table.ForeignKey(
                        name: "FK_MaintenancesEquipement_Entreprises_EntrepriseId",
                        column: x => x.EntrepriseId,
                        principalTable: "Entreprises",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Restrict);
                    table.ForeignKey(
                        name: "FK_MaintenancesEquipement_Equipements_EquipementId",
                        column: x => x.EquipementId,
                        principalTable: "Equipements",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateTable(
                name: "BonsReception",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    Numero = table.Column<string>(type: "nvarchar(20)", maxLength: 20, nullable: false),
                    BonCommandeId = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    DateReception = table.Column<DateTime>(type: "datetime2", nullable: false),
                    NomLivreur = table.Column<string>(type: "nvarchar(200)", maxLength: 200, nullable: true),
                    NumeroLivraison = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: true),
                    Observations = table.Column<string>(type: "nvarchar(1000)", maxLength: 1000, nullable: true),
                    ReceptionConforme = table.Column<bool>(type: "bit", nullable: false),
                    RecuParId = table.Column<Guid>(type: "uniqueidentifier", nullable: true),
                    DateCreation = table.Column<DateTime>(type: "datetime2", nullable: false, defaultValueSql: "GETUTCDATE()"),
                    DateModification = table.Column<DateTime>(type: "datetime2", nullable: true),
                    CreeLe = table.Column<DateTime>(type: "datetime2", nullable: false),
                    CreePar = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    ModifieLe = table.Column<DateTime>(type: "datetime2", nullable: true),
                    ModifiePar = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    EstSupprime = table.Column<bool>(type: "bit", nullable: false),
                    SupprimeLe = table.Column<DateTime>(type: "datetime2", nullable: true),
                    SupprimePar = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    RowVersion = table.Column<byte[]>(type: "rowversion", rowVersion: true, nullable: true),
                    EntrepriseId = table.Column<Guid>(type: "uniqueidentifier", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_BonsReception", x => x.Id);
                    table.ForeignKey(
                        name: "FK_BonsReception_BonsCommande_BonCommandeId",
                        column: x => x.BonCommandeId,
                        principalTable: "BonsCommande",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                    table.ForeignKey(
                        name: "FK_BonsReception_Entreprises_EntrepriseId",
                        column: x => x.EntrepriseId,
                        principalTable: "Entreprises",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Restrict);
                    table.ForeignKey(
                        name: "FK_BonsReception_Utilisateurs_RecuParId",
                        column: x => x.RecuParId,
                        principalTable: "Utilisateurs",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Restrict);
                });

            migrationBuilder.CreateTable(
                name: "LignesBonCommande",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    BonCommandeId = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    MateriauId = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    NumeroLigne = table.Column<int>(type: "int", nullable: false),
                    QuantiteCommandee = table.Column<decimal>(type: "decimal(18,4)", nullable: false),
                    QuantiteRecue = table.Column<decimal>(type: "decimal(18,4)", nullable: false),
                    PrixUnitaire = table.Column<decimal>(type: "decimal(18,2)", nullable: false),
                    MontantHT = table.Column<decimal>(type: "decimal(18,2)", nullable: false),
                    DateCreation = table.Column<DateTime>(type: "datetime2", nullable: false, defaultValueSql: "GETUTCDATE()"),
                    DateModification = table.Column<DateTime>(type: "datetime2", nullable: true),
                    CreeLe = table.Column<DateTime>(type: "datetime2", nullable: false),
                    CreePar = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    ModifieLe = table.Column<DateTime>(type: "datetime2", nullable: true),
                    ModifiePar = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    EstSupprime = table.Column<bool>(type: "bit", nullable: false),
                    SupprimeLe = table.Column<DateTime>(type: "datetime2", nullable: true),
                    SupprimePar = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    RowVersion = table.Column<byte[]>(type: "rowversion", rowVersion: true, nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_LignesBonCommande", x => x.Id);
                    table.ForeignKey(
                        name: "FK_LignesBonCommande_BonsCommande_BonCommandeId",
                        column: x => x.BonCommandeId,
                        principalTable: "BonsCommande",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                    table.ForeignKey(
                        name: "FK_LignesBonCommande_Materiaux_MateriauId",
                        column: x => x.MateriauId,
                        principalTable: "Materiaux",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Restrict);
                });

            migrationBuilder.CreateTable(
                name: "MouvementsStock",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    Code = table.Column<string>(type: "nvarchar(20)", maxLength: 20, nullable: false),
                    MateriauxId = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    TypeMouvement = table.Column<int>(type: "int", nullable: false),
                    Quantite = table.Column<decimal>(type: "decimal(18,4)", nullable: false),
                    PrixUnitaire = table.Column<decimal>(type: "decimal(18,2)", nullable: true),
                    MontantTotal = table.Column<decimal>(type: "decimal(18,2)", nullable: true),
                    StockAvant = table.Column<decimal>(type: "decimal(18,4)", nullable: false),
                    StockApres = table.Column<decimal>(type: "decimal(18,4)", nullable: false),
                    DateMouvement = table.Column<DateTime>(type: "datetime2", nullable: false),
                    Motif = table.Column<string>(type: "nvarchar(500)", maxLength: 500, nullable: true),
                    ReferenceDocument = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: true),
                    ChantierId = table.Column<Guid>(type: "uniqueidentifier", nullable: true),
                    BonCommandeId = table.Column<Guid>(type: "uniqueidentifier", nullable: true),
                    EffectueParId = table.Column<Guid>(type: "uniqueidentifier", nullable: true),
                    DateCreation = table.Column<DateTime>(type: "datetime2", nullable: false, defaultValueSql: "GETUTCDATE()"),
                    DateModification = table.Column<DateTime>(type: "datetime2", nullable: true),
                    CreeLe = table.Column<DateTime>(type: "datetime2", nullable: false),
                    CreePar = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    ModifieLe = table.Column<DateTime>(type: "datetime2", nullable: true),
                    ModifiePar = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    EstSupprime = table.Column<bool>(type: "bit", nullable: false),
                    SupprimeLe = table.Column<DateTime>(type: "datetime2", nullable: true),
                    SupprimePar = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    RowVersion = table.Column<byte[]>(type: "rowversion", rowVersion: true, nullable: true),
                    EntrepriseId = table.Column<Guid>(type: "uniqueidentifier", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_MouvementsStock", x => x.Id);
                    table.ForeignKey(
                        name: "FK_MouvementsStock_BonsCommande_BonCommandeId",
                        column: x => x.BonCommandeId,
                        principalTable: "BonsCommande",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Restrict);
                    table.ForeignKey(
                        name: "FK_MouvementsStock_Chantiers_ChantierId",
                        column: x => x.ChantierId,
                        principalTable: "Chantiers",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Restrict);
                    table.ForeignKey(
                        name: "FK_MouvementsStock_Entreprises_EntrepriseId",
                        column: x => x.EntrepriseId,
                        principalTable: "Entreprises",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Restrict);
                    table.ForeignKey(
                        name: "FK_MouvementsStock_Materiaux_MateriauxId",
                        column: x => x.MateriauxId,
                        principalTable: "Materiaux",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Restrict);
                    table.ForeignKey(
                        name: "FK_MouvementsStock_Utilisateurs_EffectueParId",
                        column: x => x.EffectueParId,
                        principalTable: "Utilisateurs",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Restrict);
                });

            migrationBuilder.CreateTable(
                name: "Factures",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    Numero = table.Column<string>(type: "nvarchar(20)", maxLength: 20, nullable: false),
                    Objet = table.Column<string>(type: "nvarchar(300)", maxLength: 300, nullable: false),
                    Type = table.Column<int>(type: "int", nullable: false),
                    Statut = table.Column<int>(type: "int", nullable: false),
                    DateFacture = table.Column<DateTime>(type: "datetime2", nullable: false),
                    DateEcheance = table.Column<DateTime>(type: "datetime2", nullable: false),
                    NumeroSituation = table.Column<int>(type: "int", nullable: true),
                    MontantHT = table.Column<decimal>(type: "decimal(18,2)", nullable: false),
                    TauxTVA = table.Column<decimal>(type: "decimal(5,2)", nullable: false),
                    MontantTVA = table.Column<decimal>(type: "decimal(18,2)", nullable: false),
                    MontantTTC = table.Column<decimal>(type: "decimal(18,2)", nullable: false),
                    TauxRetenueGarantie = table.Column<decimal>(type: "decimal(5,2)", nullable: false),
                    MontantRetenueGarantie = table.Column<decimal>(type: "decimal(18,2)", nullable: false),
                    MontantNetAPayer = table.Column<decimal>(type: "decimal(18,2)", nullable: false),
                    MontantPaye = table.Column<decimal>(type: "decimal(18,2)", nullable: false),
                    ResteAPayer = table.Column<decimal>(type: "decimal(18,2)", nullable: false),
                    Notes = table.Column<string>(type: "nvarchar(4000)", maxLength: 4000, nullable: true),
                    MontantPenalites = table.Column<decimal>(type: "decimal(18,2)", nullable: false),
                    ClientId = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    ChantierId = table.Column<Guid>(type: "uniqueidentifier", nullable: true),
                    DevisId = table.Column<Guid>(type: "uniqueidentifier", nullable: true),
                    DateCreation = table.Column<DateTime>(type: "datetime2", nullable: false, defaultValueSql: "GETUTCDATE()"),
                    DateModification = table.Column<DateTime>(type: "datetime2", nullable: true),
                    CreeLe = table.Column<DateTime>(type: "datetime2", nullable: false),
                    CreePar = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    ModifieLe = table.Column<DateTime>(type: "datetime2", nullable: true),
                    ModifiePar = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    EstSupprime = table.Column<bool>(type: "bit", nullable: false),
                    SupprimeLe = table.Column<DateTime>(type: "datetime2", nullable: true),
                    SupprimePar = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    RowVersion = table.Column<byte[]>(type: "rowversion", rowVersion: true, nullable: true),
                    EntrepriseId = table.Column<Guid>(type: "uniqueidentifier", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Factures", x => x.Id);
                    table.ForeignKey(
                        name: "FK_Factures_Chantiers_ChantierId",
                        column: x => x.ChantierId,
                        principalTable: "Chantiers",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Restrict);
                    table.ForeignKey(
                        name: "FK_Factures_Clients_ClientId",
                        column: x => x.ClientId,
                        principalTable: "Clients",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Restrict);
                    table.ForeignKey(
                        name: "FK_Factures_Devis_DevisId",
                        column: x => x.DevisId,
                        principalTable: "Devis",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Restrict);
                    table.ForeignKey(
                        name: "FK_Factures_Entreprises_EntrepriseId",
                        column: x => x.EntrepriseId,
                        principalTable: "Entreprises",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Restrict);
                });

            migrationBuilder.CreateTable(
                name: "LignesDevis",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    DevisId = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    NumeroLigne = table.Column<int>(type: "int", nullable: false),
                    CodeArticle = table.Column<string>(type: "nvarchar(20)", maxLength: 20, nullable: true),
                    Designation = table.Column<string>(type: "nvarchar(500)", maxLength: 500, nullable: false),
                    Description = table.Column<string>(type: "nvarchar(2000)", maxLength: 2000, nullable: true),
                    Unite = table.Column<string>(type: "nvarchar(20)", maxLength: 20, nullable: true),
                    Quantite = table.Column<decimal>(type: "decimal(18,4)", nullable: false),
                    PrixUnitaire = table.Column<decimal>(type: "decimal(18,2)", nullable: false),
                    MontantHT = table.Column<decimal>(type: "decimal(18,2)", nullable: false),
                    Lot = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: true),
                    SousLot = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: true),
                    OrdreAffichage = table.Column<int>(type: "int", nullable: false),
                    EstTitre = table.Column<bool>(type: "bit", nullable: false),
                    EstSousTotal = table.Column<bool>(type: "bit", nullable: false),
                    DateCreation = table.Column<DateTime>(type: "datetime2", nullable: false, defaultValueSql: "GETUTCDATE()"),
                    DateModification = table.Column<DateTime>(type: "datetime2", nullable: true),
                    CreeLe = table.Column<DateTime>(type: "datetime2", nullable: false),
                    CreePar = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    ModifieLe = table.Column<DateTime>(type: "datetime2", nullable: true),
                    ModifiePar = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    EstSupprime = table.Column<bool>(type: "bit", nullable: false),
                    SupprimeLe = table.Column<DateTime>(type: "datetime2", nullable: true),
                    SupprimePar = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    RowVersion = table.Column<byte[]>(type: "rowversion", rowVersion: true, nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_LignesDevis", x => x.Id);
                    table.ForeignKey(
                        name: "FK_LignesDevis_Devis_DevisId",
                        column: x => x.DevisId,
                        principalTable: "Devis",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateTable(
                name: "TachesChantier",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    Libelle = table.Column<string>(type: "nvarchar(300)", maxLength: 300, nullable: false),
                    Description = table.Column<string>(type: "nvarchar(2000)", maxLength: 2000, nullable: true),
                    Priorite = table.Column<int>(type: "int", nullable: false),
                    DateDebutPrevue = table.Column<DateTime>(type: "datetime2", nullable: true),
                    DateFinPrevue = table.Column<DateTime>(type: "datetime2", nullable: true),
                    DateDebutReelle = table.Column<DateTime>(type: "datetime2", nullable: true),
                    DateFinReelle = table.Column<DateTime>(type: "datetime2", nullable: true),
                    PourcentageAvancement = table.Column<decimal>(type: "decimal(5,2)", nullable: false),
                    EstTerminee = table.Column<bool>(type: "bit", nullable: false),
                    ChantierId = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    PhaseId = table.Column<Guid>(type: "uniqueidentifier", nullable: true),
                    ResponsableId = table.Column<Guid>(type: "uniqueidentifier", nullable: true),
                    TacheParenteId = table.Column<Guid>(type: "uniqueidentifier", nullable: true),
                    DateCreation = table.Column<DateTime>(type: "datetime2", nullable: false, defaultValueSql: "GETUTCDATE()"),
                    DateModification = table.Column<DateTime>(type: "datetime2", nullable: true),
                    CreeLe = table.Column<DateTime>(type: "datetime2", nullable: false),
                    CreePar = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    ModifieLe = table.Column<DateTime>(type: "datetime2", nullable: true),
                    ModifiePar = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    EstSupprime = table.Column<bool>(type: "bit", nullable: false),
                    SupprimeLe = table.Column<DateTime>(type: "datetime2", nullable: true),
                    SupprimePar = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    RowVersion = table.Column<byte[]>(type: "rowversion", rowVersion: true, nullable: true),
                    EntrepriseId = table.Column<Guid>(type: "uniqueidentifier", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_TachesChantier", x => x.Id);
                    table.ForeignKey(
                        name: "FK_TachesChantier_Chantiers_ChantierId",
                        column: x => x.ChantierId,
                        principalTable: "Chantiers",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                    table.ForeignKey(
                        name: "FK_TachesChantier_Employes_ResponsableId",
                        column: x => x.ResponsableId,
                        principalTable: "Employes",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Restrict);
                    table.ForeignKey(
                        name: "FK_TachesChantier_Entreprises_EntrepriseId",
                        column: x => x.EntrepriseId,
                        principalTable: "Entreprises",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Restrict);
                    table.ForeignKey(
                        name: "FK_TachesChantier_PhasesChantier_PhaseId",
                        column: x => x.PhaseId,
                        principalTable: "PhasesChantier",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Restrict);
                    table.ForeignKey(
                        name: "FK_TachesChantier_TachesChantier_TacheParenteId",
                        column: x => x.TacheParenteId,
                        principalTable: "TachesChantier",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Restrict);
                });

            migrationBuilder.CreateTable(
                name: "LignesBonReception",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    BonReceptionId = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    MateriauId = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    QuantiteRecue = table.Column<decimal>(type: "decimal(18,4)", nullable: false),
                    QuantiteRefusee = table.Column<decimal>(type: "decimal(18,4)", nullable: true),
                    MotifRefus = table.Column<string>(type: "nvarchar(500)", maxLength: 500, nullable: true),
                    EstConforme = table.Column<bool>(type: "bit", nullable: false),
                    DateCreation = table.Column<DateTime>(type: "datetime2", nullable: false, defaultValueSql: "GETUTCDATE()"),
                    DateModification = table.Column<DateTime>(type: "datetime2", nullable: true),
                    CreeLe = table.Column<DateTime>(type: "datetime2", nullable: false),
                    CreePar = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    ModifieLe = table.Column<DateTime>(type: "datetime2", nullable: true),
                    ModifiePar = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    EstSupprime = table.Column<bool>(type: "bit", nullable: false),
                    SupprimeLe = table.Column<DateTime>(type: "datetime2", nullable: true),
                    SupprimePar = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    RowVersion = table.Column<byte[]>(type: "rowversion", rowVersion: true, nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_LignesBonReception", x => x.Id);
                    table.ForeignKey(
                        name: "FK_LignesBonReception_BonsReception_BonReceptionId",
                        column: x => x.BonReceptionId,
                        principalTable: "BonsReception",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                    table.ForeignKey(
                        name: "FK_LignesBonReception_Materiaux_MateriauId",
                        column: x => x.MateriauId,
                        principalTable: "Materiaux",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Restrict);
                });

            migrationBuilder.CreateTable(
                name: "LignesFacture",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    FactureId = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    NumeroLigne = table.Column<int>(type: "int", nullable: false),
                    Designation = table.Column<string>(type: "nvarchar(500)", maxLength: 500, nullable: false),
                    Unite = table.Column<string>(type: "nvarchar(20)", maxLength: 20, nullable: true),
                    Quantite = table.Column<decimal>(type: "decimal(18,4)", nullable: false),
                    PrixUnitaire = table.Column<decimal>(type: "decimal(18,2)", nullable: false),
                    MontantHT = table.Column<decimal>(type: "decimal(18,2)", nullable: false),
                    PourcentageAvancement = table.Column<decimal>(type: "decimal(5,2)", nullable: true),
                    MontantPrecedent = table.Column<decimal>(type: "decimal(18,2)", nullable: true),
                    MontantMois = table.Column<decimal>(type: "decimal(18,2)", nullable: true),
                    Lot = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: true),
                    OrdreAffichage = table.Column<int>(type: "int", nullable: false),
                    DateCreation = table.Column<DateTime>(type: "datetime2", nullable: false, defaultValueSql: "GETUTCDATE()"),
                    DateModification = table.Column<DateTime>(type: "datetime2", nullable: true),
                    CreeLe = table.Column<DateTime>(type: "datetime2", nullable: false),
                    CreePar = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    ModifieLe = table.Column<DateTime>(type: "datetime2", nullable: true),
                    ModifiePar = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    EstSupprime = table.Column<bool>(type: "bit", nullable: false),
                    SupprimeLe = table.Column<DateTime>(type: "datetime2", nullable: true),
                    SupprimePar = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    RowVersion = table.Column<byte[]>(type: "rowversion", rowVersion: true, nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_LignesFacture", x => x.Id);
                    table.ForeignKey(
                        name: "FK_LignesFacture_Factures_FactureId",
                        column: x => x.FactureId,
                        principalTable: "Factures",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateTable(
                name: "Paiements",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    Reference = table.Column<string>(type: "nvarchar(20)", maxLength: 20, nullable: false),
                    FactureId = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    Montant = table.Column<decimal>(type: "decimal(18,2)", nullable: false),
                    DatePaiement = table.Column<DateTime>(type: "datetime2", nullable: false),
                    ModePaiement = table.Column<int>(type: "int", nullable: false),
                    NumeroCheque = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: true),
                    Banque = table.Column<string>(type: "nvarchar(200)", maxLength: 200, nullable: true),
                    ReferenceVirement = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: true),
                    NumeroMobileMoney = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: true),
                    Notes = table.Column<string>(type: "nvarchar(500)", maxLength: 500, nullable: true),
                    EstValide = table.Column<bool>(type: "bit", nullable: false),
                    CompteBancaireId = table.Column<Guid>(type: "uniqueidentifier", nullable: true),
                    DateCreation = table.Column<DateTime>(type: "datetime2", nullable: false, defaultValueSql: "GETUTCDATE()"),
                    DateModification = table.Column<DateTime>(type: "datetime2", nullable: true),
                    CreeLe = table.Column<DateTime>(type: "datetime2", nullable: false),
                    CreePar = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    ModifieLe = table.Column<DateTime>(type: "datetime2", nullable: true),
                    ModifiePar = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    EstSupprime = table.Column<bool>(type: "bit", nullable: false),
                    SupprimeLe = table.Column<DateTime>(type: "datetime2", nullable: true),
                    SupprimePar = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    RowVersion = table.Column<byte[]>(type: "rowversion", rowVersion: true, nullable: true),
                    EntrepriseId = table.Column<Guid>(type: "uniqueidentifier", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Paiements", x => x.Id);
                    table.ForeignKey(
                        name: "FK_Paiements_ComptesBancaires_CompteBancaireId",
                        column: x => x.CompteBancaireId,
                        principalTable: "ComptesBancaires",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Restrict);
                    table.ForeignKey(
                        name: "FK_Paiements_Entreprises_EntrepriseId",
                        column: x => x.EntrepriseId,
                        principalTable: "Entreprises",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Restrict);
                    table.ForeignKey(
                        name: "FK_Paiements_Factures_FactureId",
                        column: x => x.FactureId,
                        principalTable: "Factures",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Restrict);
                });

            migrationBuilder.InsertData(
                table: "Entreprises",
                columns: new[] { "Id", "Adresse", "CreeLe", "CreePar", "DateModification", "Devise", "Email", "EstSupprime", "FormeJuridique", "LogoUrl", "ModifieLe", "ModifiePar", "NINEA", "Nom", "Pays", "RC", "RaisonSociale", "SiteWeb", "Statut", "SupprimeLe", "SupprimePar", "TauxTVA", "Telephone", "TelephoneMobile", "Ville" },
                values: new object[] { new Guid("00000000-0000-0000-0000-000000000001"), "Dakar, Sénégal", new DateTime(2026, 5, 18, 18, 59, 25, 608, DateTimeKind.Utc).AddTicks(8647), null, null, "XOF", null, false, null, null, null, null, null, "Teranga Build", "Sénégal", null, "Teranga Build SARL", null, 0, null, null, 18m, "+221 33 123 45 67", null, null });

            migrationBuilder.CreateIndex(
                name: "IX_AffectationsEquipement_ChantierId",
                table: "AffectationsEquipement",
                column: "ChantierId");

            migrationBuilder.CreateIndex(
                name: "IX_AffectationsEquipement_EntrepriseId",
                table: "AffectationsEquipement",
                column: "EntrepriseId");

            migrationBuilder.CreateIndex(
                name: "IX_AffectationsEquipement_EquipementId",
                table: "AffectationsEquipement",
                column: "EquipementId");

            migrationBuilder.CreateIndex(
                name: "IX_AffectationsPersonnel_ChantierId",
                table: "AffectationsPersonnel",
                column: "ChantierId");

            migrationBuilder.CreateIndex(
                name: "IX_AffectationsPersonnel_EmployeId",
                table: "AffectationsPersonnel",
                column: "EmployeId");

            migrationBuilder.CreateIndex(
                name: "IX_AffectationsPersonnel_EntrepriseId",
                table: "AffectationsPersonnel",
                column: "EntrepriseId");

            migrationBuilder.CreateIndex(
                name: "IX_BonsCommande_ChantierId",
                table: "BonsCommande",
                column: "ChantierId");

            migrationBuilder.CreateIndex(
                name: "IX_BonsCommande_EntrepriseId",
                table: "BonsCommande",
                column: "EntrepriseId");

            migrationBuilder.CreateIndex(
                name: "IX_BonsCommande_FournisseurId",
                table: "BonsCommande",
                column: "FournisseurId");

            migrationBuilder.CreateIndex(
                name: "IX_BonsReception_BonCommandeId",
                table: "BonsReception",
                column: "BonCommandeId");

            migrationBuilder.CreateIndex(
                name: "IX_BonsReception_EntrepriseId",
                table: "BonsReception",
                column: "EntrepriseId");

            migrationBuilder.CreateIndex(
                name: "IX_BonsReception_RecuParId",
                table: "BonsReception",
                column: "RecuParId");

            migrationBuilder.CreateIndex(
                name: "IX_BulletinsPaie_EmployeId",
                table: "BulletinsPaie",
                column: "EmployeId");

            migrationBuilder.CreateIndex(
                name: "IX_BulletinsPaie_EntrepriseId",
                table: "BulletinsPaie",
                column: "EntrepriseId");

            migrationBuilder.CreateIndex(
                name: "IX_Chantiers_ChefChantierId",
                table: "Chantiers",
                column: "ChefChantierId");

            migrationBuilder.CreateIndex(
                name: "IX_Chantiers_ClientId",
                table: "Chantiers",
                column: "ClientId");

            migrationBuilder.CreateIndex(
                name: "IX_Chantiers_Code",
                table: "Chantiers",
                column: "Code",
                unique: true);

            migrationBuilder.CreateIndex(
                name: "IX_Chantiers_ConducteurTravauxId",
                table: "Chantiers",
                column: "ConducteurTravauxId");

            migrationBuilder.CreateIndex(
                name: "IX_Chantiers_EntrepriseId",
                table: "Chantiers",
                column: "EntrepriseId");

            migrationBuilder.CreateIndex(
                name: "IX_Clients_Email",
                table: "Clients",
                column: "Email");

            migrationBuilder.CreateIndex(
                name: "IX_Clients_EntrepriseId",
                table: "Clients",
                column: "EntrepriseId");

            migrationBuilder.CreateIndex(
                name: "IX_ComptesBancaires_EntrepriseId",
                table: "ComptesBancaires",
                column: "EntrepriseId");

            migrationBuilder.CreateIndex(
                name: "IX_ContratsSousTraitant_ChantierId",
                table: "ContratsSousTraitant",
                column: "ChantierId");

            migrationBuilder.CreateIndex(
                name: "IX_ContratsSousTraitant_EntrepriseId",
                table: "ContratsSousTraitant",
                column: "EntrepriseId");

            migrationBuilder.CreateIndex(
                name: "IX_ContratsSousTraitant_SousTraitantId",
                table: "ContratsSousTraitant",
                column: "SousTraitantId");

            migrationBuilder.CreateIndex(
                name: "IX_DemandesConge_EmployeId",
                table: "DemandesConge",
                column: "EmployeId");

            migrationBuilder.CreateIndex(
                name: "IX_DemandesConge_EntrepriseId",
                table: "DemandesConge",
                column: "EntrepriseId");

            migrationBuilder.CreateIndex(
                name: "IX_DepensesChantier_ChantierId",
                table: "DepensesChantier",
                column: "ChantierId");

            migrationBuilder.CreateIndex(
                name: "IX_DepensesChantier_EntrepriseId",
                table: "DepensesChantier",
                column: "EntrepriseId");

            migrationBuilder.CreateIndex(
                name: "IX_Devis_ChantierId",
                table: "Devis",
                column: "ChantierId");

            migrationBuilder.CreateIndex(
                name: "IX_Devis_ClientId",
                table: "Devis",
                column: "ClientId");

            migrationBuilder.CreateIndex(
                name: "IX_Devis_EntrepriseId",
                table: "Devis",
                column: "EntrepriseId");

            migrationBuilder.CreateIndex(
                name: "IX_DocumentsChantier_ChantierId",
                table: "DocumentsChantier",
                column: "ChantierId");

            migrationBuilder.CreateIndex(
                name: "IX_DocumentsChantier_EntrepriseId",
                table: "DocumentsChantier",
                column: "EntrepriseId");

            migrationBuilder.CreateIndex(
                name: "IX_DocumentsChantier_UploadParId",
                table: "DocumentsChantier",
                column: "UploadParId");

            migrationBuilder.CreateIndex(
                name: "IX_Employes_EntrepriseId",
                table: "Employes",
                column: "EntrepriseId");

            migrationBuilder.CreateIndex(
                name: "IX_Employes_Matricule",
                table: "Employes",
                column: "Matricule",
                unique: true);

            migrationBuilder.CreateIndex(
                name: "IX_Equipements_EntrepriseId",
                table: "Equipements",
                column: "EntrepriseId");

            migrationBuilder.CreateIndex(
                name: "IX_Equipements_FournisseurLocationId",
                table: "Equipements",
                column: "FournisseurLocationId");

            migrationBuilder.CreateIndex(
                name: "IX_Factures_ChantierId",
                table: "Factures",
                column: "ChantierId");

            migrationBuilder.CreateIndex(
                name: "IX_Factures_ClientId",
                table: "Factures",
                column: "ClientId");

            migrationBuilder.CreateIndex(
                name: "IX_Factures_DevisId",
                table: "Factures",
                column: "DevisId");

            migrationBuilder.CreateIndex(
                name: "IX_Factures_EntrepriseId",
                table: "Factures",
                column: "EntrepriseId");

            migrationBuilder.CreateIndex(
                name: "IX_Fournisseurs_Code",
                table: "Fournisseurs",
                column: "Code");

            migrationBuilder.CreateIndex(
                name: "IX_Fournisseurs_EntrepriseId",
                table: "Fournisseurs",
                column: "EntrepriseId");

            migrationBuilder.CreateIndex(
                name: "IX_JournauxChantier_ChantierId",
                table: "JournauxChantier",
                column: "ChantierId");

            migrationBuilder.CreateIndex(
                name: "IX_JournauxChantier_EntrepriseId",
                table: "JournauxChantier",
                column: "EntrepriseId");

            migrationBuilder.CreateIndex(
                name: "IX_JournauxChantier_RedacteurId",
                table: "JournauxChantier",
                column: "RedacteurId");

            migrationBuilder.CreateIndex(
                name: "IX_LignesBonCommande_BonCommandeId",
                table: "LignesBonCommande",
                column: "BonCommandeId");

            migrationBuilder.CreateIndex(
                name: "IX_LignesBonCommande_MateriauId",
                table: "LignesBonCommande",
                column: "MateriauId");

            migrationBuilder.CreateIndex(
                name: "IX_LignesBonReception_BonReceptionId",
                table: "LignesBonReception",
                column: "BonReceptionId");

            migrationBuilder.CreateIndex(
                name: "IX_LignesBonReception_MateriauId",
                table: "LignesBonReception",
                column: "MateriauId");

            migrationBuilder.CreateIndex(
                name: "IX_LignesBulletinPaie_BulletinPaieId",
                table: "LignesBulletinPaie",
                column: "BulletinPaieId");

            migrationBuilder.CreateIndex(
                name: "IX_LignesDevis_DevisId",
                table: "LignesDevis",
                column: "DevisId");

            migrationBuilder.CreateIndex(
                name: "IX_LignesFacture_FactureId",
                table: "LignesFacture",
                column: "FactureId");

            migrationBuilder.CreateIndex(
                name: "IX_MaintenancesEquipement_EntrepriseId",
                table: "MaintenancesEquipement",
                column: "EntrepriseId");

            migrationBuilder.CreateIndex(
                name: "IX_MaintenancesEquipement_EquipementId",
                table: "MaintenancesEquipement",
                column: "EquipementId");

            migrationBuilder.CreateIndex(
                name: "IX_Materiaux_Code",
                table: "Materiaux",
                column: "Code");

            migrationBuilder.CreateIndex(
                name: "IX_Materiaux_EntrepriseId",
                table: "Materiaux",
                column: "EntrepriseId");

            migrationBuilder.CreateIndex(
                name: "IX_Materiaux_FournisseurPrincipalId",
                table: "Materiaux",
                column: "FournisseurPrincipalId");

            migrationBuilder.CreateIndex(
                name: "IX_MouvementsStock_BonCommandeId",
                table: "MouvementsStock",
                column: "BonCommandeId");

            migrationBuilder.CreateIndex(
                name: "IX_MouvementsStock_ChantierId",
                table: "MouvementsStock",
                column: "ChantierId");

            migrationBuilder.CreateIndex(
                name: "IX_MouvementsStock_EffectueParId",
                table: "MouvementsStock",
                column: "EffectueParId");

            migrationBuilder.CreateIndex(
                name: "IX_MouvementsStock_EntrepriseId",
                table: "MouvementsStock",
                column: "EntrepriseId");

            migrationBuilder.CreateIndex(
                name: "IX_MouvementsStock_MateriauxId",
                table: "MouvementsStock",
                column: "MateriauxId");

            migrationBuilder.CreateIndex(
                name: "IX_Notifications_UtilisateurId",
                table: "Notifications",
                column: "UtilisateurId");

            migrationBuilder.CreateIndex(
                name: "IX_Paiements_CompteBancaireId",
                table: "Paiements",
                column: "CompteBancaireId");

            migrationBuilder.CreateIndex(
                name: "IX_Paiements_EntrepriseId",
                table: "Paiements",
                column: "EntrepriseId");

            migrationBuilder.CreateIndex(
                name: "IX_Paiements_FactureId",
                table: "Paiements",
                column: "FactureId");

            migrationBuilder.CreateIndex(
                name: "IX_PermissionsUtilisateur_UtilisateurId",
                table: "PermissionsUtilisateur",
                column: "UtilisateurId");

            migrationBuilder.CreateIndex(
                name: "IX_PhasesChantier_ChantierId",
                table: "PhasesChantier",
                column: "ChantierId");

            migrationBuilder.CreateIndex(
                name: "IX_PhasesChantier_EntrepriseId",
                table: "PhasesChantier",
                column: "EntrepriseId");

            migrationBuilder.CreateIndex(
                name: "IX_Pointages_ChantierId",
                table: "Pointages",
                column: "ChantierId");

            migrationBuilder.CreateIndex(
                name: "IX_Pointages_EmployeId",
                table: "Pointages",
                column: "EmployeId");

            migrationBuilder.CreateIndex(
                name: "IX_Pointages_EntrepriseId",
                table: "Pointages",
                column: "EntrepriseId");

            migrationBuilder.CreateIndex(
                name: "IX_RefreshTokens_UtilisateurId",
                table: "RefreshTokens",
                column: "UtilisateurId");

            migrationBuilder.CreateIndex(
                name: "IX_SousTraitants_EntrepriseId",
                table: "SousTraitants",
                column: "EntrepriseId");

            migrationBuilder.CreateIndex(
                name: "IX_TachesChantier_ChantierId",
                table: "TachesChantier",
                column: "ChantierId");

            migrationBuilder.CreateIndex(
                name: "IX_TachesChantier_EntrepriseId",
                table: "TachesChantier",
                column: "EntrepriseId");

            migrationBuilder.CreateIndex(
                name: "IX_TachesChantier_PhaseId",
                table: "TachesChantier",
                column: "PhaseId");

            migrationBuilder.CreateIndex(
                name: "IX_TachesChantier_ResponsableId",
                table: "TachesChantier",
                column: "ResponsableId");

            migrationBuilder.CreateIndex(
                name: "IX_TachesChantier_TacheParenteId",
                table: "TachesChantier",
                column: "TacheParenteId");

            migrationBuilder.CreateIndex(
                name: "IX_TransactionsFinancieres_ChantierId",
                table: "TransactionsFinancieres",
                column: "ChantierId");

            migrationBuilder.CreateIndex(
                name: "IX_TransactionsFinancieres_CompteBancaireId",
                table: "TransactionsFinancieres",
                column: "CompteBancaireId");

            migrationBuilder.CreateIndex(
                name: "IX_TransactionsFinancieres_EntrepriseId",
                table: "TransactionsFinancieres",
                column: "EntrepriseId");

            migrationBuilder.CreateIndex(
                name: "IX_Utilisateurs_EmployeId",
                table: "Utilisateurs",
                column: "EmployeId",
                unique: true,
                filter: "[EmployeId] IS NOT NULL");

            migrationBuilder.CreateIndex(
                name: "IX_Utilisateurs_EntrepriseId",
                table: "Utilisateurs",
                column: "EntrepriseId");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "AffectationsEquipement");

            migrationBuilder.DropTable(
                name: "AffectationsPersonnel");

            migrationBuilder.DropTable(
                name: "AuditLogs");

            migrationBuilder.DropTable(
                name: "ContratsSousTraitant");

            migrationBuilder.DropTable(
                name: "DemandesConge");

            migrationBuilder.DropTable(
                name: "DepensesChantier");

            migrationBuilder.DropTable(
                name: "DocumentsChantier");

            migrationBuilder.DropTable(
                name: "JournauxChantier");

            migrationBuilder.DropTable(
                name: "LignesBonCommande");

            migrationBuilder.DropTable(
                name: "LignesBonReception");

            migrationBuilder.DropTable(
                name: "LignesBulletinPaie");

            migrationBuilder.DropTable(
                name: "LignesDevis");

            migrationBuilder.DropTable(
                name: "LignesFacture");

            migrationBuilder.DropTable(
                name: "MaintenancesEquipement");

            migrationBuilder.DropTable(
                name: "MouvementsStock");

            migrationBuilder.DropTable(
                name: "Notifications");

            migrationBuilder.DropTable(
                name: "Paiements");

            migrationBuilder.DropTable(
                name: "PermissionsUtilisateur");

            migrationBuilder.DropTable(
                name: "Pointages");

            migrationBuilder.DropTable(
                name: "RefreshTokens");

            migrationBuilder.DropTable(
                name: "TachesChantier");

            migrationBuilder.DropTable(
                name: "TransactionsFinancieres");

            migrationBuilder.DropTable(
                name: "SousTraitants");

            migrationBuilder.DropTable(
                name: "BonsReception");

            migrationBuilder.DropTable(
                name: "BulletinsPaie");

            migrationBuilder.DropTable(
                name: "Equipements");

            migrationBuilder.DropTable(
                name: "Materiaux");

            migrationBuilder.DropTable(
                name: "Factures");

            migrationBuilder.DropTable(
                name: "PhasesChantier");

            migrationBuilder.DropTable(
                name: "ComptesBancaires");

            migrationBuilder.DropTable(
                name: "BonsCommande");

            migrationBuilder.DropTable(
                name: "Utilisateurs");

            migrationBuilder.DropTable(
                name: "Devis");

            migrationBuilder.DropTable(
                name: "Fournisseurs");

            migrationBuilder.DropTable(
                name: "Chantiers");

            migrationBuilder.DropTable(
                name: "Clients");

            migrationBuilder.DropTable(
                name: "Employes");

            migrationBuilder.DropTable(
                name: "Entreprises");
        }
    }
}
