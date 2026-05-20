using Microsoft.EntityFrameworkCore;
using TerangaBuild.Server.Data;
using TerangaBuild.Server.Models.Dtos;
using TerangaBuild.Server.Models.Entities.Commercial;
using TerangaBuild.Server.Models.Enums;
using TerangaBuild.Server.Models.Responses;
using TerangaBuild.Server.Services.Interfaces;

namespace TerangaBuild.Server.Services
{
    public class SousTraitantService : ISousTraitantService
    {
        private readonly ApplicationDbContext _db;
        public SousTraitantService(ApplicationDbContext db) => _db = db;

        public async Task<ApiResponse<PagedResult<SousTraitantListDto>>> GetPagedAsync(int page, int pageSize, Guid entrepriseId, string? search = null)
        {
            var query = _db.SousTraitants
                .Include(s => s.Contrats)
                .Where(s => s.EntrepriseId == entrepriseId && !s.EstSupprime)
                .AsQueryable();

            if (!string.IsNullOrWhiteSpace(search))
                query = query.Where(s => s.RaisonSociale.Contains(search) || (s.Telephone != null && s.Telephone.Contains(search)));

            var total = await query.CountAsync();
            var items = await query
                .OrderBy(s => s.RaisonSociale)
                .Skip((page - 1) * pageSize)
                .Take(pageSize)
                .Select(s => new SousTraitantListDto
                {
                    Id = s.Id,
                    RaisonSociale = s.RaisonSociale,
                    TypeSousTraitance = s.Specialite,
                    Telephone = s.Telephone,
                    Email = s.Email,
                    Statut = s.Statut,
                    NombreContrats = s.Contrats.Count(c => !c.EstSupprime)
                })
                .ToListAsync();

            return ApiResponse<PagedResult<SousTraitantListDto>>.Ok(
                new PagedResult<SousTraitantListDto> { Items = items, TotalCount = total, Page = page, PageSize = pageSize });
        }

        public async Task<ApiResponse<SousTraitantDto>> GetByIdAsync(Guid id, Guid entrepriseId)
        {
            var st = await _db.SousTraitants
                .FirstOrDefaultAsync(s => s.Id == id && s.EntrepriseId == entrepriseId && !s.EstSupprime);

            if (st == null)
                return ApiResponse<SousTraitantDto>.Fail("Sous-traitant introuvable.");

            return ApiResponse<SousTraitantDto>.Ok(MapToDto(st));
        }

        public async Task<ApiResponse<SousTraitantDto>> CreateAsync(CreateSousTraitantDto dto, Guid entrepriseId)
        {
            var count = await _db.SousTraitants.CountAsync(s => s.EntrepriseId == entrepriseId);
            var code = $"ST-{(count + 1):D3}";

            var st = new SousTraitant
            {
                Id = Guid.NewGuid(),
                EntrepriseId = entrepriseId,
                Code = code,
                RaisonSociale = dto.RaisonSociale,
                Specialite = dto.TypeSousTraitance,
                NINEA = dto.NINEA,
                Adresse = dto.Adresse,
                Telephone = dto.Telephone,
                Email = dto.Email,
                ResponsableNom = dto.ContactNom,
                ResponsableTelephone = dto.ContactTelephone,
                Notes = dto.Notes,
                Statut = StatutGeneral.Actif,
                CreeLe = DateTime.UtcNow
            };

            _db.SousTraitants.Add(st);
            await _db.SaveChangesAsync();

            return ApiResponse<SousTraitantDto>.Ok(MapToDto(st));
        }

        public async Task<ApiResponse<SousTraitantDto>> UpdateAsync(Guid id, UpdateSousTraitantDto dto, Guid entrepriseId)
        {
            var st = await _db.SousTraitants
                .FirstOrDefaultAsync(s => s.Id == id && s.EntrepriseId == entrepriseId && !s.EstSupprime);

            if (st == null)
                return ApiResponse<SousTraitantDto>.Fail("Sous-traitant introuvable.");

            if (dto.RaisonSociale != null) st.RaisonSociale = dto.RaisonSociale;
            if (dto.Telephone != null) st.Telephone = dto.Telephone;
            if (dto.Email != null) st.Email = dto.Email;
            if (dto.ContactNom != null) st.ResponsableNom = dto.ContactNom;
            if (dto.ContactTelephone != null) st.ResponsableTelephone = dto.ContactTelephone;
            if (dto.NoteQualite.HasValue) st.NoteGlobale = dto.NoteQualite;
            if (dto.Notes != null) st.Notes = dto.Notes;
            if (dto.Statut.HasValue) st.Statut = dto.Statut.Value;

            st.ModifieLe = DateTime.UtcNow;
            await _db.SaveChangesAsync();

            return ApiResponse<SousTraitantDto>.Ok(MapToDto(st));
        }

