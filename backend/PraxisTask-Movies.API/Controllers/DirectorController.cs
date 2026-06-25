using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using PraxisTask_Movies.Interfaces;
using PraxisTask_Movies.Models;
using Microsoft.AspNetCore.Authorization;

namespace PraxisTask_Movies.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class DirectorController(IDirectorService _directorService) : ControllerBase
    {
        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            return Ok(await _directorService.GetAllAsync());
        }

        [HttpGet("{id}")]
        public async Task<IActionResult> GetById(int id)
        {
            var director = await _directorService.GetByIdAsync(id);
            if (director == null) return NotFound();
            return Ok(director);
        }

        [HttpPost]
        [Authorize(Roles = "Admin")]
        public async Task<IActionResult> Create([FromBody] Director director)
        {
            if (!ModelState.IsValid) return BadRequest(ModelState);
            await _directorService.AddAsync(director);
            return CreatedAtAction(nameof(GetById), new { id = director.Id }, director);
        }

        [HttpPut("{id}")]
        [Authorize(Roles = "Admin")]
        public async Task<IActionResult> Update(int id, [FromBody] Director director)
        {
            if (id != director.Id) return BadRequest();
            if (!ModelState.IsValid) return BadRequest(ModelState);

            try
            {
                await _directorService.UpdateAsync(director);
            }
            catch (DbUpdateConcurrencyException)
            {
                if (!await _directorService.ExistsAsync(id)) return NotFound();
                throw;
            }
            return NoContent();
        }

        [HttpDelete("{id}")]
        [Authorize(Roles = "Admin")]
        public async Task<IActionResult> Delete(int id)
        {
            if (!await _directorService.ExistsAsync(id)) return NotFound();
            var result = await _directorService.DeleteAsync(id);
            if (!result.Success) return BadRequest();
            return NoContent();
        }
    }
}