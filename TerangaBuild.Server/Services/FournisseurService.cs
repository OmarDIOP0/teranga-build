using AutoMapper;
using Microsoft.EntityFrameworkCore;
using TerangaBuild.Server.Data;
using TerangaBuild.Server.Models.Dtos;
using TerangaBuild.Server.Models.Entities.Achat;
using TerangaBuild.Server.Models.Enums;
using TerangaBuild.Server.Models.Responses;
using TerangaBuild.Server.Repositories.Interfaces;
using TerangaBuild.Server.Services.Interfaces;

namespace TerangaBuild.Server.Services
{
    public class FournisseurService : IFournisseurService
    {
        private readonly IFournisseurRepository _repo;
        private readonly IUnitOfWork _unitOfWork;
        private readonly IMapper _mapper;
        private readonly ApplicationDbContext _context;

        public FournisseurService(IFournisseurRepository repo, IUnitOfWork unitOfWork,
            IMapper mapper, ApplicationDbContext context)
        {
            _repo = repo; _unitOfWork = unitOfWork; _mapper = mapper; _context = context;
        }

        public async Task<ApiResponse<PagedResult<FournisseurListDto>>> GetPagedAsync(FournisseurFilterDto filter, Guid entrepriseId)
        {
            var query = _context.Fournisseurs.Where(f => f.EntrepriseId == entrepriseId && !f.EstSupprime);
            if (!string.IsNullOrWhiteSpace(filter.Search))
                query = query.Where(f => f.RaisonSociale.Contains(filter.Search)
                    || (f.Email != null && f.Email.Contains(filter.Search)));
            if (!string.IsNullOrWhiteSpace(filter.Specialite))
                query = query.Where(f => f.Specialite != null && f.Specialite.Contains(filter.Specialite));
            if (filter.Statut.HasValue) query = query.Where(f => f.Statut == filter.Statut.Value);

            var total = await query.CountAsync();
            var items = await query.OrderBy(f => f.RaisonSociale)
                .Skip((filter.Page - 1) * filter.PageSize).Take(filter.PageSize)
                .Select(f => new FournisseurListDto
                {
                    Id = f.Id, Code = f.Code, RaisonSociale = f.RaisonSociale,
                    Specialite = f.Specialite, Telephone = f.Telephone,
                    Email = f.Email, Ville = f.Ville, Statut = f.Statut,
                    NoteGlobale = f.NoteQualite.HasValue && f.NoteDelai.HasValue && f.NotePrix.HasValue
                        ? (f.NoteQualite + f.NoteDelai + f.NotePrix) / 3 : null
                }).ToListAsync();

            return ApiResponse<PagedResult<FournisseurListDto>>.Ok(new PagedResult<FournisseurListDto>
            { Items = items, TotalCount = total, Page = filter.Page, PageSize = filter.PageSize });
        }

        public async Task<ApiResponse<FournisseurDto>> GetByIdAsync(Guid id, Guid entrepriseId)
        {
            var f = await _repo.GetByIdAsync(id);
            if (f == null || f.EntrepriseId != entrepriseId)
                return ApiResponse<FournisseurDto>.Fail("Fournisseur introuvable.");
            return ApiResponse<FournisseurDto>.Ok(_mapper.Map<FournisseurDto>(f));
        }

        public async Task<ApiResponse<FournisseurDto>> CreateAsync(CreateFournisseurDto dto, Guid entrepriseId)
        {
            var code = await _repo.GenerateCodeAsync(entrepriseId);
            var f = _mapper.Map<Fournisseur>(dto);
            f.Code = code; f.EntrepriseId = entrepriseId;
            await _repo.AddAsync(f);
            await _unitOfWork.SaveChangesAsync();
            return ApiResponse<FournisseurDto>.Created(_mapper.Map<FournisseurDto>(f));
        }

        public async Task<ApiResponse<FournisseurDto>> UpdateAsync(Guid id, UpdateFournisseurDto dto, Guid entrepriseId)
        {
            var f = await _repo.GetByIdAsync(id);
            if (f == null || f.EntrepriseId != entrepriseId)
                return ApiResponse<FournisseurDto>.Fail("Fournisseur introuvable.");

            if (dto.RaisonSociale != null) f.RaisonSociale = dto.RaisonSociale;
            if (dto.Specialite != null) f.Specialite = dto.Specialite;
            if (dto.NINEA != null) f.NINEA = dto.NINEA;
            if (dto.RC != null) f.RC = dto.RC;
            if (dto.Adresse != null) f.Adresse = dto.Adresse;
            if (dto.Ville != null) f.Ville = dto.Ville;
            if (dto.Telephone != null) f.Telephone = dto.Telephone;
            if (dto.Email != null) f.Email = dto.Email;
            if (dto.ContactNom != null) f.ContactNom = dto.ContactNom;
            if (dto.ContactTelephone != null) f.ContactTelephone = dto.ContactTelephone;
            if (dto.DelaiLivraisonJours.HasValue) f.DelaiLivraisonJours = dto.DelaiLivraisonJours.Value;
            if (dto.DelaiPaiementJours.HasValue) f.DelaiPaiementJours = dto.DelaiPaiementJours.Value;
            if (dto.NoteQualite.HasValue) f.NoteQualite = dto.NoteQualite;
            if (dto.NoteDelai.HasValue) f.NoteDelai = dto.NoteDelai;
            if (dto.NotePrix.HasValue) f.NotePrix = dto.NotePrix;
            if (dto.Notes != null) f.Notes = dto.Notes;
            if (dto.Statut.HasValue) f.Statut = dto.Statut.Value;
            f.ModifieLe = DateTime.UtcNow;

            await _unitOfWork.SaveChangesAsync();
            return ApiResponse<FournisseurDto>.Ok(_mapper.Map<FournisseurDto>(f));
        }

        public async Task<ApiResponse<bool>> DeleteAsync(Guid id, Guid entrepriseId)
        {
            var f = await _repo.GetByIdAsync(id);
            if (f == null || f.EntrepriseId != entrepriseId)
                return ApiResponse<bool>.Fail("Fournisseur introuvable.");
            f.EstSupprime = true; f.SupprimeLe = DateTime.UtcNow;
            await _unitOfWork.SaveChangesAsync();
            return ApiResponse<bool>.Ok(true, "Fournisseur supprimé.");
        }

        public async Task<ApiResponse<IEnumerable<FournisseurListDto>>> GetAllAsync(Guid entrepriseId)
        {
            var items = await _context.Fournisseurs
                .Where(f => f.EntrepriseId == entrepriseId && !f.EstSupprime && f.Statut == StatutGeneral.Actif)
                .OrderBy(f => f.RaisonSociale)
                .Select(f => new FournisseurListDto
                {
                    Id = f.Id, Code = f.Code, RaisonSociale = f.RaisonSociale,
                    Specialite = f.Specialite, Telephone = f.Telephone,
                    Email = f.Email, Ville = f.Ville, Statut = f.Statut
                }).ToListAsync();

            return ApiResponse<IEnumerable<FournisseurListDto>>.Ok(items);
        }
    }
}