        public async Task<ApiResponse<bool>> DeleteAsync(Guid id, Guid entrepriseId)
        {
            var st = await _db.SousTraitants
                .FirstOrDefaultAsync(s => s.Id == id && s.EntrepriseId == entrepriseId && !s.EstSupprime);

            if (st == null)
                return ApiResponse<bool>.Fail("Sous-traitant introuvable.");

            st.EstSupprime = true;
            st.SupprimeLe = DateTime.UtcNow;
            await _db.SaveChangesAsync();

            return ApiResponse<bool>.Ok(true, "Sous-traitant supprimé.");
        }

        public async Task<ApiResponse<ContratSousTraitantDto>> CreerContratAsync(CreateContratSousTraitantDto dto, Guid entrepriseId, Guid userId)
        {
            var annee = DateTime.UtcNow.Year;
            var count = await _db.ContratsSousTraitant.CountAsync(c => c.EntrepriseId == entrepriseId && c.CreeLe.Year == annee);
            var numero = $"CST-{annee}-{(count + 1):D3}";

            var contrat = new ContratSousTraitant
            {
                Id = Guid.NewGuid(),
                EntrepriseId = entrepriseId,
                Numero = numero,
                SousTraitantId = dto.SousTraitantId,
                ChantierId = dto.ChantierId,
                Objet = dto.Objet,
                DateDebut = dto.DateDebut,
                DateFin = dto.DateFin,
                MontantContrat = dto.MontantContrat,
                Notes = dto.Notes,
                CreePar = userId.ToString(),
                CreeLe = DateTime.UtcNow
            };

            _db.ContratsSousTraitant.Add(contrat);
            await _db.SaveChangesAsync();

            await _db.Entry(contrat).Reference(c => c.SousTraitant).LoadAsync();
            await _db.Entry(contrat).Reference(c => c.Chantier).LoadAsync();

            return ApiResponse<ContratSousTraitantDto>.Ok(MapContratToDto(contrat));
        }

        public async Task<ApiResponse<List<ContratSousTraitantDto>>> GetContratsAsync(Guid sousTraitantId, Guid entrepriseId)
        {
            var contrats = await _db.ContratsSousTraitant
                .Include(c => c.SousTraitant)
                .Include(c => c.Chantier)
                .Where(c => c.SousTraitantId == sousTraitantId && c.EntrepriseId == entrepriseId && !c.EstSupprime)
                .ToListAsync();

            return ApiResponse<List<ContratSousTraitantDto>>.Ok(contrats.Select(MapContratToDto).ToList());
        }

        private static SousTraitantDto MapToDto(SousTraitant st) => new()
        {
            Id = st.Id,
            RaisonSociale = st.RaisonSociale,
            TypeSousTraitance = st.Specialite,
            NINEA = st.NINEA,
            Adresse = st.Adresse,
            Telephone = st.Telephone,
            Email = st.Email,
            ContactNom = st.ResponsableNom,
            ContactTelephone = st.ResponsableTelephone,
            NoteQualite = st.NoteGlobale,
            Notes = st.Notes,
            Statut = st.Statut,
            CreeLe = st.CreeLe
        };

        private static ContratSousTraitantDto MapContratToDto(ContratSousTraitant c) => new()
        {
            Id = c.Id,
            Numero = c.Numero,
            Objet = c.Objet,
            Statut = c.Statut,
            TypeTravaux = c.SousTraitant?.Specialite ?? default,
            DateDebut = c.DateDebut,
            DateFin = c.DateFin,
            MontantContrat = c.MontantContrat,
            MontantPaye = c.MontantPaye,
            ResteAPayer = c.MontantContrat - c.MontantPaye,
            Notes = c.Notes,
            SousTraitantId = c.SousTraitantId,
            SousTraitantNom = c.SousTraitant?.RaisonSociale ?? string.Empty,
            ChantierId = c.ChantierId,
            ChantierNom = c.Chantier?.Nom ?? string.Empty,
            CreeLe = c.CreeLe
        };
    }
}
