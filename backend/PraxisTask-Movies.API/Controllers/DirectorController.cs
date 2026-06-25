using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using PraxisTask_Movies.Interfaces;
using PraxisTask_Movies.Models;
using PraxisTask_Movies.Services;
using Microsoft.AspNetCore.Authorization;

namespace PraxisTask_Movies.Controllers
{

    public class DirectorController(IDirectorService _directorService) : Controller
    {

        // GET: DIRECTORS
        public async Task<IActionResult> Index()
        {
            return View(await _directorService.GetAllAsync());
        }

        // GET: DIRECTORS/Details/5
        public async Task<IActionResult> Details(int? id)
        {
            if (id == null)
            {
                return NotFound();
            }
            var director = await _directorService.GetByIdAsync(id);
            if (director == null)
            {
                return NotFound();
            }

            return View(director);
        }

        // GET: DIRECTORS/Create
        [Authorize(Roles = "Admin")]
        public IActionResult Create()
        {
            return View();
        }

        // POST: DIRECTORS/Create
        // To protect from overposting attacks, enable the specific properties you want to bind to.
        // For more details, see http://go.microsoft.com/fwlink/?LinkId=317598.
        [HttpPost]
        [ValidateAntiForgeryToken]
        [Authorize(Roles = "Admin")]
        public async Task<IActionResult> Create([Bind("Id,FirstName,MiddleName,SecondName,Biography,Birthday,Movies")] Director director)
        {
            if (ModelState.IsValid)
            {
                await _directorService.AddAsync(director);
                return RedirectToAction(nameof(Index));
            }
            return View(director);
        }

        // GET: DIRECTORS/Edit/5
        [Authorize(Roles = "Admin")]
        public async Task<IActionResult> Edit(int? id)
        {
            if (id == null)
            {
                return NotFound();
            }
            var director = await _directorService.GetByIdAsync(id);
            if (director == null)
            {
                return NotFound();
            }
            return View(director);
        }

        // POST: DIRECTORS/Edit/5
        // To protect from overposting attacks, enable the specific properties you want to bind to.
        // For more details, see http://go.microsoft.com/fwlink/?LinkId=317598.
        [HttpPost]
        [ValidateAntiForgeryToken]
        [Authorize(Roles = "Admin")]
        public async Task<IActionResult> Edit(int? id, [Bind("Id,FirstName,MiddleName,SecondName,Biography,Birthday,Movies")] Director director)
        {
            if (id != director.Id)
            {
                return NotFound();
            }

            if (ModelState.IsValid)
            {
                try
                {
                    await _directorService.UpdateAsync(director);
                }
                catch (DbUpdateConcurrencyException)
                {
                    if (!await DirectorExists(director.Id))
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
            return View(director);
        }

        // GET: DIRECTORS/Delete/5
        [Authorize(Roles = "Admin")]
        public async Task<IActionResult> Delete(int? id)
        {
            if (id == null)
            {
                return NotFound();
            }

            var director = await _directorService.GetByIdAsync(id);
            if (director == null)
            {
                return NotFound();
            }

            return View(director);
        }

        // POST: DIRECTORS/Delete/5
        [HttpPost, ActionName("Delete")]
        [ValidateAntiForgeryToken]
        [Authorize(Roles = "Admin")]
        public async Task<IActionResult> DeleteConfirmed(int? id)
        {
            if (id == null)
            {
                return NotFound();
            }
            if (await _directorService.ExistsAsync(id.Value))
            {
                var result = await _directorService.DeleteAsync(id.Value);
                if (result.Success)
                {
                    return RedirectToAction(nameof(Index));
                }
            }
            return NotFound();

        }

        private async Task<bool> DirectorExists(int? id)
        {
            if (id == null)
            {
                return false;
            }
            return await _directorService.ExistsAsync(id);
        }

        // For react
        [HttpGet]
        public async Task<IActionResult> ApiGetAll()
        {
            var directors = await _directorService.GetAllAsync();
            return Ok(directors);
        }

        [HttpGet("{id}")]
        public async Task<IActionResult> ApiGetById(int id)
        {
            var director = await _directorService.GetByIdAsync(id);
            return Ok(director);
        }

        [HttpPost]
        public async Task<IActionResult> ApiCreate([FromBody] Director director)
        {
            var result = await _directorService.AddAsync(director);
            return Ok(result);
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> ApiUpdate(int id, [FromBody] Director director)
        {
            var result = await _directorService.UpdateAsync(director);
            return Ok(result);
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> ApiDelete(int id)
        {
            var result = await _directorService.DeleteAsync(id);
            return Ok(result);
        }
    }
}