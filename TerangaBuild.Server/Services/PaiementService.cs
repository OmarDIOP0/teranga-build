using Microsoft.EntityFrameworkCore;
using TerangaBuild.Server.Data;
using TerangaBuild.Server.Models.Dtos;
using TerangaBuild.Server.Models.Entities.Commercial;
using TerangaBuild.Server.Models.Enums;
using TerangaBuild.Server.Models.Responses;
using TerangaBuild.Server.Repositories.Interfaces;
using TerangaBuild.Server.Services.Interfaces;

namespace TerangaBuild.Server.Services
{
    public class PaiementService : IPaiementService
    {
        private readonly IPaiementRepository _paiementRepo;
        private readonly IFactureRepository _factureRepo;
        private readonly IUnitOfWork _unitOfWork;
        private readonly ApplicationDbContext _context;

        public PaiementService(IPaiementRepository paiementRepo, IFactureRepository factureRepo,
            IUnitOfWork unitOfWork, ApplicationDbContext context)
        {
            _paiementRepo = paiementRepo; _factureRepo = factureRepo;
            _unitOfWork = unitOfWork; _context = context;
        }

        public async Task<ApiResponse<PaiementDto>> EnregistrerAsync(CreatePaiementDto dto, Guid entrepriseId)
        {
            var facture = await _factureRepo.GetWithDetailsAsync(dto.FactureId);
            if (facture == null || facture.EntrepriseId != entrepriseId)
                return ApiResponse<PaiementDto>.Fail("Facture introuvable.");

            if (dto.Montant <= 0) return ApiResponse<PaiementDto>.Fail("Le montant doit être positif.");
            if (dto.Montant > facture.ResteAPayer)
                return ApiResponse<PaiementDto>.Fail($"Le montant dépasse le reste à payer ({facture.ResteAPayer:N0} FCFA).");

            var count = await _context.Paiements.CountAsync(p => p.Facture.EntrepriseId == entrepriseId) + 1;
            var reference = $"PAI-{DateTime.UtcNow.Year}-{count:D4}";

            var paiement = new Paiement
            {
                Reference = reference,
                FactureId = dto.FactureId,
                Montant = dto.Montant,
                DatePaiement = dto.DatePaiement,
                ModePaiement = dto.Mode,
                Notes = dto.Notes,
                ReferenceVirement = dto.Reference,
                EstValide = true,
                EntrepriseId = entrepriseId
            };

            await _paiementRepo.AddAsync(paiement);

            // Mettre à jour la facture
            facture.MontantPaye += dto.Montant;
            facture.ResteAPayer = facture.MontantNetAPayer - facture.MontantPaye;

            if (facture.ResteAPayer <= 0)
                facture.Statut = StatutFacture.Payee;
            else if (facture.MontantPaye > 0)
                facture.Statut = StatutFacture.PartielementPayee;

            await _unitOfWork.SaveChangesAsync();

            return ApiResponse<PaiementDto>.Created(new PaiementDto
            {
                Id = paiement.Id, FactureId = paiement.FactureId,
                FactureNumero = facture.Numero,
                Montant = paiement.Montant, DatePaiement = paiement.DatePaiement,
                Mode = paiement.ModePaiement,
                Reference = paiement.ReferenceVirement,
                Notes = paiement.Notes, CreeLe = paiement.CreeLe
            });
        }

        public async Task<ApiResponse<IEnumerable<PaiementDto>>> GetByFactureAsync(Guid factureId)
        {
            var items = await _context.Paiements
                .Include(p => p.Facture)
                .Where(p => p.FactureId == factureId)
                .OrderByDescending(p => p.DatePaiement)
                .Select(p => new PaiementDto
                {
                    Id = p.Id, FactureId = p.FactureId, FactureNumero = p.Facture.Numero,
                    Montant = p.Montant, DatePaiement = p.DatePaiement, Mode = p.ModePaiement,
                    Reference = p.ReferenceVirement, Notes = p.Notes, CreeLe = p.CreeLe
                }).ToListAsync();

            return ApiResponse<IEnumerable<PaiementDto>>.Ok(items);
        }

        public async Task<ApiResponse<IEnumerable<PaiementDto>>> GetByEntrepriseAsync(Guid entrepriseId)
        {
            var items = await _context.Paiements
                .Include(p => p.Facture).ThenInclude(f => f.Client)
                .Where(p => p.Facture.EntrepriseId == entrepriseId && !p.EstSupprime)
                .OrderByDescending(p => p.DatePaiement)
                .Select(p => new PaiementDto
                {
                    Id = p.Id, FactureId = p.FactureId, FactureNumero = p.Facture.Numero,
                    Montant = p.Montant, DatePaiement = p.DatePaiement, Mode = p.ModePaiement,
                    Reference = p.ReferenceVirement, Notes = p.Notes, CreeLe = p.CreeLe
                }).ToListAsync();

            return ApiResponse<IEnumerable<PaiementDto>>.Ok(items);
        }

        public async Task<ApiResponse<bool>> DeleteAsync(Guid id, Guid entrepriseId)
        {
            var paiement = await _context.Paiements.Include(p => p.Facture)
                .FirstOrDefaultAsync(p => p.Id == id && p.Facture.EntrepriseId == entrepriseId);
            if (paiement == null) return ApiResponse<bool>.Fail("Paiement introuvable.");

            var facture = paiement.Facture;
            facture.MontantPaye -= paiement.Montant;
            facture.ResteAPayer = facture.MontantNetAPayer - facture.MontantPaye;
            if (facture.MontantPaye <= 0)
                facture.Statut = StatutFacture.Emise;
            else
                facture.Statut = StatutFacture.PartielementPayee;

            paiement.EstSupprime = true;
            paiement.SupprimeLe = DateTime.UtcNow;
            await _unitOfWork.SaveChangesAsync();
            return ApiResponse<bool>.Ok(true, "Paiement annulé.");
        }
    }
}
