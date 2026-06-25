
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.Rendering;
using Microsoft.EntityFrameworkCore;
using PraxisTask_Movies.Interfaces;
using PraxisTask_Movies.Models;

using Microsoft.AspNetCore.Authorization;

namespace PraxisTask_Movies.Controllers
{
    public class MovieController(IMovieService _movieService, IDirectorService _directorService, IGenreService _genreService) : Controller
    {

        // GET: MOVIES
        public async Task<IActionResult> Index()
        {
            return View(await _movieService.GetAllAsync());
        }

        // GET: MOVIES/Details/5
        public async Task<IActionResult> Details(int? id)
        {
            if (id == null)
            {
                return NotFound();
            }

            var movie = await _movieService.GetByIdAsync(id);

            if (movie == null)
            {
                return NotFound();
            }

            return View(movie);
        }

        // GET: MOVIES/Create
        [Authorize(Roles = "Admin")]
        public async Task<IActionResult> Create()
        {
            var directors = await _directorService.GetAllAsync();
            var directorsList = directors.Select(d => new { d.Id, FullName = d.FirstName + " " + d.SecondName }).ToList();

            ViewBag.Directors = new MultiSelectList(directorsList, "Id", "FullName");
            ViewBag.Genres = new MultiSelectList(await _genreService.GetAllAsync(), "Id", "Name");
            return View();
        }

        // POST: MOVIES/Create
        // To protect from overposting attacks, enable the specific properties you want to bind to.
        // For more details, see http://go.microsoft.com/fwlink/?LinkId=317598.
        [HttpPost]
        [ValidateAntiForgeryToken]
        [Authorize(Roles = "Admin")]
        public async Task<IActionResult> Create([Bind("Id,Title,Description,ReleaseDate,Rating")] Movie movie, int[] selectedDirectors, int[] selectedGenres)
        {
            if (ModelState.IsValid)
            {
                if (selectedDirectors != null)
                {
#pragma warning disable IDE0305
                    movie.Directors = (await _directorService.GetSelectedDirectorsByIdAsync(selectedDirectors)).ToList();
#pragma warning restore IDE0305
                }
                if (selectedGenres != null)
                {
#pragma warning disable IDE0305
                    movie.Genres = (await _genreService.GetSelectedGenresByIdAsync(selectedGenres)).ToList();
#pragma warning restore IDE0305
                }

                await _movieService.AddAsync(movie);
                return RedirectToAction(nameof(Index));
            }

            var directors = await _directorService.GetAllAsync();
            var directorsList = directors.Select(d => new { d.Id, FullName = d.FirstName + " " + d.SecondName }).ToList();

            ViewBag.Directors = new MultiSelectList(directorsList, "Id", "FullName", selectedDirectors);
            ViewBag.Genres = new MultiSelectList(await _genreService.GetAllAsync(), "Id", "Name", selectedGenres);
            return View(movie);
        }

        // GET: MOVIES/Edit/5
        [Authorize(Roles = "Admin")]
        public async Task<IActionResult> Edit(int? id)
        {
            if (id == null) NotFound();

            var movie = await _movieService.GetByIdAsync(id);

            if (movie == null) return NotFound();

            var currentDirectors = movie.Directors.Select(d => d.Id).ToArray();
            var currentGenres = movie.Genres.Select(g => g.Id).ToArray();

            ViewBag.Directors = new MultiSelectList(await _directorService.GetAllAsync(), "Id", "SecondName", currentDirectors);
            ViewBag.Genres = new MultiSelectList(await _genreService.GetAllAsync(), "Id", "Name", currentGenres);

            return View(movie);
        }

        // POST: MOVIES/Edit/5
        // To protect from overposting attacks, enable the specific properties you want to bind to.
        // For more details, see http://go.microsoft.com/fwlink/?LinkId=317598.
        [HttpPost]
        [ValidateAntiForgeryToken]
        [Authorize(Roles = "Admin")]
        public async Task<IActionResult> Edit(int? id, [Bind("Id,Title,Description,ReleaseDate,Rating")] Movie movie, int[] selectedDirectors, int[] selectedGenres)
        {
            if (id != movie.Id) return NotFound();

            if (ModelState.IsValid)
            {
                try
                {
                    var movieToUpdate = await _movieService.GetByIdAsync(id);

                    if (movieToUpdate == null) return NotFound();

                    movieToUpdate.Title = movie.Title;
                    movieToUpdate.Description = movie.Description;
                    movieToUpdate.ReleaseDate = movie.ReleaseDate;
                    movieToUpdate.Rating = movie.Rating;

                    movieToUpdate.Directors.Clear();
                    if (selectedDirectors != null)
                    {
#pragma warning disable IDE0305
                        movieToUpdate.Directors = (await _directorService.GetSelectedDirectorsByIdAsync(selectedDirectors)).ToList();
#pragma warning restore IDE0305                    
                    }

                    movieToUpdate.Genres.Clear();
                    if (selectedGenres != null)
                    {
#pragma warning disable IDE0305
                        movieToUpdate.Genres = (await _genreService.GetSelectedGenresByIdAsync(selectedGenres)).ToList();
#pragma warning restore IDE0305
                    }

                    await _movieService.UpdateAsync(movieToUpdate);
                }
                catch (DbUpdateConcurrencyException)
                {
                    if (!await MovieExists(movie.Id)) return NotFound();
                    else throw;
                }
                return RedirectToAction(nameof(Index));
            }

            ViewBag.Directors = new MultiSelectList(await _directorService.GetAllAsync(), "Id", "SecondName", selectedDirectors);
            ViewBag.Genres = new MultiSelectList(await _genreService.GetAllAsync(), "Id", "Name", selectedGenres);
            return View(movie);
        }

        // GET: MOVIES/Delete/5
        [Authorize(Roles = "Admin")]
        public async Task<IActionResult> Delete(int? id)
        {
            if (id == null)
            {
                return NotFound();
            }

            var movie = await _movieService.GetByIdAsync(id);
            if (movie == null)
            {
                return NotFound();
            }

            return View(movie);
        }

        // POST: MOVIES/Delete/5
        [HttpPost, ActionName("Delete")]
        [ValidateAntiForgeryToken]
        [Authorize(Roles = "Admin")]
        public async Task<IActionResult> DeleteConfirmed(int? id)
        {
            if (id is not int movieId || !await _movieService.ExistsAsync(movieId))
            {
                return NotFound();
            }

            var result = await _movieService.DeleteAsync(movieId);
            if (result.Success)
            {
                return RedirectToAction(nameof(Index));
            }
            else
            {
                return NotFound();
            }
        }

        private async Task<bool> MovieExists(int id)
        {
            return await _movieService.ExistsAsync(id);
        }

        // For react

        [HttpGet]
        public async Task<IActionResult> ApiGetAll()
        {
            var movies = await _movieService.GetAllAsync();
            return Ok(movies);
        }

        [HttpGet("{id}")]
        public async Task<IActionResult> ApiGetById(int id)
        {
            var movie = await _movieService.GetByIdAsync(id);
            return Ok(movie);
        }

        [HttpPost]
        public async Task<IActionResult> ApiCreate([FromBody] Movie movie)
        {
            var result = await _movieService.AddAsync(movie);
            return Ok(result);
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> ApiUpdate(int id, [FromBody] Movie movie)
        {
            var result = await _movieService.UpdateAsync(movie);
            return Ok(result);
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> ApiDelete(int id)
        {
            var result = await _movieService.DeleteAsync(id);
            return Ok(result);
        }
    }
}