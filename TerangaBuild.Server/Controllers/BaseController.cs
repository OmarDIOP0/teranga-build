using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;

namespace TerangaBuild.Server.Controllers
{
    [ApiController]
    [Route("api/v1/[controller]")]
    public abstract class BaseController : ControllerBase
    {
        protected Guid GetUserId()
            => Guid.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier)!);

        protected Guid GetEntrepriseId()
        {
            var value = User.FindFirstValue("entrepriseId")
                ?? throw new InvalidOperationException("Claim 'entrepriseId' absent du token JWT.");
            return Guid.Parse(value);
        }
    }
}
