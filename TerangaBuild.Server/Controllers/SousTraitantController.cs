using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using TerangaBuild.Server.Models.Dtos;
using TerangaBuild.Server.Services.Interfaces;

namespace TerangaBuild.Server.Controllers
{
    [Authorize]
    public class SousTraitantController : BaseController
    {
        private readonly ISousTraitantService _service;
        public SousTraitantController(ISousTraitantService service) => _service = service;

        [HttpGet]
        public async Task<IActionResult> GetPaged([FromQuery] int page = 1, [FromQuery] int pageSize = 20, [FromQuery] string? search = null)
            => Ok(await _service.GetPagedAsync(page, pageSize, GetEntrepriseId(), search));

        [HttpGet("{id:guid}")]
        public async Task<IActionResult> GetById(Guid id)
        {
            var result = await _service.GetByIdAsync(id, GetEntrepriseId());
            return result.Success ? Ok(result) : NotFound(result);
        }

        [HttpPost]
        [Authorize(Roles = "SuperAdmin,Admin,DirecteurGeneral,ConducteurTravaux")]
        public async Task<IActionResult> Create([FromBody] CreateSousTraitantDto dto)
        {
            var result = await _service.CreateAsync(dto, GetEntrepriseId());
            return result.Success ? Created($"api/v1/soustraitant/{result.Data?.Id}", result) : BadRequest(result);
        }

        [HttpPut("{id:guid}")]
        [Authorize(Roles = "SuperAdmin,Admin,DirecteurGeneral,ConducteurTravaux")]
        public async Task<IActionResult> Update(Guid id, [FromBody] UpdateSousTraitantDto dto)
        {
            var result = await _service.UpdateAsync(id, dto, GetEntrepriseId());
            return result.Success ? Ok(result) : BadRequest(result);
        }

        [HttpDelete("{id:guid}")]
        [Authorize(Roles = "SuperAdmin,Admin,DirecteurGeneral")]
        public async Task<IActionResult> Delete(Guid id)
        {
            var result = await _service.DeleteAsync(id, GetEntrepriseId());
            return result.Success ? Ok(result) : BadRequest(result);
        }

        [HttpPost("{id:guid}/contrat")]
        [Authorize(Roles = "SuperAdmin,Admin,DirecteurGeneral,ConducteurTravaux")]
        public async Task<IActionResult> CreerContrat(Guid id, [FromBody] CreateContratSousTraitantDto dto)
        {
            dto.SousTraitantId = id;
            var result = await _service.CreerContratAsync(dto, GetEntrepriseId(), GetUserId());
            return result.Success ? Created($"api/v1/soustraitant/{id}/contrat/{result.Data?.Id}", result) : BadRequest(result);
        }

        [HttpGet("{id:guid}/contrats")]
        public async Task<IActionResult> GetContrats(Guid id)
        {
            var result = await _service.GetContratsAsync(id, GetEntrepriseId());
            return Ok(result);
        }
    }
}
