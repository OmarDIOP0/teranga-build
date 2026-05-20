using TerangaBuild.Server.Models.Dtos;
using TerangaBuild.Server.Models.Responses;

namespace TerangaBuild.Server.Services.Interfaces
{
    public interface IFournisseurService
    {
        Task<ApiResponse<PagedResult<FournisseurListDto>>> GetPagedAsync(FournisseurFilterDto filter, Guid entrepriseId);
        Task<ApiResponse<FournisseurDto>> GetByIdAsync(Guid id, Guid entrepriseId);
        Task<ApiResponse<FournisseurDto>> CreateAsync(CreateFournisseurDto dto, Guid entrepriseId);
        Task<ApiResponse<FournisseurDto>> UpdateAsync(Guid id, UpdateFournisseurDto dto, Guid entrepriseId);
        Task<ApiResponse<bool>> DeleteAsync(Guid id, Guid entrepriseId);
        Task<ApiResponse<IEnumerable<FournisseurListDto>>> GetAllAsync(Guid entrepriseId);
    }
}
