using TerangaBuild.Server.Models.Dtos;
using TerangaBuild.Server.Models.Responses;

namespace TerangaBuild.Server.Services.Interfaces
{
    public interface ISousTraitantService
    {
        Task<ApiResponse<PagedResult<SousTraitantListDto>>> GetPagedAsync(int page, int pageSize, Guid entrepriseId, string? search = null);
        Task<ApiResponse<SousTraitantDto>> GetByIdAsync(Guid id, Guid entrepriseId);
        Task<ApiResponse<SousTraitantDto>> CreateAsync(CreateSousTraitantDto dto, Guid entrepriseId);
        Task<ApiResponse<SousTraitantDto>> UpdateAsync(Guid id, UpdateSousTraitantDto dto, Guid entrepriseId);
        Task<ApiResponse<bool>> DeleteAsync(Guid id, Guid entrepriseId);
        Task<ApiResponse<ContratSousTraitantDto>> CreerContratAsync(CreateContratSousTraitantDto dto, Guid entrepriseId, Guid userId);
        Task<ApiResponse<List<ContratSousTraitantDto>>> GetContratsAsync(Guid sousTraitantId, Guid entrepriseId);
    }
}
