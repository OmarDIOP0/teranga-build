using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using TerangaBuild.Server.Models.Dtos;
using TerangaBuild.Server.Services.Interfaces;

namespace TerangaBuild.Server.Controllers
{
    [Authorize]
    public class EmployeController : BaseController
    {
        private readonly IEmployeService _service;
        public EmployeController(IEmployeService service) => _service = service;

        [HttpGet]
        public async Task<IActionResult> GetPaged([FromQuery] EmployeFilterDto filter)
            => Ok(await _service.GetPagedAsync(filter, GetEntrepriseId()));

        [HttpGet("{id:guid}")]
        public async Task<IActionResult> GetById(Guid id)
        {
            var result = await _service.GetByIdAsync(id, GetEntrepriseId());
            return result.Success ? Ok(result) : NotFound(result);
        }

        [HttpPost]
        [Authorize(Roles = "SuperAdmin,Admin,DirecteurGeneral,RRH")]
        public async Task<IActionResult> Create([FromBody] CreateEmployeDto dto)
        {
            var result = await _service.CreateAsync(dto, GetEntrepriseId());
            return result.Success ? Created($"api/v1/employe/{result.Data?.Id}", result) : BadRequest(result);
        }

        [HttpPut("{id:guid}")]
        [Authorize(Roles = "SuperAdmin,Admin,DirecteurGeneral,RRH")]
        public async Task<IActionResult> Update(Guid id, [FromBody] UpdateEmployeDto dto)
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

        [HttpPost("{id:guid}/pointage")]
        [Authorize(Roles = "SuperAdmin,Admin,DirecteurGeneral,RRH,ChefChantier,ConducteurTravaux")]
        public async Task<IActionResult> EnregistrerPointage(Guid id, [FromBody] CreatePointageDto dto)
        {
            dto.EmployeId = id;
            var result = await _service.EnregistrerPointageAsync(dto, GetEntrepriseId());
            return result.Success ? Ok(result) : BadRequest(result);
        }

        [HttpPost("pointage/bulk")]
        [Authorize(Roles = "SuperAdmin,Admin,DirecteurGeneral,RRH,ChefChantier,ConducteurTravaux")]
        public async Task<IActionResult> EnregistrerPointageBulk([FromBody] CreatePointageBulkDto dto)
        {
            var result = await _service.PointageBulkAsync(dto, GetEntrepriseId());
            return result.Success ? Ok(result) : BadRequest(result);
        }

        [HttpGet("{id:guid}/pointages")]
        public async Task<IActionResult> GetPointages(Guid id, [FromQuery] int mois, [FromQuery] int annee)
        {
            var dateDebut = new DateTime(annee, mois, 1);
            var dateFin = dateDebut.AddMonths(1).AddDays(-1);
            var result = await _service.GetPointagesAsync(id, dateDebut, dateFin);
            return result.Success ? Ok(result) : NotFound(result);
        }

        [HttpPost("{id:guid}/conge")]
        [Authorize(Roles = "SuperAdmin,Admin,DirecteurGeneral,RRH,ChefChantier")]
        public async Task<IActionResult> DemanderConge(Guid id, [FromBody] CreateCongeDto dto)
        {
            dto.EmployeId = id;
            var result = await _service.DemanderCongeAsync(dto, GetEntrepriseId());
            return result.Success ? Ok(result) : BadRequest(result);
        }

        [HttpGet("conges")]
        public async Task<IActionResult> GetConges([FromQuery] string? statut = null)
        {
            TerangaBuild.Server.Models.Enums.StatutConge? statutEnum = null;
            if (!string.IsNullOrEmpty(statut) && Enum.TryParse<TerangaBuild.Server.Models.Enums.StatutConge>(statut, out var parsed))
                statutEnum = parsed;
            var result = await _service.GetCongesAsync(GetEntrepriseId(), statutEnum);
            return result.Success ? Ok(result) : NotFound(result);
        }

        [HttpPut("conge/{congeId:guid}/valider")]
        [Authorize(Roles = "SuperAdmin,Admin,DirecteurGeneral,RRH")]
        public async Task<IActionResult> ValiderConge(Guid congeId, [FromBody] ValiderCongeDto dto)
        {
            var result = await _service.ValiderCongeAsync(congeId, dto, GetEntrepriseId());
            return result.Success ? Ok(result) : BadRequest(result);
        }
    }
}
