using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using TerangaBuild.Server.Data;
using TerangaBuild.Server.Models.Dtos;
using TerangaBuild.Server.Models.Entities.Base;
using TerangaBuild.Server.Models.Responses;

namespace TerangaBuild.Server.Controllers
{
    [Authorize]
    public class NotificationController : BaseController
    {
        private readonly ApplicationDbContext _db;
        public NotificationController(ApplicationDbContext db) => _db = db;

        [HttpGet]
        public async Task<IActionResult> GetMesNotifications([FromQuery] bool nonLuesUniquement = false)
        {
            var userId = GetUserId();
            var query = _db.Notifications
                .Where(n => n.UtilisateurId == userId && !n.EstSupprime)
                .AsQueryable();

            if (nonLuesUniquement)
                query = query.Where(n => !n.EstLue);

            var items = await query
                .OrderByDescending(n => n.CreeLe)
                .Take(50)
                .Select(n => new NotificationDto
                {
                    Id = n.Id,
                    Titre = n.Titre,
                    Message = n.Message,
                    Type = n.Type,
                    EstLue = n.EstLue,
                    Url = n.LienAction,
                    CreeLe = n.CreeLe
                })
                .ToListAsync();

            return Ok(ApiResponse<List<NotificationDto>>.Ok(items));
        }

        [HttpGet("count")]
        public async Task<IActionResult> GetNombreNonLues()
        {
            var count = await _db.Notifications
                .CountAsync(n => n.UtilisateurId == GetUserId() && !n.EstLue && !n.EstSupprime);
            return Ok(ApiResponse<int>.Ok(count));
        }

        [HttpPut("{id:guid}/lire")]
        public async Task<IActionResult> MarquerLue(Guid id)
        {
            var notif = await _db.Notifications
                .FirstOrDefaultAsync(n => n.Id == id && n.UtilisateurId == GetUserId());

            if (notif == null)
                return NotFound(ApiResponse<bool>.Fail("Notification introuvable."));

            notif.EstLue = true;
            notif.LueLe = DateTime.UtcNow;
            await _db.SaveChangesAsync();

            return Ok(ApiResponse<bool>.Ok(true));
        }

        [HttpPut("lire-tout")]
        public async Task<IActionResult> MarquerToutesLues()
        {
            var notifs = await _db.Notifications
                .Where(n => n.UtilisateurId == GetUserId() && !n.EstLue)
                .ToListAsync();

            foreach (var n in notifs)
            {
                n.EstLue = true;
                n.LueLe = DateTime.UtcNow;
            }

            await _db.SaveChangesAsync();
            return Ok(ApiResponse<bool>.Ok(true, $"{notifs.Count} notification(s) marquée(s) comme lue(s)."));
        }

        [HttpPost]
        [Authorize(Roles = "SuperAdmin,Admin")]
        public async Task<IActionResult> Create([FromBody] CreateNotificationDto dto)
        {
            var notif = new Notification
            {
                Id = Guid.NewGuid(),
                UtilisateurId = dto.UtilisateurId,
                EntrepriseId = GetEntrepriseId(),
                Titre = dto.Titre,
                Message = dto.Message,
                Type = dto.Type,
                Canal = dto.Canal,
                LienAction = dto.Url,
                CreeLe = DateTime.UtcNow
            };

            _db.Notifications.Add(notif);
            await _db.SaveChangesAsync();

            return Created($"api/v1/notification/{notif.Id}", ApiResponse<NotificationDto>.Ok(new NotificationDto
            {
                Id = notif.Id,
                Titre = notif.Titre,
                Message = notif.Message,
                Type = notif.Type,
                EstLue = notif.EstLue,
                Url = notif.LienAction,
                CreeLe = notif.CreeLe
            }));
        }

        [HttpDelete("{id:guid}")]
        public async Task<IActionResult> Delete(Guid id)
        {
            var notif = await _db.Notifications
                .FirstOrDefaultAsync(n => n.Id == id && n.UtilisateurId == GetUserId());

            if (notif == null)
                return NotFound(ApiResponse<bool>.Fail("Notification introuvable."));

            notif.EstSupprime = true;
            notif.SupprimeLe = DateTime.UtcNow;
            await _db.SaveChangesAsync();

            return Ok(ApiResponse<bool>.Ok(true));
        }
    }
}
