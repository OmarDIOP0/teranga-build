using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using TerangaBuild.Server.Models.Dtos;
using TerangaBuild.Server.Services.Interfaces;

namespace TerangaBuild.Server.Controllers
{
    [Authorize]
    public class FactureController : BaseController
    {
        private readonly IFactureService _service;
        public FactureController(IFactureService service) => _service = service;

        [HttpGet]
        public async Task<IActionResult> GetPaged([FromQuery] FactureFilterDto filter)
            => Ok(await _service.GetPagedAsync(filter, GetEntrepriseId()));

        [HttpGet("{id:guid}")]
        public async Task<IActionResult> GetById(Guid id)
        {
            var result = await _service.GetByIdAsync(id, GetEntrepriseId());
            return result.Success ? Ok(result) : NotFound(result);
        }

        [HttpPost]
        [Authorize(Roles = "SuperAdmin,Admin,DirecteurGeneral,Comptable")]
        public async Task<IActionResult> Create([FromBody] CreateFactureDto dto)
        {
            var result = await _service.CreateAsync(dto, GetEntrepriseId());
            return result.Success ? Created($"api/v1/facture/{result.Data?.Id}", result) : BadRequest(result);
        }

        [HttpPut("{id:guid}")]
        [Authorize(Roles = "SuperAdmin,Admin,DirecteurGeneral,Comptable")]
        public async Task<IActionResult> Update(Guid id, [FromBody] UpdateFactureDto dto)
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

        [HttpPut("{id:guid}/statut")]
        [Authorize(Roles = "SuperAdmin,Admin,DirecteurGeneral,Comptable")]
        public async Task<IActionResult> ChangerStatut(Guid id, [FromBody] ChangerStatutFactureDto dto)
        {
            var result = await _service.ChangerStatutAsync(id, dto, GetEntrepriseId());
            return result.Success ? Ok(result) : BadRequest(result);
        }

        [HttpGet("en-retard")]
        public async Task<IActionResult> GetEnRetard()
        {
            var result = await _service.GetEnRetardAsync(GetEntrepriseId());
            return Ok(result);
        }
    }
}
