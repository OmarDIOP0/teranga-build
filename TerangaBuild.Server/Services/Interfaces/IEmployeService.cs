using TerangaBuild.Server.Models.Dtos;
using TerangaBuild.Server.Models.Enums;
using TerangaBuild.Server.Models.Responses;

namespace TerangaBuild.Server.Services.Interfaces
{
    public interface IEmployeService
    {
        Task<ApiResponse<PagedResult<EmployeListDto>>> GetPagedAsync(EmployeFilterDto filter, Guid entrepriseId);
        Task<ApiResponse<EmployeDto>> GetByIdAsync(Guid id, Guid entrepriseId);
        Task<ApiResponse<EmployeDto>> CreateAsync(CreateEmployeDto dto, Guid entrepriseId);
        Task<ApiResponse<EmployeDto>> UpdateAsync(Guid id, UpdateEmployeDto dto, Guid entrepriseId);
        Task<ApiResponse<bool>> DeleteAsync(Guid id, Guid entrepriseId);
        Task<ApiResponse<IEnumerable<EmployeListDto>>> GetAllAsync(Guid entrepriseId);

        // Pointage
        Task<ApiResponse<PointageDto>> EnregistrerPointageAsync(CreatePointageDto dto, Guid entrepriseId);
        Task<ApiResponse<IEnumerable<PointageDto>>> GetPointagesAsync(Guid employeId, DateTime? dateDebut, DateTime? dateFin);
        Task<ApiResponse<bool>> PointageBulkAsync(CreatePointageBulkDto dto, Guid entrepriseId);

        // Congé
        Task<ApiResponse<CongeDto>> DemanderCongeAsync(CreateCongeDto dto, Guid entrepriseId);
        Task<ApiResponse<CongeDto>> ValiderCongeAsync(Guid id, ValiderCongeDto dto, Guid entrepriseId);
        Task<ApiResponse<IEnumerable<CongeDto>>> GetCongesAsync(Guid entrepriseId, StatutConge? statut = null);
    }
}
