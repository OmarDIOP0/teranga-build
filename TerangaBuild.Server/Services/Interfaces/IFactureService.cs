using TerangaBuild.Server.Models.Dtos;
using TerangaBuild.Server.Models.Responses;

namespace TerangaBuild.Server.Services.Interfaces
{
    public interface IFactureService
    {
        Task<ApiResponse<PagedResult<FactureListDto>>> GetPagedAsync(FactureFilterDto filter, Guid entrepriseId);
        Task<ApiResponse<FactureDto>> GetByIdAsync(Guid id, Guid entrepriseId);
        Task<ApiResponse<FactureDto>> CreateAsync(CreateFactureDto dto, Guid entrepriseId);
        Task<ApiResponse<FactureDto>> UpdateAsync(Guid id, UpdateFactureDto dto, Guid entrepriseId);
        Task<ApiResponse<bool>> DeleteAsync(Guid id, Guid entrepriseId);
        Task<ApiResponse<FactureDto>> ChangerStatutAsync(Guid id, ChangerStatutFactureDto dto, Guid entrepriseId);
        Task<ApiResponse<IEnumerable<FactureListDto>>> GetEnRetardAsync(Guid entrepriseId);
    }
}
