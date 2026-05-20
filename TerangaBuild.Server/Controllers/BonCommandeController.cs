using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using TerangaBuild.Server.Models.Dtos;
using TerangaBuild.Server.Services.Interfaces;

namespace TerangaBuild.Server.Controllers
{
    [Authorize]
    public class BonCommandeController : BaseController
    {
        private readonly IBonCommandeService _service;
        public BonCommandeController(IBonCommandeService service) => _service = service;

        [HttpGet]
        public async Task<IActionResult> GetPaged([FromQuery] BonCommandeFilterDto filter)
            => Ok(await _service.GetPagedAsync(filter, GetEntrepriseId()));

        [HttpGet("{id:guid}")]
        public async Task<IActionResult> GetById(Guid id)
        {
            var result = await _service.GetByIdAsync(id, GetEntrepriseId());
            return result.Success ? Ok(result) : NotFound(result);
        }

        [HttpPost]
        [Authorize(Roles = "SuperAdmin,Admin,DirecteurGeneral,Magasinier,ConducteurTravaux")]
        public async Task<IActionResult> Create([FromBody] CreateBonCommandeDto dto)
        {
            var result = await _service.CreateAsync(dto, GetEntrepriseId(), GetUserId());
            return result.Success ? Created($"api/v1/boncommande/{result.Data?.Id}", result) : BadRequest(result);
        }

        [HttpPut("{id:guid}")]
        [Authorize(Roles = "SuperAdmin,Admin,DirecteurGeneral,Magasinier,ConducteurTravaux")]
        public async Task<IActionResult> Update(Guid id, [FromBody] UpdateBonCommandeDto dto)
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

        [HttpPut("{id:guid}/valider")]
        [Authorize(Roles = "SuperAdmin,Admin,DirecteurGeneral,Magasinier")]
        public async Task<IActionResult> Valider(Guid id)
        {
            var result = await _service.ValiderAsync(id, GetEntrepriseId(), GetUserId());
            return result.Success ? Ok(result) : BadRequest(result);
        }

        [HttpPost("reception")]
        [Authorize(Roles = "SuperAdmin,Admin,DirecteurGeneral,Magasinier,ConducteurTravaux")]
        public async Task<IActionResult> Receptionner([FromBody] CreateBonReceptionDto dto)
        {
            var result = await _service.ReceptionnerAsync(dto, GetEntrepriseId(), GetUserId());
            return result.Success ? Created($"api/v1/boncommande/reception/{result.Data?.Id}", result) : BadRequest(result);
        }

        [HttpGet("reception/{id:guid}")]
        public async Task<IActionResult> GetReceptionById(Guid id)
        {
            var result = await _service.GetReceptionByIdAsync(id, GetEntrepriseId());
            return result.Success ? Ok(result) : NotFound(result);
        }

        [HttpGet("{id:guid}/receptions")]
        public async Task<IActionResult> GetReceptions(Guid id)
        {
            var result = await _service.GetReceptionsByBonCommandeAsync(id, GetEntrepriseId());
            return Ok(result);
        }
    }
}
