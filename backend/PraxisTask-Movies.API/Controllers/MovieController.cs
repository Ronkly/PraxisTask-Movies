using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using PraxisTask_Movies.Interfaces;
using PraxisTask_Movies.Models;
using PraxisTask_Movies.DTOs;
using Microsoft.AspNetCore.Authorization;

namespace PraxisTask_Movies.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class MovieController(IMovieService _movieService, IDirectorService _directorService, IGenreService _genreService) : GenericController<Movie>(_movieService)
    {
        [NonAction]
        public override Task<IActionResult> Create(Movie entity) => base.Create(entity);

        [NonAction]
        public override Task<IActionResult> Update(int id, Movie entity) => base.Update(id, entity);

        [HttpGet("search")]
        public async Task<IActionResult> Search(
            [FromQuery] string? search,
            [FromQuery] int? genreId,
            [FromQuery] int? year,
            [FromQuery] int page = 1,
            [FromQuery] int pageSize = 10)
        {
            var (items, totalCount) = await _movieService.SearchAsync(search, genreId, year, page, pageSize);

            return Ok(new
            {
                items,
                totalCount,
                page,
                pageSize
            });
        }

        [HttpPost]
        [Authorize(Roles = "Admin")]
        public async Task<IActionResult> Create([FromBody] MovieCreateUpdateDto dto)
        {
            if (!ModelState.IsValid) return BadRequest(ModelState);

            var movie = new Movie
            {
                Title = dto.Title,
                Description = dto.Description,
                ReleaseDate = dto.ReleaseDate,
                Rating = dto.Rating,
                DurationMinutes = dto.DurationMinutes
            };

            if (dto.SelectedDirectors != null && dto.SelectedDirectors.Length > 0)
            {
                movie.Directors = (await _directorService.GetSelectedDirectorsByIdAsync(dto.SelectedDirectors)).ToList();
            }

            if (dto.SelectedGenres != null && dto.SelectedGenres.Length > 0)
            {
                movie.Genres = (await _genreService.GetSelectedGenresByIdAsync(dto.SelectedGenres)).ToList();
            }

            await _movieService.AddAsync(movie);
            return CreatedAtAction(nameof(GetById), new { id = movie.Id }, movie);
        }

        [HttpPut("{id}")]
        [Authorize(Roles = "Admin")]
        public async Task<IActionResult> Update(int id, [FromBody] MovieCreateUpdateDto dto)
        {
            if (!ModelState.IsValid) return BadRequest(ModelState);

            var movieToUpdate = await _movieService.GetByIdAsync(id);
            if (movieToUpdate == null) return NotFound();

            movieToUpdate.Title = dto.Title;
            movieToUpdate.Description = dto.Description;
            movieToUpdate.ReleaseDate = dto.ReleaseDate;
            movieToUpdate.Rating = dto.Rating;
            movieToUpdate.DurationMinutes = dto.DurationMinutes;

            movieToUpdate.Directors.Clear();
            if (dto.SelectedDirectors != null && dto.SelectedDirectors.Length > 0)
            {
                movieToUpdate.Directors = (await _directorService.GetSelectedDirectorsByIdAsync(dto.SelectedDirectors)).ToList();
            }

            movieToUpdate.Genres.Clear();
            if (dto.SelectedGenres != null && dto.SelectedGenres.Length > 0)
            {
                movieToUpdate.Genres = (await _genreService.GetSelectedGenresByIdAsync(dto.SelectedGenres)).ToList();
            }

            try
            {
                await _movieService.UpdateAsync(movieToUpdate);
            }
            catch (DbUpdateConcurrencyException)
            {
                if (!await _movieService.ExistsAsync(id)) return NotFound();
                throw;
            }

            return NoContent();
        }
    }
}