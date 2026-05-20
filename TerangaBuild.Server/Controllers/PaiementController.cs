using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using TerangaBuild.Server.Models.Dtos;
using TerangaBuild.Server.Services.Interfaces;

namespace TerangaBuild.Server.Controllers
{
    [Authorize]
    public class PaiementController : BaseController
    {
        private readonly IPaiementService _service;
        public PaiementController(IPaiementService service) => _service = service;

        [HttpGet("facture/{factureId:guid}")]
        public async Task<IActionResult> GetByFacture(Guid factureId)
            => Ok(await _service.GetByFactureAsync(factureId));

        [HttpGet]
        public async Task<IActionResult> GetByEntreprise()
            => Ok(await _service.GetByEntrepriseAsync(GetEntrepriseId()));

        [HttpPost]
        [Authorize(Roles = "SuperAdmin,Admin,DirecteurGeneral,Comptable")]
        public async Task<IActionResult> Enregistrer([FromBody] CreatePaiementDto dto)
        {
            var result = await _service.EnregistrerAsync(dto, GetEntrepriseId());
            return result.Success ? Created($"api/v1/paiement/{result.Data?.Id}", result) : BadRequest(result);
        }

        [HttpDelete("{id:guid}")]
        [Authorize(Roles = "SuperAdmin,Admin,DirecteurGeneral,Comptable")]
        public async Task<IActionResult> Delete(Guid id)
        {
            var result = await _service.DeleteAsync(id, GetEntrepriseId());
            return result.Success ? Ok(result) : BadRequest(result);
        }
    }
}
