using TerangaBuild.Server.Models.Responses;

namespace TerangaBuild.Server.Services.Interfaces
{
    public interface IStatsService
    {
        Task<ApiResponse<DashboardResponse>> GetDashboardAsync(Guid entrepriseId);
    }
}
