using Microsoft.EntityFrameworkCore;
using TerangaBuild.Server.Models.Entities.Achat;
using TerangaBuild.Server.Models.Entities.Base;
using TerangaBuild.Server.Models.Entities.Chantiers;
using TerangaBuild.Server.Models.Entities.Commercial;
using TerangaBuild.Server.Models.Entities.Rh;
using TerangaBuild.Server.Models.Entities.Stock;
using TerangaBuild.Server.Models.Enums;

namespace TerangaBuild.Server.Data
{
    public class ApplicationDbContext : DbContext
    {
        public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options)
            : base(options)
        {
        }

        // ── DbSets ─────────────────────────────────────────────────────────────
        public DbSet<Utilisateur> Utilisateurs { get; set; }
        public DbSet<PermissionUtilisateur> PermissionsUtilisateur { get; set; }
        public DbSet<RefreshToken> RefreshTokens { get; set; }
        public DbSet<AuditLog> AuditLogs { get; set; }
        public DbSet<Notification> Notifications { get; set; }
        public DbSet<Entreprise> Entreprises { get; set; }

        // Chantiers
        public DbSet<Chantier> Chantiers { get; set; }
        public DbSet<PhaseChantierEntity> PhasesChantier { get; set; }
        public DbSet<TacheChantier> TachesChantier { get; set; }
        public DbSet<JournalChantier> JournauxChantier { get; set; }
        public DbSet<DepenseChantier> DepensesChantier { get; set; }
        public DbSet<DocumentChantier> DocumentsChantier { get; set; }
        public DbSet<AffectationPersonnel> AffectationsPersonnel { get; set; }

        // RH
        public DbSet<Employe> Employes { get; set; }
        public DbSet<Pointage> Pointages { get; set; }
        public DbSet<DemandeConge> DemandesConge { get; set; }
        public DbSet<BulletinPaie> BulletinsPaie { get; set; }
        public DbSet<LigneBulletinPaie> LignesBulletinPaie { get; set; }

        // Achats & Fournisseurs
        public DbSet<Fournisseur> Fournisseurs { get; set; }
        public DbSet<BonCommande> BonsCommande { get; set; }
        public DbSet<LigneBonCommande> LignesBonCommande { get; set; }
        public DbSet<BonReception> BonsReception { get; set; }
        public DbSet<LigneBonReception> LignesBonReception { get; set; }

        // Stocks
        public DbSet<Materiaux> Materiaux { get; set; }
        public DbSet<Equipement> Equipements { get; set; }
        public DbSet<MouvementStock> MouvementsStock { get; set; }
        public DbSet<MaintenanceEquipement> MaintenancesEquipement { get; set; }
        public DbSet<AffectationEquipement> AffectationsEquipement { get; set; }

