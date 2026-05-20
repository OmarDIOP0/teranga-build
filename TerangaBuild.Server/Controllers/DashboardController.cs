using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using TerangaBuild.Server.Services.Interfaces;

namespace TerangaBuild.Server.Controllers
{
    [Authorize]
    public class DashboardController : BaseController
    {
        private readonly IStatsService _service;
        public DashboardController(IStatsService service) => _service = service;

        [HttpGet]
        public async Task<IActionResult> GetDashboard()
            => Ok(await _service.GetDashboardAsync(GetEntrepriseId()));
    }
}
