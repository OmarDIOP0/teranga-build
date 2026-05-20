using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using TerangaBuild.Server.Models.Dtos;
using TerangaBuild.Server.Services;

namespace TerangaBuild.Server.Controllers
{
    [Authorize]
    public class PaieController : BaseController
    {
        private readonly IPaieService _service;
        public PaieController(IPaieService service) => _service = service;

        [HttpGet]
        public async Task<IActionResult> GetPaged([FromQuery] PaieFilterDto filter)
            => Ok(await _service.GetPagedAsync(filter, GetEntrepriseId()));

        [HttpGet("{id:guid}")]
        public async Task<IActionResult> GetById(Guid id)
        {
            var result = await _service.GetByIdAsync(id, GetEntrepriseId());
            return result.Success ? Ok(result) : NotFound(result);
        }

        [HttpPost("calculer")]
        [Authorize(Roles = "SuperAdmin,Admin,DirecteurGeneral,RRH,Comptable")]
        public async Task<IActionResult> Calculer([FromBody] CalculerBulletinDto dto)
        {
            var result = await _service.CalculerBulletinAsync(dto, GetEntrepriseId());
            return result.Success ? Created($"api/v1/paie/{result.Data?.Id}", result) : BadRequest(result);
        }

        [HttpPost("valider")]
        [Authorize(Roles = "SuperAdmin,Admin,DirecteurGeneral,RRH")]
        public async Task<IActionResult> Valider([FromBody] ValiderPaieDto dto)
        {
            var result = await _service.ValiderAsync(dto, GetEntrepriseId());
            return result.Success ? Ok(result) : BadRequest(result);
        }

        [HttpDelete("{id:guid}")]
        [Authorize(Roles = "SuperAdmin,Admin,DirecteurGeneral")]
        public async Task<IActionResult> Delete(Guid id)
        {
            var result = await _service.DeleteAsync(id, GetEntrepriseId());
            return result.Success ? Ok(result) : BadRequest(result);
        }
    }
}
