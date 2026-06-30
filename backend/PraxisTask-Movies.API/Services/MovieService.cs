using Microsoft.EntityFrameworkCore;
using PraxisTask_Movies.Interfaces;
using PraxisTask_Movies.Models;

namespace PraxisTask_Movies.Services
{
    public class MovieService(AppDbContext _context) : IMovieService
    {
        public async Task<IEnumerable<Movie>> GetAllAsync()
        {
            return await _context.Movie.Include(m => m.Directors).Include(m => m.Genres).ToListAsync();
        }
        public async Task<(IEnumerable<Movie> Items, int TotalCount)> SearchAsync(string? search, int? genreId, int? year, int page, int pageSize)
        {
            var query = _context.Movie.Include(m => m.Directors).Include(m => m.Genres).AsQueryable();

            if (!string.IsNullOrWhiteSpace(search))
            {
                query = query.Where(m =>
                    m.Title.Contains(search) ||
                    (m.Description != null && m.Description.Contains(search)));
            }

            if (genreId.HasValue)
            {
                query = query.Where(m => m.Genres.Any(g => g.Id == genreId.Value));
            }

            if (year.HasValue)
            {
                query = query.Where(m => m.ReleaseDate != null && m.ReleaseDate.Value.Year == year.Value);
            }

            var totalCount = await query.CountAsync();

            var items = await query
                .OrderBy(m => m.Id)
                .Skip((page - 1) * pageSize)
                .Take(pageSize)
                .ToListAsync();

            return (items, totalCount);
        }

        public async Task<Movie?> GetByIdAsync(int? id)
        {
            if (id == null)
            {
                return null;
            }
            return await _context.Movie.Include(m => m.Directors).Include(m => m.Genres).FirstOrDefaultAsync(m => m.Id == id);
        }

        public async Task<ServiceResult> AddAsync(Movie movie)
        {
            _context.Movie.Add(movie);
            await _context.SaveChangesAsync();
            return ServiceResult.Ok();
        }

        public async Task<ServiceResult> UpdateAsync(Movie movie)
        {
            _context.Update(movie);
            await _context.SaveChangesAsync();
            return ServiceResult.Ok();
        }

        public async Task<ServiceResult> DeleteAsync(int id)
        {
            var movie = await _context.Movie.FindAsync(id);
            if (movie == null) return ServiceResult.Error("Movie not found");

            _context.Movie.Remove(movie);
            await _context.SaveChangesAsync();
            return ServiceResult.Ok();
        }

        public async Task<bool> ExistsAsync(int id)
        {
            return await _context.Movie.AnyAsync(e => e.Id == id);
        }
    }
}
