using Microsoft.EntityFrameworkCore;
using PraxisTask_Movies.Models;
using PraxisTask_Movies.Interfaces;

namespace PraxisTask_Movies.Services
{
    public class GenreService(AppDbContext _context) : GenericService<Genre>(_context), IGenreService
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
        public async Task<IEnumerable<Genre>> GetSelectedGenresByIdAsync(int[] selectedGenres)
        {
            return await _context.Genre.Where(g => selectedGenres.Contains(g.Id)).ToListAsync();
        }
    }
}