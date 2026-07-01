using Microsoft.EntityFrameworkCore;
using PraxisTask_Movies.Interfaces;
using PraxisTask_Movies.Models;

namespace PraxisTask_Movies.Services
{
    public class DirectorService(AppDbContext context) : GenericService<Director>(context), IDirectorService
    {
        public override async Task<IEnumerable<Director>> GetAllAsync()
            => await _context.Director.Include(d => d.Movies).ToListAsync();

        public override async Task<Director?> GetByIdAsync(int? id)
        {
            if (id == null) return null;
            return await _context.Director.Include(d => d.Movies).FirstOrDefaultAsync(d => d.Id == id);
        }

        public async Task<IEnumerable<Director>> GetSelectedDirectorsByIdAsync(int[] selectedDirectors)
            => await _context.Director.Where(d => selectedDirectors.Contains(d.Id)).ToListAsync();
    }
}