namespace TerangaBuild.Server.Models.Enums
{

    // ─── GLOBAL ──────────────────────────────────────────────────────
    public enum StatutGeneral
    {
        Actif = 0,
        Inactif = 1,
        Suspendu = 2,
        Archive = 3
    }

    // ─── UTILISATEURS & SÉCURITÉ ─────────────────────────────────────
    public enum RoleUtilisateur
    {
        SuperAdmin = 0,
        Admin = 1,
        DirecteurGeneral = 2,
        DirecteurTechnique = 3,
        Comptable = 4,
        ChefChantier = 5,
        ConducteurTravaux = 6,
        Magasinier = 7,
        Secretaire = 8,
        Ouvrier = 9,
        Consultant = 10
    }

    public enum TypePermission
    {
        Lire = 0,
        Creer = 1,
        Modifier = 2,
        Supprimer = 3,
        Valider = 4,
        Exporter = 5,
        Importer = 6,
        AdminSystem = 7
    }

    public enum ModuleERP
    {
        Dashboard = 0,
        Chantiers = 1,
        Devis = 2,
        Facturation = 3,
        Stock = 4,
        Personnel = 5,
        Paie = 6,
        Finances = 7,
        Fournisseurs = 8,
        Clients = 9,
        Equipements = 10,
        SousTraitance = 11,
        Documents = 12,
        Rapports = 13,
        Parametres = 14
    }

    // ─── CHANTIERS ───────────────────────────────────────────────────
    public enum StatutChantier
    {
        Prospection = 0,
        Planifie = 1,
        EnPreparation = 2,
        EnCours = 3,
        Suspendu = 4,
        Termine = 5,
        Abandonne = 6,
        EnGarantie = 7
    }

    public enum TypeChantier
    {
        ConstructionNeuve = 0,
        Rehabilitation = 1,
        Extension = 2,
        Demolition = 3,
        VRD = 4,           // Voirie et Réseaux Divers
        GenieCivil = 5,
        Amenagement = 6,
        Maintenance = 7,
        Etanchéite = 8
    }

    public enum PhaseChantier
    {
        EtudesPreleminaires = 0,
        Terrassement = 1,
        Fondation = 2,
        Infrastructure = 3,
        Superstructure = 4,
        GrosOeuvre = 5,
        SecondOeuvre = 6,
        Finitions = 7,
        Receptions = 8
    }

    public enum PrioriteChantier
    {
        Basse = 0,
        Normale = 1,
        Haute = 2,
        Urgente = 3,
        Critique = 4
    }

    // ─── DEVIS ───────────────────────────────────────────────────────
    public enum StatutDevis
    {
        Brouillon = 0,
        EnRevision = 1,
        Soumis = 2,
        EnNegociation = 3,
        Accepte = 4,
        Refuse = 5,
        Expire = 6,
        Annule = 7
    }

    public enum TypeDevis
    {
        Estimatif = 0,
        Quantitatif = 1,
        QuantitatifEstimatif = 2,
        Forfaitaire = 3,
        SurBordereau = 4
    }

    // ─── FACTURATION ─────────────────────────────────────────────────
    public enum StatutFacture
    {
        Brouillon = 0,
        Emise = 1,
        Envoyee = 2,
        PartielementPayee = 3,
        Payee = 4,
        EnRetard = 5,
        Contentieux = 6,
        Annulee = 7
    }

    public enum TypeFacture
    {
        Situation = 0,        // Facture de situation (avancement)
        Acompte = 1,
        Avoir = 2,
        Retenue = 3,          // Retenue de garantie
        Proforma = 4,
        Finale = 5,
        DecompteGeneral = 6   // DGD
    }

    public enum ModePaiement
    {
        Especes = 0,
        Cheque = 1,
        VirementBancaire = 2,
        MobileMoney = 3,      // Orange Money, Wave, Free Money
        Lettre_Change = 4,
        Compensation = 5
    }

    // ─── STOCK & MATÉRIAUX ───────────────────────────────────────────
    public enum CategorieMateriaux
    {
        Liants = 0,           // Ciment, chaux
        Acier = 1,            // Fers à béton, treillis
        Agregats = 2,         // Sable, gravier
        Maconnerie = 3,       // Briques, parpaings
        Bois = 4,             // Coffrage, charpente
        Plomberie = 5,
        Electricite = 6,
        Peinture = 7,
        Etancheite = 8,
        Carrelage = 9,
        Menuiserie = 10,
        Quincaillerie = 11,
        Outillage = 12,
        EPI = 13,             // Équipements de protection
        Divers = 14
    }

    public enum TypeMouvementStock
    {
        Entree = 0,
        Sortie = 1,
        Transfert = 2,
        Retour = 3,
        Ajustement = 4,
        Perte = 5,
        Inventaire = 6
    }

    public enum StatutCommande
    {
        Brouillon = 0,
        Validee = 1,
        Envoyee = 2,
        PartielementRecue = 3,
        Recue = 4,
        Annulee = 5,
        Litige = 6
    }

    // ─── PERSONNEL / RH ─────────────────────────────────────────────
    public enum TypeContrat
    {
        CDI = 0,
        CDD = 1,
        Journalier = 2,
        Stage = 3,
        Interim = 4,
        Prestation = 5,
        Apprentissage = 6
    }

