using TerangaBuild.Server.Models.Dtos;
using TerangaBuild.Server.Models.Responses;

namespace TerangaBuild.Server.Services.Interfaces
{
    public interface IBonCommandeService
    {
        Task<ApiResponse<PagedResult<BonCommandeListDto>>> GetPagedAsync(BonCommandeFilterDto filter, Guid entrepriseId);
        Task<ApiResponse<BonCommandeDto>> GetByIdAsync(Guid id, Guid entrepriseId);
        Task<ApiResponse<BonCommandeDto>> CreateAsync(CreateBonCommandeDto dto, Guid entrepriseId, Guid userId);
        Task<ApiResponse<BonCommandeDto>> UpdateAsync(Guid id, UpdateBonCommandeDto dto, Guid entrepriseId);
        Task<ApiResponse<bool>> DeleteAsync(Guid id, Guid entrepriseId);
        Task<ApiResponse<BonCommandeDto>> ValiderAsync(Guid id, Guid entrepriseId, Guid userId);
        Task<ApiResponse<BonReceptionDto>> ReceptionnerAsync(CreateBonReceptionDto dto, Guid entrepriseId, Guid userId);
        Task<ApiResponse<BonReceptionDto>> GetReceptionByIdAsync(Guid id, Guid entrepriseId);
        Task<ApiResponse<List<BonReceptionDto>>> GetReceptionsByBonCommandeAsync(Guid bonCommandeId, Guid entrepriseId);
    }
}
