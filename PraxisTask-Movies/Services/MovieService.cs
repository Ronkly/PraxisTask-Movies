using Microsoft.EntityFrameworkCore;
using PraxisTask_Movies.Interfaces;
using PraxisTask_Movies.Models;

namespace PraxisTask_Movies.Services
{
    public class MovieService(AppDbContext _context) : IMovieService
    {
        public async Task<IEnumerable<Movie>> GetAllAsync()
        {
            return await _context.Movie.Include(g => g.Directors).Include(g => g.Genres).ToListAsync();
        }

        public async Task<Movie?> GetByIdAsync(int? id)
        {
            if (id == null)
            {
                return null;
            }
            return await _context.Movie.Include(g => g.Directors).Include(g => g.Genres).FirstOrDefaultAsync(g => g.Id == id);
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
