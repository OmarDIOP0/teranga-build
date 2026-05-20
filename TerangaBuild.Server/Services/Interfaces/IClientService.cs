using TerangaBuild.Server.Models.Dtos;
using TerangaBuild.Server.Models.Responses;

namespace TerangaBuild.Server.Services.Interfaces
{
    public interface IClientService
    {
        Task<ApiResponse<PagedResult<ClientListDto>>> GetPagedAsync(ClientFilterDto filter, Guid entrepriseId);
        Task<ApiResponse<ClientDto>> GetByIdAsync(Guid id, Guid entrepriseId);
        Task<ApiResponse<ClientDto>> CreateAsync(CreateClientDto dto, Guid entrepriseId);
        Task<ApiResponse<ClientDto>> UpdateAsync(Guid id, UpdateClientDto dto, Guid entrepriseId);
        Task<ApiResponse<bool>> DeleteAsync(Guid id, Guid entrepriseId);
        Task<ApiResponse<IEnumerable<ClientListDto>>> GetAllAsync(Guid entrepriseId);
    }
}
