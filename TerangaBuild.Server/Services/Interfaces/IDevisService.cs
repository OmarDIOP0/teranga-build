using TerangaBuild.Server.Models.Dtos;
using TerangaBuild.Server.Models.Responses;

namespace TerangaBuild.Server.Services.Interfaces
{
    public interface IDevisService
    {
        Task<ApiResponse<PagedResult<DevisListDto>>> GetPagedAsync(DevisFilterDto filter, Guid entrepriseId);
        Task<ApiResponse<DevisDto>> GetByIdAsync(Guid id, Guid entrepriseId);
        Task<ApiResponse<DevisDto>> CreateAsync(CreateDevisDto dto, Guid entrepriseId);
        Task<ApiResponse<DevisDto>> UpdateAsync(Guid id, UpdateDevisDto dto, Guid entrepriseId);
        Task<ApiResponse<bool>> DeleteAsync(Guid id, Guid entrepriseId);
        Task<ApiResponse<DevisDto>> ChangerStatutAsync(Guid id, ChangerStatutDevisDto dto, Guid entrepriseId);
        Task<ApiResponse<DevisDto>> DupliquerAsync(Guid id, Guid entrepriseId);
        Task<ApiResponse<FactureDto>> ConvertirEnFactureAsync(Guid id, Guid entrepriseId);
    }
}
