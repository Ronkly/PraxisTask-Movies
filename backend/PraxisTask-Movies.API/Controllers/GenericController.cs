using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using PraxisTask_Movies.Models;
using PraxisTask_Movies.Interfaces;
using Microsoft.AspNetCore.Authorization;

namespace PraxisTask_Movies.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class GenericController<T>(IGenericService<T> _service) : ControllerBase where T : class, IEntity
    {
        [HttpGet]
        public virtual async Task<IActionResult> GetAll()
        {
            return Ok(await _service.GetAllAsync());
        }

        [HttpGet("{id}")]
        public virtual async Task<IActionResult> GetById(int id)
        {
            var entity = await _service.GetByIdAsync(id);
            return entity == null ? NotFound() : Ok(entity);
        }

        [HttpPost]
        [Authorize(Roles = "Admin")]
        public virtual async Task<IActionResult> Create([FromBody] T entity)
        {
            if (!ModelState.IsValid) return BadRequest(ModelState);
            await _service.AddAsync(entity);
            return CreatedAtAction(nameof(GetById), new { id = entity.Id }, entity);
        }

        [HttpPut("{id}")]
        [Authorize(Roles = "Admin")]
        public virtual async Task<IActionResult> Update(int id, [FromBody] T entity)
        {
            if (id != entity.Id) return BadRequest();
            if (!ModelState.IsValid) return BadRequest(ModelState);

            try
            {
                await _service.UpdateAsync(entity);
            }
            catch (DbUpdateConcurrencyException)
            {
                if (!await _service.ExistsAsync(id)) return NotFound();
                throw;
            }
            return NoContent();
        }

        [HttpDelete("{id}")]
        [Authorize(Roles = "Admin")]
        public virtual async Task<IActionResult> Delete(int id)
        {
            if (!await _service.ExistsAsync(id)) return NotFound();
            var result = await _service.DeleteAsync(id);
            if (!result.Success) return BadRequest(new { error = result.Message });
            return NoContent();
        }
    }
}