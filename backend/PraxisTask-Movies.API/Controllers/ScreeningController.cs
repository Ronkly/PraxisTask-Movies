using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Authorization;
using PraxisTask_Movies.Interfaces;
using PraxisTask_Movies.Models;
using PraxisTask_Movies.DTOs;

namespace PraxisTask_Movies.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class ScreeningController(IScreeningService _screeningService, IHallService _hallService, IMovieService _movieService) : ControllerBase
    {
        [HttpGet]
        public async Task<IActionResult> GetAvailable() => Ok(await _screeningService.GetAvailableAsync());

        [HttpGet("{id}")]
        public async Task<IActionResult> GetById(int id)
        {
            var screening = await _screeningService.GetByIdAsync(id);
            if (screening == null) return NotFound();
            return Ok(screening);
        }

        [HttpPost]
        [Authorize(Roles = "Employee")]
        public async Task<IActionResult> Create([FromBody] ScreeningCreateUpdateDto dto)
        {
            if (!ModelState.IsValid) return BadRequest(ModelState);

            if (dto.EndTime <= dto.StartTime)
                return BadRequest(new { error = "End time must be after start time." });

            var hall = await _hallService.GetByIdAsync(dto.HallId);
            if (hall == null) return BadRequest(new { error = "Hall not found." });

            if (!await _movieService.ExistsAsync(dto.MovieId))
                return BadRequest(new { error = "Movie not found." });

            if (await _screeningService.HasOverlapAsync(dto.HallId, dto.StartTime, dto.EndTime))
                return Conflict(new { error = "This hall already has a screening in that time slot (15-minute gap required)." });

            var screening = new Screening
            {
                MovieId = dto.MovieId,
                HallId = dto.HallId,
                StartTime = dto.StartTime,
                EndTime = dto.EndTime,
                AvailableSeats = hall.Capacity
            };

            await _screeningService.AddAsync(screening);
            return CreatedAtAction(nameof(GetById), new { id = screening.Id }, screening);
        }
    }
}