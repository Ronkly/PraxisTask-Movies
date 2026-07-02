using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Authorization;
using System.Security.Claims;
using PraxisTask_Movies.Models;
using PraxisTask_Movies.Interfaces;
using PraxisTask_Movies.DTOs;

namespace PraxisTask_Movies.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    [Authorize]
    public class ReservationController(IReservationService _reservationService) : GenericController<Reservation>(_reservationService)
    {
        [NonAction]
        public override Task<IActionResult> Create(Reservation entity) => base.Create(entity);

        [HttpPost]
        public async Task<IActionResult> Create([FromBody] ReservationCreateDto dto)
        {
            if (!ModelState.IsValid) return BadRequest(ModelState);

            var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);
            if (userId == null) return Unauthorized();

            var (success, error) = await _reservationService.ReserveAsync(dto.ScreeningId, userId);
            if (!success) return BadRequest(new { error });

            return NoContent();
        }

        [HttpGet("mine")]
        public async Task<IActionResult> GetMine()
        {
            var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);
            if (userId == null) return Unauthorized();

            return Ok(await _reservationService.GetMineAsync(userId));
        }
    }
}