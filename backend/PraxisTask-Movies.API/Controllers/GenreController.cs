using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using PraxisTask_Movies.Models;
using PraxisTask_Movies.Interfaces;
using Microsoft.AspNetCore.Authorization;

namespace PraxisTask_Movies.Controllers
{
    public class GenreController(IGenreService _genreService) : Controller
    {
        // GET: Genre
        public async Task<IActionResult> Index()
        {
            return View(await _genreService.GetAllAsync());
        }

        // GET: Genre/Details/5
        public async Task<IActionResult> Details(int? id)
        {
            if (id == null)
            {
                return NotFound();
            }

            var genre = await _genreService.GetByIdAsync(id);

            if (genre == null)
            {
                return NotFound();
            }

            return View(genre);
        }

        // GET: Genre/Create
        [HttpGet]
        [Authorize(Roles = "Admin")]
        public IActionResult Create()
        {
            return View();
        }

        // POST: Genre/Create
        [HttpPost]
        [ValidateAntiForgeryToken]
        [Authorize(Roles = "Admin")]
        public async Task<IActionResult> Create([Bind("Id,Name,Description")] Genre genre)
        {
            if (ModelState.IsValid)
            {
                await _genreService.AddAsync(genre);
                return RedirectToAction(nameof(Index));
            }

            return View(genre);
        }

        // GET: Genre/Edit/5
        [Authorize(Roles = "Admin")]
        public async Task<IActionResult> Edit(int? id)
        {
            if (id == null)
            {
                return NotFound();
            }

            var genre = await _genreService.GetByIdAsync(id);
            if (genre == null)
            {
                return NotFound();
            }
            return View(genre);
        }

        // POST: Genre/Edit/5
        [HttpPost]
        [ValidateAntiForgeryToken]
        [Authorize(Roles = "Admin")]
        public async Task<IActionResult> Edit(int? id, [Bind("Id,Name,Description")] Genre genre)
        {
            if (id != genre.Id)
            {
                return NotFound();
            }

            if (ModelState.IsValid)
            {
                try
                {
                    await _genreService.UpdateAsync(genre);
                }
                catch (DbUpdateConcurrencyException)
                {
                    if (!await GenreExists(genre.Id))
                    {
                        return NotFound();
                    }
                    else
                    {
                        throw;
                    }
                }
                return RedirectToAction(nameof(Index));
            }
            return View(genre);
        }

        // GET: Genre/Delete/5
        [Authorize(Roles = "Admin")]
        public async Task<IActionResult> Delete(int? id)
        {
            if (id == null)
            {
                return NotFound();
            }

            var genre = await _genreService.GetByIdAsync(id);

            if (genre == null)
            {
                return NotFound();
            }

            return View(genre);
        }

        // POST: Genre/Delete/5
        [HttpPost, ActionName("Delete")]
        [ValidateAntiForgeryToken]
        [Authorize(Roles = "Admin")]
        public async Task<IActionResult> DeleteConfirmed(int id)
        {
            var result = await _genreService.DeleteAsync(id);
            if (result.Success)
            {
                return RedirectToAction(nameof(Index));
            }
            return NotFound();
        }

        private async Task<bool> GenreExists(int id)
        {
            return await _genreService.ExistsAsync(id);
        }

        // For react
        [HttpGet]
        public async Task<IActionResult> ApiGetAll()
        {
            var genres = await _genreService.GetAllAsync();
            return Ok(genres);
        }

        [HttpGet("{id}")]
        public async Task<IActionResult> ApiGetById(int id)
        {
            var genre = await _genreService.GetByIdAsync(id);
            return Ok(genre);
        }

        [HttpPost]
        public async Task<IActionResult> ApiCreate([FromBody] Genre genre)
        {
            var result = await _genreService.AddAsync(genre);
            return Ok(result);
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> ApiUpdate(int id, [FromBody] Genre genre)
        {
            var result = await _genreService.UpdateAsync(genre);
            return Ok(result);
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> ApiDelete(int id)
        {
            var result = await _genreService.DeleteAsync(id);
            return Ok(result);
        }
    }
}