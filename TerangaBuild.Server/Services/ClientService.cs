using AutoMapper;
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
    public class ClientService : IClientService
    {
        private readonly IClientRepository _clientRepo;
        private readonly IUnitOfWork _unitOfWork;
        private readonly IMapper _mapper;
        private readonly ApplicationDbContext _context;

        public ClientService(IClientRepository clientRepo, IUnitOfWork unitOfWork,
            IMapper mapper, ApplicationDbContext context)
        {
            _clientRepo = clientRepo;
            _unitOfWork = unitOfWork;
            _mapper = mapper;
            _context = context;
        }

        public async Task<ApiResponse<PagedResult<ClientListDto>>> GetPagedAsync(ClientFilterDto filter, Guid entrepriseId)
        {
            var query = _context.Clients
                .Where(c => c.EntrepriseId == entrepriseId && !c.EstSupprime);

            if (!string.IsNullOrWhiteSpace(filter.Search))
                query = query.Where(c => c.RaisonSociale.Contains(filter.Search)
                    || (c.Email != null && c.Email.Contains(filter.Search))
                    || (c.Telephone != null && c.Telephone.Contains(filter.Search)));
            if (!string.IsNullOrWhiteSpace(filter.TypeClient))
                query = query.Where(c => c.TypeClient == filter.TypeClient);
            if (filter.Statut.HasValue) query = query.Where(c => c.Statut == filter.Statut.Value);
            if (!string.IsNullOrWhiteSpace(filter.Ville))
                query = query.Where(c => c.Ville != null && c.Ville.Contains(filter.Ville));

            var total = await query.CountAsync();
            var items = await query.OrderBy(c => c.RaisonSociale)
                .Skip((filter.Page - 1) * filter.PageSize).Take(filter.PageSize)
                .Select(c => new ClientListDto
                {
                    Id = c.Id,
                    Code = c.Code,
                    RaisonSociale = c.RaisonSociale,
                    TypeClient = c.TypeClient,
                    Telephone = c.Telephone,
                    Email = c.Email,
                    Ville = c.Ville,
                    Statut = c.Statut,
                    NombreChantiers = c.Chantiers.Count(ch => !ch.EstSupprime)
                }).ToListAsync();

            return ApiResponse<PagedResult<ClientListDto>>.Ok(new PagedResult<ClientListDto>
            {
                Items = items, TotalCount = total, Page = filter.Page, PageSize = filter.PageSize
            });
        }

        public async Task<ApiResponse<ClientDto>> GetByIdAsync(Guid id, Guid entrepriseId)
        {
            var client = await _context.Clients
                .Include(c => c.Chantiers.Where(ch => !ch.EstSupprime))
                .FirstOrDefaultAsync(c => c.Id == id && c.EntrepriseId == entrepriseId && !c.EstSupprime);

            if (client == null) return ApiResponse<ClientDto>.Fail("Client introuvable.");

            var dto = _mapper.Map<ClientDto>(client);
            dto.NombreChantiers = client.Chantiers.Count;
            return ApiResponse<ClientDto>.Ok(dto);
        }

        public async Task<ApiResponse<ClientDto>> CreateAsync(CreateClientDto dto, Guid entrepriseId)
        {
            var code = await _clientRepo.GenerateCodeAsync(entrepriseId);
            var client = _mapper.Map<Client>(dto);
            client.Code = code;
            client.EntrepriseId = entrepriseId;

            await _clientRepo.AddAsync(client);
            await _unitOfWork.SaveChangesAsync();

            return ApiResponse<ClientDto>.Created(_mapper.Map<ClientDto>(client));
        }

        public async Task<ApiResponse<ClientDto>> UpdateAsync(Guid id, UpdateClientDto dto, Guid entrepriseId)
        {
            var client = await _clientRepo.GetByIdAsync(id);
            if (client == null || client.EntrepriseId != entrepriseId)
                return ApiResponse<ClientDto>.Fail("Client introuvable.");

            if (dto.RaisonSociale != null) client.RaisonSociale = dto.RaisonSociale;
            if (dto.TypeClient != null) client.TypeClient = dto.TypeClient;
            if (dto.NINEA != null) client.NINEA = dto.NINEA;
            if (dto.Adresse != null) client.Adresse = dto.Adresse;
            if (dto.Ville != null) client.Ville = dto.Ville;
            if (dto.Pays != null) client.Pays = dto.Pays;
            if (dto.Telephone != null) client.Telephone = dto.Telephone;
            if (dto.TelephoneMobile != null) client.TelephoneMobile = dto.TelephoneMobile;
            if (dto.Email != null) client.Email = dto.Email;
            if (dto.ContactNom != null) client.ContactNom = dto.ContactNom;
            if (dto.ContactPrenom != null) client.ContactPrenom = dto.ContactPrenom;
            if (dto.ContactFonction != null) client.ContactFonction = dto.ContactFonction;
            if (dto.ContactTelephone != null) client.ContactTelephone = dto.ContactTelephone;
            if (dto.ContactEmail != null) client.ContactEmail = dto.ContactEmail;
            if (dto.DelaiPaiementJours.HasValue) client.DelaiPaiementJours = dto.DelaiPaiementJours.Value;
            if (dto.PlafondCredit.HasValue) client.PlafondCredit = dto.PlafondCredit.Value;
            if (dto.Notes != null) client.Notes = dto.Notes;
            if (dto.Statut.HasValue) client.Statut = dto.Statut.Value;
            client.ModifieLe = DateTime.UtcNow;

            await _unitOfWork.SaveChangesAsync();
            return ApiResponse<ClientDto>.Ok(_mapper.Map<ClientDto>(client));
        }

        public async Task<ApiResponse<bool>> DeleteAsync(Guid id, Guid entrepriseId)
        {
            var client = await _clientRepo.GetByIdAsync(id);
            if (client == null || client.EntrepriseId != entrepriseId)
                return ApiResponse<bool>.Fail("Client introuvable.");

            client.EstSupprime = true;
            client.SupprimeLe = DateTime.UtcNow;
            await _unitOfWork.SaveChangesAsync();
            return ApiResponse<bool>.Ok(true, "Client supprimé.");
        }

        public async Task<ApiResponse<IEnumerable<ClientListDto>>> GetAllAsync(Guid entrepriseId)
        {
            var items = await _context.Clients
                .Where(c => c.EntrepriseId == entrepriseId && !c.EstSupprime && c.Statut == StatutGeneral.Actif)
                .OrderBy(c => c.RaisonSociale)
                .Select(c => new ClientListDto
                {
                    Id = c.Id, Code = c.Code, RaisonSociale = c.RaisonSociale,
                    TypeClient = c.TypeClient, Telephone = c.Telephone, Email = c.Email,
                    Ville = c.Ville, Statut = c.Statut
                }).ToListAsync();

            return ApiResponse<IEnumerable<ClientListDto>>.Ok(items);
        }
    }
}