        // Commercial & Finance
        public DbSet<Client> Clients { get; set; }
        public DbSet<SousTraitant> SousTraitants { get; set; }
        public DbSet<ContratSousTraitant> ContratsSousTraitant { get; set; }
        public DbSet<Devis> Devis { get; set; }
        public DbSet<LigneDevis> LignesDevis { get; set; }
        public DbSet<Facture> Factures { get; set; }
        public DbSet<LigneFacture> LignesFacture { get; set; }
        public DbSet<Paiement> Paiements { get; set; }
        public DbSet<CompteBancaire> ComptesBancaires { get; set; }
        public DbSet<TransactionFinanciere> TransactionsFinancieres { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            // ── Propriétés shadow d'audit sur tous les BaseEntity ──────────────
            foreach (var entityType in modelBuilder.Model.GetEntityTypes()
                .Where(e => typeof(BaseEntity).IsAssignableFrom(e.ClrType)))
            {
                modelBuilder.Entity(entityType.ClrType)
                    .Property<DateTime>("DateCreation")
                    .HasDefaultValueSql("GETUTCDATE()");

                modelBuilder.Entity(entityType.ClrType)
                    .Property<DateTime?>("DateModification");
            }

            // ═══════════════════════════════════════════════════════════════════
            // FIX CRITIQUE : FK EntrepriseId → Restrict sur TOUS les TenantEntity
            // SQL Server interdit plusieurs chemins de cascade vers la même table.
            // Ex : Entreprise→Chantier→AffectationPersonnel ET
            //      Entreprise→AffectationPersonnel (via TenantEntity) = CYCLE.
            // Solution : seule la FK directe parent→enfant reste Cascade ;
            //            toutes les FK EntrepriseId passent en Restrict.
            // ═══════════════════════════════════════════════════════════════════

            // Entités avec collection de navigation sur Entreprise
            modelBuilder.Entity<Chantier>()
                .HasOne(c => c.Entreprise).WithMany(e => e.Chantiers)
                .HasForeignKey(c => c.EntrepriseId).OnDelete(DeleteBehavior.Restrict);

            modelBuilder.Entity<Client>()
                .HasOne(c => c.Entreprise).WithMany(e => e.Clients)
                .HasForeignKey(c => c.EntrepriseId).OnDelete(DeleteBehavior.Restrict);

            modelBuilder.Entity<Employe>()
                .HasOne(e => e.Entreprise).WithMany(e => e.Employes)
                .HasForeignKey(e => e.EntrepriseId).OnDelete(DeleteBehavior.Restrict);

            modelBuilder.Entity<Fournisseur>()
                .HasOne(f => f.Entreprise).WithMany(e => e.Fournisseurs)
                .HasForeignKey(f => f.EntrepriseId).OnDelete(DeleteBehavior.Restrict);

            modelBuilder.Entity<CompteBancaire>()
                .HasOne(c => c.Entreprise).WithMany(e => e.ComptesBancaires)
                .HasForeignKey(c => c.EntrepriseId).OnDelete(DeleteBehavior.Restrict);

            // Utilisateur (BaseEntity avec EntrepriseId + nav vers Entreprise.Utilisateurs)
            modelBuilder.Entity<Utilisateur>()
                .HasOne(u => u.Entreprise).WithMany(e => e.Utilisateurs)
                .HasForeignKey(u => u.EntrepriseId).OnDelete(DeleteBehavior.Restrict);

            // Entités sans collection de navigation sur Entreprise
            modelBuilder.Entity<PhaseChantierEntity>()
                .HasOne(p => p.Entreprise).WithMany()
                .HasForeignKey(p => p.EntrepriseId).OnDelete(DeleteBehavior.Restrict);

            modelBuilder.Entity<TacheChantier>()
                .HasOne(t => t.Entreprise).WithMany()
                .HasForeignKey(t => t.EntrepriseId).OnDelete(DeleteBehavior.Restrict);

            modelBuilder.Entity<JournalChantier>()
                .HasOne(j => j.Entreprise).WithMany()
                .HasForeignKey(j => j.EntrepriseId).OnDelete(DeleteBehavior.Restrict);

            modelBuilder.Entity<DocumentChantier>()
                .HasOne(d => d.Entreprise).WithMany()
                .HasForeignKey(d => d.EntrepriseId).OnDelete(DeleteBehavior.Restrict);

            modelBuilder.Entity<AffectationPersonnel>()
                .HasOne(a => a.Entreprise).WithMany()
                .HasForeignKey(a => a.EntrepriseId).OnDelete(DeleteBehavior.Restrict);

            modelBuilder.Entity<DepenseChantier>()
                .HasOne(d => d.Entreprise).WithMany()
                .HasForeignKey(d => d.EntrepriseId).OnDelete(DeleteBehavior.Restrict);

            modelBuilder.Entity<Pointage>()
                .HasOne(p => p.Entreprise).WithMany()
                .HasForeignKey(p => p.EntrepriseId).OnDelete(DeleteBehavior.Restrict);

            modelBuilder.Entity<DemandeConge>()
                .HasOne(d => d.Entreprise).WithMany()
                .HasForeignKey(d => d.EntrepriseId).OnDelete(DeleteBehavior.Restrict);

            modelBuilder.Entity<BulletinPaie>()
                .HasOne(b => b.Entreprise).WithMany()
                .HasForeignKey(b => b.EntrepriseId).OnDelete(DeleteBehavior.Restrict);

            modelBuilder.Entity<BonCommande>()
                .HasOne(b => b.Entreprise).WithMany()
                .HasForeignKey(b => b.EntrepriseId).OnDelete(DeleteBehavior.Restrict);

            modelBuilder.Entity<BonReception>()
                .HasOne(b => b.Entreprise).WithMany()
                .HasForeignKey(b => b.EntrepriseId).OnDelete(DeleteBehavior.Restrict);

            modelBuilder.Entity<Materiaux>()
                .HasOne(m => m.Entreprise).WithMany()
                .HasForeignKey(m => m.EntrepriseId).OnDelete(DeleteBehavior.Restrict);

            modelBuilder.Entity<Equipement>()
                .HasOne(e => e.Entreprise).WithMany()
                .HasForeignKey(e => e.EntrepriseId).OnDelete(DeleteBehavior.Restrict);

            modelBuilder.Entity<MouvementStock>()
                .HasOne(m => m.Entreprise).WithMany()
                .HasForeignKey(m => m.EntrepriseId).OnDelete(DeleteBehavior.Restrict);

            modelBuilder.Entity<AffectationEquipement>()
                .HasOne(a => a.Entreprise).WithMany()
                .HasForeignKey(a => a.EntrepriseId).OnDelete(DeleteBehavior.Restrict);

            modelBuilder.Entity<MaintenanceEquipement>()
                .HasOne(m => m.Entreprise).WithMany()
                .HasForeignKey(m => m.EntrepriseId).OnDelete(DeleteBehavior.Restrict);

            modelBuilder.Entity<SousTraitant>()
                .HasOne(s => s.Entreprise).WithMany()
                .HasForeignKey(s => s.EntrepriseId).OnDelete(DeleteBehavior.Restrict);

            modelBuilder.Entity<ContratSousTraitant>()
                .HasOne(c => c.Entreprise).WithMany()
                .HasForeignKey(c => c.EntrepriseId).OnDelete(DeleteBehavior.Restrict);

            modelBuilder.Entity<Devis>()
                .HasOne(d => d.Entreprise).WithMany()
                .HasForeignKey(d => d.EntrepriseId).OnDelete(DeleteBehavior.Restrict);

            modelBuilder.Entity<Facture>()
                .HasOne(f => f.Entreprise).WithMany()
                .HasForeignKey(f => f.EntrepriseId).OnDelete(DeleteBehavior.Restrict);

            modelBuilder.Entity<Paiement>()
                .HasOne(p => p.Entreprise).WithMany()
                .HasForeignKey(p => p.EntrepriseId).OnDelete(DeleteBehavior.Restrict);

            modelBuilder.Entity<TransactionFinanciere>()
                .HasOne(t => t.Entreprise).WithMany()
                .HasForeignKey(t => t.EntrepriseId).OnDelete(DeleteBehavior.Restrict);

            // ── Utilisateur ────────────────────────────────────────────────────
            modelBuilder.Entity<Utilisateur>()
                .HasOne(u => u.Employe).WithOne(e => e.Utilisateur)
                .HasForeignKey<Utilisateur>(u => u.EmployeId)
                .OnDelete(DeleteBehavior.Restrict);

            modelBuilder.Entity<RefreshToken>()
                .HasOne(r => r.Utilisateur).WithMany(u => u.RefreshTokens)
                .HasForeignKey(r => r.UtilisateurId).OnDelete(DeleteBehavior.Cascade);

            modelBuilder.Entity<PermissionUtilisateur>()
                .HasOne(p => p.Utilisateur).WithMany(u => u.Permissions)
                .HasForeignKey(p => p.UtilisateurId).OnDelete(DeleteBehavior.Cascade);

            modelBuilder.Entity<Notification>()
                .HasOne(n => n.Utilisateur).WithMany(u => u.Notifications)
                .HasForeignKey(n => n.UtilisateurId).OnDelete(DeleteBehavior.Cascade);

            // ── Chantier ───────────────────────────────────────────────────────
            // FIX : WithMany(c => c.Chantiers) — évite le shadow FK ClientId1
            modelBuilder.Entity<Chantier>()
                .HasOne(c => c.Client).WithMany(c => c.Chantiers)
                .HasForeignKey(c => c.ClientId).OnDelete(DeleteBehavior.Restrict);

            modelBuilder.Entity<Chantier>()
                .HasOne(c => c.ChefChantier).WithMany()
                .HasForeignKey(c => c.ChefChantierId).OnDelete(DeleteBehavior.Restrict);

            modelBuilder.Entity<Chantier>()
                .HasOne(c => c.ConducteurTravaux).WithMany()
                .HasForeignKey(c => c.ConducteurTravauxId).OnDelete(DeleteBehavior.Restrict);

            // ── Phases ─────────────────────────────────────────────────────────
            modelBuilder.Entity<PhaseChantierEntity>()
                .HasOne(p => p.Chantier).WithMany(c => c.Phases)
                .HasForeignKey(p => p.ChantierId).OnDelete(DeleteBehavior.Cascade);

            // ── Tâches ─────────────────────────────────────────────────────────
            modelBuilder.Entity<TacheChantier>()
                .HasOne(t => t.Chantier).WithMany(c => c.Taches)
                .HasForeignKey(t => t.ChantierId).OnDelete(DeleteBehavior.Cascade);

            modelBuilder.Entity<TacheChantier>()
                .HasOne(t => t.Phase).WithMany(p => p.Taches)
                .HasForeignKey(t => t.PhaseId).OnDelete(DeleteBehavior.Restrict);

            modelBuilder.Entity<TacheChantier>()
                .HasOne(t => t.Responsable).WithMany()
                .HasForeignKey(t => t.ResponsableId).OnDelete(DeleteBehavior.Restrict);

            modelBuilder.Entity<TacheChantier>()
                .HasOne(t => t.TacheParente).WithMany(t => t.SousTaches)
                .HasForeignKey(t => t.TacheParenteId).OnDelete(DeleteBehavior.Restrict);

            // ── Journal ────────────────────────────────────────────────────────
            modelBuilder.Entity<JournalChantier>()
                .HasOne(j => j.Chantier).WithMany(c => c.Journal)
                .HasForeignKey(j => j.ChantierId).OnDelete(DeleteBehavior.Cascade);

            modelBuilder.Entity<JournalChantier>()
                .HasOne(j => j.Redacteur).WithMany()
                .HasForeignKey(j => j.RedacteurId).OnDelete(DeleteBehavior.Restrict);

            // ── Documents ──────────────────────────────────────────────────────
            modelBuilder.Entity<DocumentChantier>()
                .HasOne(d => d.Chantier).WithMany(c => c.Documents)
                .HasForeignKey(d => d.ChantierId).OnDelete(DeleteBehavior.Cascade);

            modelBuilder.Entity<DocumentChantier>()
                .HasOne(d => d.UploadPar).WithMany()
                .HasForeignKey(d => d.UploadParId).OnDelete(DeleteBehavior.Restrict);

            // ── Dépenses Chantier ──────────────────────────────────────────────
            modelBuilder.Entity<DepenseChantier>()
                .HasOne(d => d.Chantier).WithMany(c => c.Depenses)
                .HasForeignKey(d => d.ChantierId).OnDelete(DeleteBehavior.Cascade);

            // ── Affectation Personnel ──────────────────────────────────────────
            // FIX : WithMany(e => e.Affectations) — évite le shadow FK EmployeId1
            modelBuilder.Entity<AffectationPersonnel>()
                .HasOne(a => a.Employe).WithMany(e => e.Affectations)
                .HasForeignKey(a => a.EmployeId).OnDelete(DeleteBehavior.Restrict);

            modelBuilder.Entity<AffectationPersonnel>()
                .HasOne(a => a.Chantier).WithMany(c => c.AffectationsPersonnel)
                .HasForeignKey(a => a.ChantierId).OnDelete(DeleteBehavior.Cascade);

            // ── RH ─────────────────────────────────────────────────────────────
            modelBuilder.Entity<Pointage>()
                .HasOne(p => p.Employe).WithMany(e => e.Pointages)
                .HasForeignKey(p => p.EmployeId).OnDelete(DeleteBehavior.Cascade);

            modelBuilder.Entity<Pointage>()
                .HasOne(p => p.Chantier).WithMany()
                .HasForeignKey(p => p.ChantierId).OnDelete(DeleteBehavior.Restrict);

            modelBuilder.Entity<DemandeConge>()
                .HasOne(d => d.Employe).WithMany(e => e.DemandesConge)
                .HasForeignKey(d => d.EmployeId).OnDelete(DeleteBehavior.Cascade);

            modelBuilder.Entity<BulletinPaie>()
                .HasOne(b => b.Employe).WithMany(e => e.BulletinsPaie)
                .HasForeignKey(b => b.EmployeId).OnDelete(DeleteBehavior.Cascade);

            modelBuilder.Entity<LigneBulletinPaie>()
                .HasOne(l => l.BulletinPaie).WithMany(b => b.Lignes)
                .HasForeignKey(l => l.BulletinPaieId).OnDelete(DeleteBehavior.Cascade);

            // ── Fournisseurs & Achats ──────────────────────────────────────────
            modelBuilder.Entity<BonCommande>()
                .HasOne(b => b.Fournisseur).WithMany(f => f.BonsCommande)
                .HasForeignKey(b => b.FournisseurId).OnDelete(DeleteBehavior.Restrict);

            modelBuilder.Entity<BonCommande>()
                .HasOne(b => b.Chantier).WithMany()
                .HasForeignKey(b => b.ChantierId).OnDelete(DeleteBehavior.Restrict);

            modelBuilder.Entity<LigneBonCommande>()
                .HasOne(l => l.BonCommande).WithMany(b => b.Lignes)
                .HasForeignKey(l => l.BonCommandeId).OnDelete(DeleteBehavior.Cascade);

            // Note : la FK dans LigneBonCommande s'appelle MateriauId (singulier)
            modelBuilder.Entity<LigneBonCommande>()
                .HasOne(l => l.Materiaux).WithMany(m => m.LignesCommande)
                .HasForeignKey(l => l.MateriauId).OnDelete(DeleteBehavior.Restrict);

            modelBuilder.Entity<BonReception>()
                .HasOne(b => b.BonCommande).WithMany(b => b.BonsReception)
                .HasForeignKey(b => b.BonCommandeId).OnDelete(DeleteBehavior.Cascade);

            modelBuilder.Entity<BonReception>()
                .HasOne(b => b.RecuPar).WithMany()
                .HasForeignKey(b => b.RecuParId).OnDelete(DeleteBehavior.Restrict);

            modelBuilder.Entity<LigneBonReception>()
                .HasOne(l => l.BonReception).WithMany(b => b.Lignes)
                .HasForeignKey(l => l.BonReceptionId).OnDelete(DeleteBehavior.Cascade);

            modelBuilder.Entity<LigneBonReception>()
                .HasOne(l => l.Materiaux).WithMany()
                .HasForeignKey(l => l.MateriauId).OnDelete(DeleteBehavior.Restrict);

            // ── Stock ──────────────────────────────────────────────────────────
            modelBuilder.Entity<Materiaux>()
                .HasOne(m => m.FournisseurPrincipal).WithMany(f => f.Materiaux)
                .HasForeignKey(m => m.FournisseurPrincipalId).OnDelete(DeleteBehavior.Restrict);

            // FIX : WithMany(m => m.Mouvements) — évite le shadow FK MateriauxId1
            modelBuilder.Entity<MouvementStock>()
                .HasOne(m => m.Materiaux).WithMany(m => m.Mouvements)
                .HasForeignKey(m => m.MateriauxId).OnDelete(DeleteBehavior.Restrict);

            modelBuilder.Entity<MouvementStock>()
                .HasOne(m => m.Chantier).WithMany(c => c.MouvementsStock)
                .HasForeignKey(m => m.ChantierId).OnDelete(DeleteBehavior.Restrict);

            modelBuilder.Entity<MouvementStock>()
                .HasOne(m => m.BonCommande).WithMany()
                .HasForeignKey(m => m.BonCommandeId).OnDelete(DeleteBehavior.Restrict);

            modelBuilder.Entity<MouvementStock>()
                .HasOne(m => m.EffectuePar).WithMany()
                .HasForeignKey(m => m.EffectueParId).OnDelete(DeleteBehavior.Restrict);

            modelBuilder.Entity<Equipement>()
                .HasOne(e => e.FournisseurLocation).WithMany()
                .HasForeignKey(e => e.FournisseurLocationId).OnDelete(DeleteBehavior.Restrict);

            modelBuilder.Entity<AffectationEquipement>()
                .HasOne(a => a.Equipement).WithMany(e => e.Affectations)
                .HasForeignKey(a => a.EquipementId).OnDelete(DeleteBehavior.Cascade);

            modelBuilder.Entity<AffectationEquipement>()
                .HasOne(a => a.Chantier).WithMany(c => c.AffectationsEquipement)
                .HasForeignKey(a => a.ChantierId).OnDelete(DeleteBehavior.Restrict);

            modelBuilder.Entity<MaintenanceEquipement>()
                .HasOne(m => m.Equipement).WithMany(e => e.Maintenances)
                .HasForeignKey(m => m.EquipementId).OnDelete(DeleteBehavior.Cascade);

            // ── Commercial ─────────────────────────────────────────────────────
            modelBuilder.Entity<SousTraitant>()
                .HasMany(s => s.Contrats).WithOne(c => c.SousTraitant)
                .HasForeignKey(c => c.SousTraitantId).OnDelete(DeleteBehavior.Restrict);

            modelBuilder.Entity<ContratSousTraitant>()
                .HasOne(c => c.Chantier).WithMany(c => c.ContratsSousTraitants)
                .HasForeignKey(c => c.ChantierId).OnDelete(DeleteBehavior.Restrict);

            modelBuilder.Entity<Devis>()
                .HasOne(d => d.Client).WithMany(c => c.Devis)
                .HasForeignKey(d => d.ClientId).OnDelete(DeleteBehavior.Restrict);

            modelBuilder.Entity<Devis>()
                .HasOne(d => d.Chantier).WithMany(c => c.Devis)
                .HasForeignKey(d => d.ChantierId).OnDelete(DeleteBehavior.Restrict);

            modelBuilder.Entity<LigneDevis>()
                .HasOne(l => l.Devis).WithMany(d => d.Lignes)
                .HasForeignKey(l => l.DevisId).OnDelete(DeleteBehavior.Cascade);

            modelBuilder.Entity<Facture>()
                .HasOne(f => f.Client).WithMany(c => c.Factures)
                .HasForeignKey(f => f.ClientId).OnDelete(DeleteBehavior.Restrict);

            modelBuilder.Entity<Facture>()
                .HasOne(f => f.Chantier).WithMany(c => c.Factures)
                .HasForeignKey(f => f.ChantierId).OnDelete(DeleteBehavior.Restrict);

            modelBuilder.Entity<Facture>()
                .HasOne(f => f.Devis).WithMany(d => d.Factures)
                .HasForeignKey(f => f.DevisId).OnDelete(DeleteBehavior.Restrict);

            modelBuilder.Entity<LigneFacture>()
                .HasOne(l => l.Facture).WithMany(f => f.Lignes)
                .HasForeignKey(l => l.FactureId).OnDelete(DeleteBehavior.Cascade);

            modelBuilder.Entity<Paiement>()
                .HasOne(p => p.Facture).WithMany(f => f.Paiements)
                .HasForeignKey(p => p.FactureId).OnDelete(DeleteBehavior.Restrict);

            modelBuilder.Entity<Paiement>()
                .HasOne(p => p.CompteBancaire).WithMany()
                .HasForeignKey(p => p.CompteBancaireId).OnDelete(DeleteBehavior.Restrict);

            modelBuilder.Entity<TransactionFinanciere>()
                .HasOne(t => t.CompteBancaire).WithMany(c => c.Transactions)
                .HasForeignKey(t => t.CompteBancaireId).OnDelete(DeleteBehavior.Restrict);

            modelBuilder.Entity<TransactionFinanciere>()
                .HasOne(t => t.Chantier).WithMany()
                .HasForeignKey(t => t.ChantierId).OnDelete(DeleteBehavior.Restrict);

            // ═══════════════════════════════════════════════════════════════════
            // FIX : Précision décimale sur toutes les propriétés sans [Column]
            // ═══════════════════════════════════════════════════════════════════
            modelBuilder.Entity<Entreprise>()
                .Property(e => e.TauxTVA).HasColumnType("decimal(5,2)");

            modelBuilder.Entity<Client>()
                .Property(c => c.PlafondCredit).HasColumnType("decimal(18,2)");

            modelBuilder.Entity<Fournisseur>(b =>
            {
                b.Property(f => f.NoteQualite).HasColumnType("decimal(3,1)");
                b.Property(f => f.NoteDelai).HasColumnType("decimal(3,1)");
                b.Property(f => f.NotePrix).HasColumnType("decimal(3,1)");
            });

            modelBuilder.Entity<SousTraitant>()
                .Property(s => s.NoteGlobale).HasColumnType("decimal(3,1)");

            modelBuilder.Entity<JournalChantier>(b =>
            {
                b.Property(j => j.HeuresTravaillees).HasColumnType("decimal(6,2)");
                b.Property(j => j.HeuresArret).HasColumnType("decimal(6,2)");
                b.Property(j => j.Temperature).HasColumnType("decimal(5,1)");
            });

            modelBuilder.Entity<Pointage>(b =>
            {
                b.Property(p => p.HeuresNormales).HasColumnType("decimal(6,2)");
                b.Property(p => p.HeuresSupplementaires).HasColumnType("decimal(6,2)");
                b.Property(p => p.HeuresNuit).HasColumnType("decimal(6,2)");
            });

            modelBuilder.Entity<BulletinPaie>(b =>
            {
                b.Property(bp => bp.HeuresNormales).HasColumnType("decimal(6,2)");
                b.Property(bp => bp.HeuresSupplementaires).HasColumnType("decimal(6,2)");
            });

            modelBuilder.Entity<Equipement>(b =>
            {
                b.Property(e => e.CompteurHeures).HasColumnType("decimal(10,2)");
                b.Property(e => e.CompteurKm).HasColumnType("decimal(10,2)");
            });

            modelBuilder.Entity<AffectationEquipement>()
                .Property(a => a.HeuresUtilisees).HasColumnType("decimal(10,2)");

            // ── Index de performance ───────────────────────────────────────────
            modelBuilder.Entity<Chantier>()
                .HasIndex(c => c.Code).IsUnique();

            modelBuilder.Entity<Client>()
                .HasIndex(c => c.Email);

            modelBuilder.Entity<Employe>()
                .HasIndex(e => e.Matricule).IsUnique();

            modelBuilder.Entity<Fournisseur>()
                .HasIndex(f => f.Code);

            modelBuilder.Entity<Materiaux>()
                .HasIndex(m => m.Code);

            // ── Seed data – Id FIXE obligatoire pour HasData ───────────────────
            var entrepriseId = Guid.Parse("00000000-0000-0000-0000-000000000001");

            modelBuilder.Entity<Entreprise>().HasData(new Entreprise
            {
                Id = entrepriseId,
                Nom = "Teranga Build",
                RaisonSociale = "Teranga Build SARL",
                Telephone = "+221 33 123 45 67",
                Adresse = "Dakar, Sénégal",
                Devise = "XOF",
                TauxTVA = 18m
            });

            // ── Utilisateurs de test (mot de passe = SHA256 en Base64) ──────────
            // SuperAdmin — mot de passe : SuperAdmin@2026
            // Admin       — mot de passe : Admin@2026
            // Chef de chantier — mot de passe : Chef@2026
            // Conducteur de travaux — mot de passe : Conducteur@2026
            // Comptable   — mot de passe : Comptable@2026
            modelBuilder.Entity<Utilisateur>().HasData(
                new Utilisateur
                {
                    Id            = Guid.Parse("00000000-0000-0000-0001-000000000001"),
                    Nom           = "Diallo",
                    Prenom        = "Amadou",
                    Email         = "superadmin@terangabuild.sn",
                    Telephone     = "+221 77 100 00 01",
                    MotDePasseHash = "72EpKQx9Nx2iWYzUwelyVRQ5fRjrq8oRjCBt8exsWhE=",
                    Role          = RoleUtilisateur.SuperAdmin,
                    Statut        = StatutGeneral.Actif,
                    EstActif      = true,
                    EntrepriseId  = entrepriseId,
                },
                new Utilisateur
                {
                    Id            = Guid.Parse("00000000-0000-0000-0001-000000000002"),
                    Nom           = "Ndiaye",
                    Prenom        = "Fatou",
                    Email         = "admin@terangabuild.sn",
                    Telephone     = "+221 77 100 00 02",
                    MotDePasseHash = "o2rvWhHEBz++YDFPyd9TCp1fmGUzWU0fUZB0L/ng5Ag=",
                    Role          = RoleUtilisateur.Admin,
                    Statut        = StatutGeneral.Actif,
                    EstActif      = true,
                    EntrepriseId  = entrepriseId,
                },
                new Utilisateur
                {
                    Id            = Guid.Parse("00000000-0000-0000-0001-000000000003"),
                    Nom           = "Sow",
                    Prenom        = "Ibrahima",
                    Email         = "chef@terangabuild.sn",
                    Telephone     = "+221 77 100 00 03",
                    MotDePasseHash = "y8S4TpFrI6S16rcxSTUoek3P3deENMoEoymjufhIuxY=",
                    Role          = RoleUtilisateur.ChefChantier,
                    Statut        = StatutGeneral.Actif,
                    EstActif      = true,
                    EntrepriseId  = entrepriseId,
                },
                new Utilisateur
                {
                    Id            = Guid.Parse("00000000-0000-0000-0001-000000000004"),
                    Nom           = "Ba",
                    Prenom        = "Mariama",
                    Email         = "conducteur@terangabuild.sn",
                    Telephone     = "+221 77 100 00 04",
                    MotDePasseHash = "UmYqWZ7g6mksRgHkh34gaHzj0+vvd6uJuAzV1L0Tr8c=",
                    Role          = RoleUtilisateur.ConducteurTravaux,
                    Statut        = StatutGeneral.Actif,
                    EstActif      = true,
                    EntrepriseId  = entrepriseId,
                },
                new Utilisateur
                {
                    Id            = Guid.Parse("00000000-0000-0000-0001-000000000005"),
                    Nom           = "Fall",
                    Prenom        = "Ousmane",
                    Email         = "comptable@terangabuild.sn",
                    Telephone     = "+221 77 100 00 05",
                    MotDePasseHash = "qwrgAEHqRsP18PPVFGGWUwJG0T0DztmOuJ9DD4itFo0=",
                    Role          = RoleUtilisateur.Comptable,
                    Statut        = StatutGeneral.Actif,
                    EstActif      = true,
                    EntrepriseId  = entrepriseId,
                }
            );

            // ── Seed Clients ───────────────────────────────────────────────────
            var clientId1 = Guid.Parse("10000000-0000-0000-0000-000000000001");
            var clientId2 = Guid.Parse("10000000-0000-0000-0000-000000000002");
            var clientId3 = Guid.Parse("10000000-0000-0000-0000-000000000003");

            modelBuilder.Entity<Client>().HasData(
                new Client
                {
                    Id = clientId1, Code = "CLI-001",
                    RaisonSociale = "Groupe Mansour BTP",
                    TypeClient = "Entreprise",
                    Telephone = "+221 77 234 56 78",
                    Email = "contact@mansour-btp.sn",
                    Adresse = "Plateau, Rue 10", Ville = "Dakar", Pays = "Sénégal",
                    NINEA = "002345678 2A3",
                    Statut = StatutGeneral.Actif,
                    EntrepriseId = entrepriseId,
                    CreeLe = new DateTime(2024, 1, 15, 0, 0, 0, DateTimeKind.Utc),
                },
                new Client
                {
                    Id = clientId2, Code = "CLI-002",
                    RaisonSociale = "Aminata Diallo",
                    TypeClient = "Particulier",
                    Telephone = "+221 76 345 67 89",
                    Email = "aminata.diallo@gmail.com",
                    Adresse = "Cité Malick Sy", Ville = "Thiès", Pays = "Sénégal",
                    Statut = StatutGeneral.Actif,
                    EntrepriseId = entrepriseId,
                    CreeLe = new DateTime(2024, 3, 10, 0, 0, 0, DateTimeKind.Utc),
                },
                new Client
                {
                    Id = clientId3, Code = "CLI-003",
                    RaisonSociale = "Ministère de l'Habitat",
                    TypeClient = "Administration",
                    Telephone = "+221 33 823 00 00",
                    Email = "contact@habitat.gouv.sn",
                    Ville = "Dakar", Pays = "Sénégal",
                    Statut = StatutGeneral.Actif,
                    EntrepriseId = entrepriseId,
                    CreeLe = new DateTime(2023, 11, 20, 0, 0, 0, DateTimeKind.Utc),
                }
            );

            // ── Seed Chantiers ─────────────────────────────────────────────────
            var chantierId1 = Guid.Parse("20000000-0000-0000-0000-000000000001");
            var chantierId2 = Guid.Parse("20000000-0000-0000-0000-000000000002");

            modelBuilder.Entity<Chantier>().HasData(
                new Chantier
                {
                    Id = chantierId1, Code = "CH-2026-001",
                    Nom = "Résidence Les Baobabs",
                    Description = "Construction d'un immeuble R+6 de 24 appartements.",
                    Type = TypeChantier.ConstructionNeuve,
                    Statut = StatutChantier.EnCours,
                    Adresse = "Route des Almadies, Lot 47", Ville = "Dakar", Region = "Dakar",
                    BudgetPrevisionnel = 185_000_000m,
                    PourcentageAvancement = 72m,
                    DateDebutPrevue = new DateTime(2025, 9, 1, 0, 0, 0, DateTimeKind.Utc),
                    DateFinPrevue = new DateTime(2026, 8, 31, 0, 0, 0, DateTimeKind.Utc),
                    ClientId = clientId1,
                    EntrepriseId = entrepriseId,
                    CreeLe = new DateTime(2025, 8, 1, 0, 0, 0, DateTimeKind.Utc),
                },
                new Chantier
                {
                    Id = chantierId2, Code = "CH-2026-002",
                    Nom = "Immeuble Commercial Plateau",
                    Description = "Réhabilitation et extension d'un immeuble de bureaux.",
                    Type = TypeChantier.Rehabilitation,
                    Statut = StatutChantier.EnCours,
                    Adresse = "Avenue Léopold Sédar Senghor", Ville = "Dakar", Region = "Dakar",
                    BudgetPrevisionnel = 320_000_000m,
                    PourcentageAvancement = 45m,
                    DateDebutPrevue = new DateTime(2025, 11, 15, 0, 0, 0, DateTimeKind.Utc),
                    DateFinPrevue = new DateTime(2027, 5, 30, 0, 0, 0, DateTimeKind.Utc),
                    ClientId = clientId2,
                    EntrepriseId = entrepriseId,
                    CreeLe = new DateTime(2025, 10, 1, 0, 0, 0, DateTimeKind.Utc),
                }
            );
        }
    }
}
