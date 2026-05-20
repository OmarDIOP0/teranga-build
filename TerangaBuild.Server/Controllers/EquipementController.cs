using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using TerangaBuild.Server.Models.Dtos;
using TerangaBuild.Server.Services.Interfaces;

namespace TerangaBuild.Server.Controllers
{
    [Authorize]
    public class EquipementController : BaseController
    {
        private readonly IEquipementService _service;
        public EquipementController(IEquipementService service) => _service = service;

        [HttpGet]
        public async Task<IActionResult> GetPaged([FromQuery] EquipementFilterDto filter)
            => Ok(await _service.GetPagedAsync(filter, GetEntrepriseId()));

        [HttpGet("{id:guid}")]
        public async Task<IActionResult> GetById(Guid id)
        {
            var result = await _service.GetByIdAsync(id, GetEntrepriseId());
            return result.Success ? Ok(result) : NotFound(result);
        }

        [HttpPost]
        [Authorize(Roles = "SuperAdmin,Admin,DirecteurGeneral,Magasinier,ConducteurTravaux")]
        public async Task<IActionResult> Create([FromBody] CreateEquipementDto dto)
        {
            var result = await _service.CreateAsync(dto, GetEntrepriseId());
            return result.Success ? Created($"api/v1/equipement/{result.Data?.Id}", result) : BadRequest(result);
        }

        [HttpPut("{id:guid}")]
        [Authorize(Roles = "SuperAdmin,Admin,DirecteurGeneral,Magasinier,ConducteurTravaux")]
        public async Task<IActionResult> Update(Guid id, [FromBody] UpdateEquipementDto dto)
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

        [HttpPost("{id:guid}/affecter")]
        [Authorize(Roles = "SuperAdmin,Admin,DirecteurGeneral,ConducteurTravaux,ChefChantier")]
        public async Task<IActionResult> Affecter(Guid id, [FromBody] CreateAffectationEquipementDto dto)
        {
            dto.EquipementId = id;
            var result = await _service.AffecterAsync(dto, GetEntrepriseId());
            return result.Success ? Ok(result) : BadRequest(result);
        }

        [HttpPost("{id:guid}/maintenance")]
        [Authorize(Roles = "SuperAdmin,Admin,DirecteurGeneral,Magasinier,ConducteurTravaux")]
        public async Task<IActionResult> AjouterMaintenance(Guid id, [FromBody] CreateMaintenanceEquipementDto dto)
        {
            dto.EquipementId = id;
            var result = await _service.AjouterMaintenanceAsync(dto, GetEntrepriseId());
            return result.Success ? Ok(result) : BadRequest(result);
        }

        [HttpGet("maintenance-urgente")]
        public async Task<IActionResult> GetMaintenanceUrgente()
        {
            var result = await _service.GetMaintenanceUrgentAsync(GetEntrepriseId());
            return Ok(result);
        }
    }
}
