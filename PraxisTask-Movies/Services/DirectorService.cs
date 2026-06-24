using Microsoft.EntityFrameworkCore;
using PraxisTask_Movies.Interfaces;
using PraxisTask_Movies.Models;

namespace PraxisTask_Movies.Services
{
    public class DirectorService (AppDbContext _context) : IDirectorService
    {

        public async Task<IEnumerable<Director>> GetAllAsync()
        {
            return await _context.Director.Include(g => g.Movies).ToListAsync();
        }

        public async Task<Director?> GetByIdAsync(int? id)
        {
            if (id == null)
            {
                return null;
            }
            return await _context.Director.Include(g => g.Movies).FirstOrDefaultAsync(g => g.Id == id);
        }

        public async Task<ServiceResult> AddAsync(Director director)
        {
            _context.Director.Add(director);
            await _context.SaveChangesAsync();
            return ServiceResult.Ok();
        }

        public async Task<ServiceResult> UpdateAsync(Director director)
        {
            _context.Update(director);
            await _context.SaveChangesAsync();
            return ServiceResult.Ok();
        }

        public async Task<ServiceResult> DeleteAsync(int id)
        {
            var director = await _context.Director.FindAsync(id);
            if (director == null) return ServiceResult.Error("Director not found");

            _context.Director.Remove(director);
            await _context.SaveChangesAsync();
            return ServiceResult.Ok();
        }

        public async Task<bool> ExistsAsync(int? id)
        {
            return await _context.Director.AnyAsync(e => e.Id == id);
        }
        public async Task<IEnumerable<Director>> GetSelectedDirectorsByIdAsync(int[] selectedDirectors)
        {
            return await _context.Director.Where(d => selectedDirectors.Contains(d.Id)).ToListAsync();
        }
    }
}
