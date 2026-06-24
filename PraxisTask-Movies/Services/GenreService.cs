using Microsoft.EntityFrameworkCore;
using PraxisTask_Movies.Models;
using PraxisTask_Movies.Interfaces;

namespace PraxisTask_Movies.Services
{
    public class GenreService(AppDbContext _context) : IGenreService
    {

        public async Task<IEnumerable<Genre>> GetAllAsync()
        {
            return await _context.Genre.Include(g => g.Movies).ToListAsync();
        }

        public async Task<Genre?> GetByIdAsync(int? id)
        {
            if (id == null) return null;
            return await _context.Genre.Include(g => g.Movies).FirstOrDefaultAsync(g => g.Id == id);
        }

        public async Task<ServiceResult> AddAsync(Genre genre)
        {
            _context.Genre.Add(genre);
            await _context.SaveChangesAsync();
            return ServiceResult.Ok();
        }

        public async Task<ServiceResult> UpdateAsync(Genre genre)
        {
            _context.Update(genre);
            await _context.SaveChangesAsync();
            return ServiceResult.Ok();
        }

        public async Task<ServiceResult> DeleteAsync(int id)
        {
            var genre = await _context.Genre.FindAsync(id);
            if (genre == null) return ServiceResult.Error("Genre not found");

            _context.Genre.Remove(genre);
            await _context.SaveChangesAsync();
            return ServiceResult.Ok();
        }

        public async Task<bool> ExistsAsync(int id)
        {
            return await _context.Genre.AnyAsync(e => e.Id == id);
        }
        public async Task<IEnumerable<Genre>> GetSelectedGenresByIdAsync(int[] selectedGenres)
        {
            return await _context.Genre.Where(g => selectedGenres.Contains(g.Id)).ToListAsync();
        }
    }
}