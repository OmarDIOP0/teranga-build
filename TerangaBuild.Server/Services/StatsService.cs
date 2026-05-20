using Microsoft.EntityFrameworkCore;
using TerangaBuild.Server.Data;
using TerangaBuild.Server.Models.Enums;
using TerangaBuild.Server.Models.Responses;
using TerangaBuild.Server.Services.Interfaces;

namespace TerangaBuild.Server.Services
{
    public class StatsService : IStatsService
    {
        private readonly ApplicationDbContext _context;

        public StatsService(ApplicationDbContext context)
        {
            _context = context;
        }

        public async Task<ApiResponse<DashboardResponse>> GetDashboardAsync(Guid entrepriseId)
        {
            var now = DateTime.UtcNow;
            var debutMois = new DateTime(now.Year, now.Month, 1);

            var chantiers = await _context.Chantiers
                .Where(c => c.EntrepriseId == entrepriseId && !c.EstSupprime).ToListAsync();

            var factures = await _context.Factures.Include(f => f.Client)
                .Where(f => f.EntrepriseId == entrepriseId && !f.EstSupprime).ToListAsync();

            var alertesStock = await _context.Materiaux
                .CountAsync(m => m.EntrepriseId == entrepriseId && !m.EstSupprime
                    && m.StockActuel <= m.SeuilAlerte);

            var equipementsEnMaintenance = await _context.Equipements
                .CountAsync(e => e.EntrepriseId == entrepriseId && !e.EstSupprime
                    && e.Statut == StatutEquipement.EnMaintenance);

            var tresorerie = await _context.ComptesBancaires
                .Where(c => c.EntrepriseId == entrepriseId && !c.EstSupprime)
                .SumAsync(c => c.SoldeActuel);

            var dashboard = new DashboardResponse
            {
                TotalChantiers = chantiers.Count,
                ChantiersEnCours = chantiers.Count(c => c.Statut == StatutChantier.EnCours),
                ChantiersTermines = chantiers.Count(c => c.Statut == StatutChantier.Termine),
                BudgetTotalChantiers = chantiers.Sum(c => c.BudgetPrevisionnel),
                MontantFactureTotalMois = factures
                    .Where(f => f.DateFacture >= debutMois).Sum(f => f.MontantTTC),
                MontantRecouvreTotal = factures.Sum(f => f.MontantPaye),
                TotalClients = await _context.Clients
                    .CountAsync(c => c.EntrepriseId == entrepriseId && !c.EstSupprime),
                TotalEmployes = await _context.Employes
                    .CountAsync(e => e.EntrepriseId == entrepriseId && !e.EstSupprime && e.Statut == StatutGeneral.Actif),
                TotalFournisseurs = await _context.Fournisseurs
                    .CountAsync(f => f.EntrepriseId == entrepriseId && !f.EstSupprime),
                DevisEnAttente = await _context.Devis
                    .CountAsync(d => d.EntrepriseId == entrepriseId && !d.EstSupprime
                        && (d.Statut == StatutDevis.Soumis || d.Statut == StatutDevis.EnNegociation)),
                FacturesEnRetard = factures.Count(f => f.DateEcheance < now && f.ResteAPayer > 0),
                AlertesStock = alertesStock,
                EquipementsEnMaintenance = equipementsEnMaintenance,
                TresorerieDisponible = tresorerie,
                TopChantiers = chantiers
                    .Where(c => c.Statut == StatutChantier.EnCours)
                    .OrderByDescending(c => c.BudgetPrevisionnel).Take(5)
                    .Select(c => new ChantierKpiItem
                    {
                        Id = c.Id, Code = c.Code, Nom = c.Nom,
                        Avancement = c.PourcentageAvancement,
                        Statut = c.Statut.ToString()
                    }).ToList(),
                DernièresFactures = factures
                    .OrderByDescending(f => f.DateFacture).Take(5)
                    .Select(f => new FactureKpiItem
                    {
                        Id = f.Id, Numero = f.Numero,
                        ClientNom = f.Client?.RaisonSociale ?? string.Empty,
                        MontantTTC = f.MontantTTC,
                        Statut = f.Statut.ToString(),
                        DateEcheance = f.DateEcheance
                    }).ToList()
            };

            return ApiResponse<DashboardResponse>.Ok(dashboard);
        }
    }
}
