using Microsoft.EntityFrameworkCore;
using PraxisTask_Movies.Interfaces;
using PraxisTask_Movies.Models;

namespace PraxisTask_Movies.Services
{
    public class HallService(AppDbContext context) : GenericService<Hall>(context), IHallService
    {
        public override async Task<IEnumerable<Hall>> GetAllAsync()
            => await _context.Hall
                .Include(h => h.Screenings)
                .ThenInclude(s => s.Movie)
                .ToListAsync();

        public override async Task<Hall?> GetByIdAsync(int? id)
        {
            if (id == null) return null;
            return await _context.Hall
                .Include(h => h.Screenings)
                .ThenInclude(s => s.Movie)
                .FirstOrDefaultAsync(h => h.Id == id);
        }

        public async Task<bool> NameExistsAsync(string name, int? excludeId = null)
            => await _context.Hall.AnyAsync(h => h.Name == name && (!excludeId.HasValue || h.Id != excludeId.Value));

        public async Task<bool> HasScreeningsAsync(int hallId)
            => await _context.Screening.AnyAsync(s => s.HallId == hallId);

        public override async Task<ServiceResult> DeleteAsync(int id)
        {
            if (await HasScreeningsAsync(id))
                return ServiceResult.Error("Cannot delete a hall that already has scheduled screenings.");

            return await base.DeleteAsync(id);
        }
    }
}