using TerangaBuild.Server.Models.Dtos;
using TerangaBuild.Server.Models.Responses;

namespace TerangaBuild.Server.Services.Interfaces
{
    public interface IPaiementService
    {
        Task<ApiResponse<PaiementDto>> EnregistrerAsync(CreatePaiementDto dto, Guid entrepriseId);
        Task<ApiResponse<IEnumerable<PaiementDto>>> GetByFactureAsync(Guid factureId);
        Task<ApiResponse<IEnumerable<PaiementDto>>> GetByEntrepriseAsync(Guid entrepriseId);
        Task<ApiResponse<bool>> DeleteAsync(Guid id, Guid entrepriseId);
    }
}
