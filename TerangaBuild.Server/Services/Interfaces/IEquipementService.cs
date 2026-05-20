using TerangaBuild.Server.Models.Dtos;
using TerangaBuild.Server.Models.Responses;

namespace TerangaBuild.Server.Services.Interfaces
{
    public interface IEquipementService
    {
        Task<ApiResponse<PagedResult<EquipementListDto>>> GetPagedAsync(EquipementFilterDto filter, Guid entrepriseId);
        Task<ApiResponse<EquipementDto>> GetByIdAsync(Guid id, Guid entrepriseId);
        Task<ApiResponse<EquipementDto>> CreateAsync(CreateEquipementDto dto, Guid entrepriseId);
        Task<ApiResponse<EquipementDto>> UpdateAsync(Guid id, UpdateEquipementDto dto, Guid entrepriseId);
        Task<ApiResponse<bool>> DeleteAsync(Guid id, Guid entrepriseId);
        Task<ApiResponse<AffectationEquipementDto>> AffecterAsync(CreateAffectationEquipementDto dto, Guid entrepriseId);
        Task<ApiResponse<MaintenanceEquipementDto>> AjouterMaintenanceAsync(CreateMaintenanceEquipementDto dto, Guid entrepriseId);
        Task<ApiResponse<IEnumerable<EquipementListDto>>> GetMaintenanceUrgentAsync(Guid entrepriseId);
    }
}
