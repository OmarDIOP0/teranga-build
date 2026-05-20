using TerangaBuild.Server.Models.Dtos;
using TerangaBuild.Server.Models.Responses;

namespace TerangaBuild.Server.Services.Interfaces
{
    public interface IMateriauxService
    {
        Task<ApiResponse<PagedResult<MateriauListDto>>> GetPagedAsync(MateriauFilterDto filter, Guid entrepriseId);
        Task<ApiResponse<MateriauDto>> GetByIdAsync(Guid id, Guid entrepriseId);
        Task<ApiResponse<MateriauDto>> CreateAsync(CreateMateriauDto dto, Guid entrepriseId);
        Task<ApiResponse<MateriauDto>> UpdateAsync(Guid id, UpdateMateriauDto dto, Guid entrepriseId);
        Task<ApiResponse<bool>> DeleteAsync(Guid id, Guid entrepriseId);
        Task<ApiResponse<IEnumerable<MateriauListDto>>> GetEnAlerteAsync(Guid entrepriseId);
        Task<ApiResponse<MouvementStockDto>> EnregistrerMouvementAsync(CreateMouvementStockDto dto, Guid entrepriseId);
        Task<ApiResponse<IEnumerable<MouvementStockDto>>> GetMouvementsAsync(Guid materiauxId);
    }
}
