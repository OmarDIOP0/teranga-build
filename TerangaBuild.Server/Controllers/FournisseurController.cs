using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using TerangaBuild.Server.Models.Dtos;
using TerangaBuild.Server.Services.Interfaces;

namespace TerangaBuild.Server.Controllers
{
    [Authorize]
    public class FournisseurController : BaseController
    {
        private readonly IFournisseurService _service;
        public FournisseurController(IFournisseurService service) => _service = service;

        [HttpGet]
        public async Task<IActionResult> GetPaged([FromQuery] FournisseurFilterDto filter)
            => Ok(await _service.GetPagedAsync(filter, GetEntrepriseId()));

        [HttpGet("all")]
        public async Task<IActionResult> GetAll()
            => Ok(await _service.GetAllAsync(GetEntrepriseId()));

        [HttpGet("{id:guid}")]
        public async Task<IActionResult> GetById(Guid id)
        {
            var result = await _service.GetByIdAsync(id, GetEntrepriseId());
            return result.Success ? Ok(result) : NotFound(result);
        }

        [HttpPost]
        [Authorize(Roles = "SuperAdmin,Admin,DirecteurGeneral,Magasinier")]
        public async Task<IActionResult> Create([FromBody] CreateFournisseurDto dto)
        {
            var result = await _service.CreateAsync(dto, GetEntrepriseId());
            return result.Success ? Created($"api/v1/fournisseur/{result.Data?.Id}", result) : BadRequest(result);
        }

        [HttpPut("{id:guid}")]
        [Authorize(Roles = "SuperAdmin,Admin,DirecteurGeneral,Magasinier")]
        public async Task<IActionResult> Update(Guid id, [FromBody] UpdateFournisseurDto dto)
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
    }
}
