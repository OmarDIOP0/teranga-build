using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using TerangaBuild.Server.Models.Dtos;
using TerangaBuild.Server.Services.Interfaces;

namespace TerangaBuild.Server.Controllers
{
    [Authorize]
    public class StockController : BaseController
    {
        private readonly IMateriauxService _service;
        public StockController(IMateriauxService service) => _service = service;

        [HttpGet]
        public async Task<IActionResult> GetPaged([FromQuery] MateriauFilterDto filter)
            => Ok(await _service.GetPagedAsync(filter, GetEntrepriseId()));

        [HttpGet("alerte")]
        public async Task<IActionResult> GetEnAlerte()
            => Ok(await _service.GetEnAlerteAsync(GetEntrepriseId()));

        [HttpGet("{id:guid}")]
        public async Task<IActionResult> GetById(Guid id)
        {
            var result = await _service.GetByIdAsync(id, GetEntrepriseId());
            return result.Success ? Ok(result) : NotFound(result);
        }

        [HttpPost]
        [Authorize(Roles = "SuperAdmin,Admin,DirecteurGeneral,Magasinier")]
        public async Task<IActionResult> Create([FromBody] CreateMateriauDto dto)
        {
            var result = await _service.CreateAsync(dto, GetEntrepriseId());
            return result.Success ? Created($"api/v1/stock/{result.Data?.Id}", result) : BadRequest(result);
        }

        [HttpPut("{id:guid}")]
        [Authorize(Roles = "SuperAdmin,Admin,DirecteurGeneral,Magasinier")]
        public async Task<IActionResult> Update(Guid id, [FromBody] UpdateMateriauDto dto)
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

        [HttpPost("{id:guid}/mouvement")]
        [Authorize(Roles = "SuperAdmin,Admin,DirecteurGeneral,Magasinier,ConducteurTravaux,ChefChantier")]
        public async Task<IActionResult> EnregistrerMouvement(Guid id, [FromBody] CreateMouvementStockDto dto)
        {
            dto.MateriauxId = id;
            var result = await _service.EnregistrerMouvementAsync(dto, GetEntrepriseId());
            return result.Success ? Ok(result) : BadRequest(result);
        }

        [HttpGet("{id:guid}/mouvements")]
        public async Task<IActionResult> GetMouvements(Guid id)
        {
            var result = await _service.GetMouvementsAsync(id);
            return result.Success ? Ok(result) : NotFound(result);
        }
    }
}