    public enum CategorieEmploye
    {
        Cadre = 0,
        AgentMaitrise = 1,
        Employe = 2,
        Ouvrier = 3,
        Manoeuvre = 4,
        Apprenti = 5
    }

    public enum StatutPresence
    {
        Present = 0,
        Absent = 1,
        Retard = 2,
        CongeAnnuel = 3,
        CongeMaladie = 4,
        CongeMaternite = 5,
        Repos = 6,
        Mission = 7,
        Formation = 8
    }

    public enum StatutConge
    {
        Demande = 0,
        Approuve = 1,
        Refuse = 2,
        Annule = 3,
        EnCours = 4,
        Termine = 5
    }

    // ─── PAIE ────────────────────────────────────────────────────────
    public enum StatutPaie
    {
        Brouillon = 0,
        Calcule = 1,
        Valide = 2,
        Paye = 3
    }

    public enum TypeRubrique
    {
        SalaireBase = 0,
        PrimeAnciennete = 1,
        PrimeRendement = 2,
        PrimeTransport = 3,
        PrimePanier = 4,
        PrimeSalissure = 5,
        PrimeChantier = 6,
        HeuresSupp = 7,
        Indemnite = 8,
        CotisationIPRES = 9,     // Retraite Sénégal
        CotisationCSS = 10,      // Caisse Sécu Sociale Sénégal
        TRIMF = 11,              // Taxe représentative impôt minimum
        IR = 12,                 // Impôt sur le revenu
        CF = 13,                 // Contribution forfaitaire
        Avance = 14,
        Pret = 15,
        Retenue = 16
    }

    // ─── ÉQUIPEMENTS ─────────────────────────────────────────────────
    public enum TypeEquipement
    {
        Grue = 0,
        Betonniere = 1,
        Pelle = 2,
        Chargeuse = 3,
        Compacteur = 4,
        Camion = 5,
        Echafaudage = 6,
        GroupeElectrogene = 7,
        CompresseurAir = 8,
        VibreurBeton = 9,
        NiveauLaser = 10,
        Pompe = 11,
        Vehicule = 12,
        PetitOutillage = 13,
        Autre = 14
    }

    public enum StatutEquipement
    {
        Disponible = 0,
        EnUtilisation = 1,
        EnMaintenance = 2,
        EnPanne = 3,
        HorsService = 4,
        EnLocation = 5
    }

    public enum ProprietaireEquipement
    {
        Propre = 0,
        Loue = 1,
        PreteMisADisposition = 2
    }

    // ─── SOUS-TRAITANCE ─────────────────────────────────────────────
    public enum TypeSousTraitance
    {
        GrosOeuvre = 0,
        Electricite = 1,
        Plomberie = 2,
        Carrelage = 3,
        Peinture = 4,
        Etancheite = 5,
        Menuiserie = 6,
        Ferraillage = 7,
        Terrassement = 8,
        VRD = 9,
        Climatisation = 10,
        Ascenseur = 11,
        Autre = 12
    }

    public enum StatutContratSousTraitance
    {
        Negociation = 0,
        Signe = 1,
        EnCours = 2,
        Termine = 3,
        Resilie = 4,
        Litige = 5
    }

    // ─── DOCUMENTS ───────────────────────────────────────────────────
    public enum TypeDocument
    {
        Plan = 0,
        Rapport = 1,
        Photo = 2,
        PV = 3,                // Procès-verbal
        Contrat = 4,
        Attestation = 5,
        Assurance = 6,
        PermisConstructire = 7,
        EtudeGeotechnique = 8,
        NoteTechnique = 9,
        Facture = 10,
        BonCommande = 11,
        BonLivraison = 12,
        FichePointage = 13,
        CompteRendu = 14,
        Correspondance = 15,
        Autre = 16
    }

    // ─── FINANCES ────────────────────────────────────────────────────
    public enum TypeTransaction
    {
        Recette = 0,
        Depense = 1,
        Transfert = 2
    }

    public enum CategorieDepense
    {
        Materiaux = 0,
        MainOeuvre = 1,
        LocationEngins = 2,
        Transport = 3,
        SousTraitance = 4,
        FraisGeneraux = 5,
        Carburant = 6,
        Assurance = 7,
        FraisBancaires = 8,
        Impots = 9,
        Loyer = 10,
        Eau = 11,
        Electricite = 12,
        Telephone = 13,
        FournituresBureau = 14,
        Autre = 15
    }

    // ─── NOTIFICATIONS ───────────────────────────────────────────────
    public enum TypeNotification
    {
        Info = 0,
        Alerte = 1,
        Urgence = 2,
        Rappel = 3,
        Systeme = 4
    }

    public enum CanalNotification
    {
        Application = 0,
        Email = 1,
        SMS = 2,
        WhatsApp = 3,
        Tous = 4
    }

    // ─── AUDIT ───────────────────────────────────────────────────────
    public enum TypeAction
    {
        Creation = 0,
        Lecture = 1,
        Modification = 2,
        Suppression = 3,
        Connexion = 4,
        Deconnexion = 5,
        Validation = 6,
        Rejet = 7,
        Export = 8,
        Import = 9,
        Impression = 10
    }
}
