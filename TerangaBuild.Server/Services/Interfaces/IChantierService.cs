using TerangaBuild.Server.Models.Dtos;
using TerangaBuild.Server.Models.Responses;

namespace TerangaBuild.Server.Services.Interfaces
{
    public interface IChantierService
    {
        Task<ApiResponse<PagedResult<ChantierListDto>>> GetPagedAsync(ChantierFilterDto filter, Guid entrepriseId);
        Task<ApiResponse<ChantierDto>> GetByIdAsync(Guid id, Guid entrepriseId);
        Task<ApiResponse<ChantierDto>> CreateAsync(CreateChantierDto dto, Guid entrepriseId);
        Task<ApiResponse<ChantierDto>> UpdateAsync(Guid id, UpdateChantierDto dto, Guid entrepriseId);
        Task<ApiResponse<bool>> DeleteAsync(Guid id, Guid entrepriseId);
        Task<ApiResponse<ChantierStatsDto>> GetStatsAsync(Guid entrepriseId);
    }
}
