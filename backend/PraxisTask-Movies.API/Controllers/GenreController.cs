using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using PraxisTask_Movies.Models;
using PraxisTask_Movies.Interfaces;
using Microsoft.AspNetCore.Authorization;

namespace PraxisTask_Movies.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class GenreController(IGenreService _genreService) : ControllerBase
    {
        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            return Ok(await _genreService.GetAllAsync());
        }

        [HttpGet("{id}")]
        public async Task<IActionResult> GetById(int id)
        {
            var genre = await _genreService.GetByIdAsync(id);
            if (genre == null) return NotFound();
            return Ok(genre);
        }

        [HttpPost]
        [Authorize(Roles = "Admin")]
        public async Task<IActionResult> Create([FromBody] Genre genre)
        {
            if (!ModelState.IsValid) return BadRequest(ModelState);
            await _genreService.AddAsync(genre);
            return CreatedAtAction(nameof(GetById), new { id = genre.Id }, genre);
        }

        [HttpPut("{id}")]
        [Authorize(Roles = "Admin")]
        public async Task<IActionResult> Update(int id, [FromBody] Genre genre)
        {
            if (id != genre.Id) return BadRequest();
            if (!ModelState.IsValid) return BadRequest(ModelState);

            try
            {
                await _genreService.UpdateAsync(genre);
            }
            catch (DbUpdateConcurrencyException)
            {
                if (!await _genreService.ExistsAsync(id)) return NotFound();
                throw;
            }
            return NoContent();
        }

        [HttpDelete("{id}")]
        [Authorize(Roles = "Admin")]
        public async Task<IActionResult> Delete(int id)
        {
            var result = await _genreService.DeleteAsync(id);
            if (!result.Success) return NotFound();
            return NoContent();
        }
    }
}