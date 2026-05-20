using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using TerangaBuild.Server.Models.Dtos;
using TerangaBuild.Server.Services.Interfaces;

namespace TerangaBuild.Server.Controllers
{
    [Authorize]
    public class DevisController : BaseController
    {
        private readonly IDevisService _service;
        public DevisController(IDevisService service) => _service = service;

        [HttpGet]
        public async Task<IActionResult> GetPaged([FromQuery] DevisFilterDto filter)
            => Ok(await _service.GetPagedAsync(filter, GetEntrepriseId()));

        [HttpGet("{id:guid}")]
        public async Task<IActionResult> GetById(Guid id)
        {
            var result = await _service.GetByIdAsync(id, GetEntrepriseId());
            return result.Success ? Ok(result) : NotFound(result);
        }

        [HttpPost]
        [Authorize(Roles = "SuperAdmin,Admin,DirecteurGeneral,Comptable,Secretaire,ConducteurTravaux")]
        public async Task<IActionResult> Create([FromBody] CreateDevisDto dto)
        {
            var result = await _service.CreateAsync(dto, GetEntrepriseId());
            return result.Success ? Created($"api/v1/devis/{result.Data?.Id}", result) : BadRequest(result);
        }

        [HttpPut("{id:guid}")]
        [Authorize(Roles = "SuperAdmin,Admin,DirecteurGeneral,Comptable,Secretaire,ConducteurTravaux")]
        public async Task<IActionResult> Update(Guid id, [FromBody] UpdateDevisDto dto)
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
        public async Task<IActionResult> ChangerStatut(Guid id, [FromBody] ChangerStatutDevisDto dto)
        {
            var result = await _service.ChangerStatutAsync(id, dto, GetEntrepriseId());
            return result.Success ? Ok(result) : BadRequest(result);
        }

        [HttpPost("{id:guid}/dupliquer")]
        [Authorize(Roles = "SuperAdmin,Admin,DirecteurGeneral,Comptable,Secretaire,ConducteurTravaux")]
        public async Task<IActionResult> Dupliquer(Guid id)
        {
            var result = await _service.DupliquerAsync(id, GetEntrepriseId());
            return result.Success ? Created($"api/v1/devis/{result.Data?.Id}", result) : BadRequest(result);
        }

        [HttpPost("{id:guid}/convertir-en-facture")]
        [Authorize(Roles = "SuperAdmin,Admin,DirecteurGeneral,Comptable")]
        public async Task<IActionResult> ConvertirEnFacture(Guid id)
        {
            var result = await _service.ConvertirEnFactureAsync(id, GetEntrepriseId());
            return result.Success ? Created($"api/v1/facture/{result.Data?.Id}", result) : BadRequest(result);
        }
    }
}
