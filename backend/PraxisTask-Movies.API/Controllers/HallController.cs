using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Authorization;
using PraxisTask_Movies.Interfaces;
using PraxisTask_Movies.Models;
using PraxisTask_Movies.DTOs;

namespace PraxisTask_Movies.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class HallController(IHallService _hallService) : ControllerBase
    {
        private static readonly HashSet<string> AllowedTypes = new(StringComparer.OrdinalIgnoreCase) { "Standard", "3D", "IMAX" };

        [HttpGet]
        public async Task<IActionResult> GetAll() => Ok(await _hallService.GetAllAsync());

        [HttpGet("{id}")]
        public async Task<IActionResult> GetById(int id)
        {
            var hall = await _hallService.GetByIdAsync(id);
            if (hall == null) return NotFound();
            return Ok(hall);
        }

        [HttpPost]
        [Authorize(Roles = "Admin")]
        public async Task<IActionResult> Create([FromBody] HallCreateUpdateDto dto)
        {
            if (!ModelState.IsValid) return BadRequest(ModelState);

            if (!AllowedTypes.Contains(dto.Type))
                return BadRequest(new { error = "Invalid hall type. Allowed values: Standard, 3D, IMAX." });

            if (await _hallService.NameExistsAsync(dto.Name))
                return Conflict(new { error = "A hall with this name already exists." });

            var hall = new Hall { Name = dto.Name, Capacity = dto.Capacity, Type = dto.Type };
            await _hallService.AddAsync(hall);
            return CreatedAtAction(nameof(GetById), new { id = hall.Id }, hall);
        }

        [HttpPut("{id}")]
        [Authorize(Roles = "Admin")]
        public async Task<IActionResult> Update(int id, [FromBody] HallCreateUpdateDto dto)
        {
            if (!ModelState.IsValid) return BadRequest(ModelState);

            var hall = await _hallService.GetByIdAsync(id);
            if (hall == null) return NotFound();

            if (!AllowedTypes.Contains(dto.Type))
                return BadRequest(new { error = "Invalid hall type. Allowed values: Standard, 3D, IMAX." });

            if (await _hallService.NameExistsAsync(dto.Name, id))
                return Conflict(new { error = "A hall with this name already exists." });

            hall.Name = dto.Name;
            hall.Capacity = dto.Capacity;
            hall.Type = dto.Type;

            await _hallService.UpdateAsync(hall);
            return NoContent();
        }

        [HttpDelete("{id}")]
        [Authorize(Roles = "Admin")]
        public async Task<IActionResult> Delete(int id)
        {
            if (!await _hallService.ExistsAsync(id)) return NotFound();

            var result = await _hallService.DeleteAsync(id);
            if (!result.Success) return BadRequest(new { error = result.Message });

            return NoContent();
        }
    }
}