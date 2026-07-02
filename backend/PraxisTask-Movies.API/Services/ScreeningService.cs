using Microsoft.EntityFrameworkCore;
using PraxisTask_Movies.DTOs;
using PraxisTask_Movies.Interfaces;
using PraxisTask_Movies.Models;

namespace PraxisTask_Movies.Services
{
    public class ScreeningService(AppDbContext context) : GenericService<Screening>(context), IScreeningService
    {
        private const int MinimumGapMinutes = 15;

        public override async Task<IEnumerable<Screening>> GetAllAsync()
            => await _context.Screening.Include(s => s.Movie).Include(s => s.Hall).ToListAsync();

        public override async Task<Screening?> GetByIdAsync(int? id)
        {
            if (id == null) return null;
            return await _context.Screening.Include(s => s.Movie).Include(s => s.Hall).FirstOrDefaultAsync(s => s.Id == id);
        }

        public async Task<IEnumerable<ScreeningDto>> GetAvailableAsync()
        {
            return await _context.Screening
                .Include(s => s.Movie)
                .Include(s => s.Hall)
                .Where(s => s.AvailableSeats > 0)
                .OrderByDescending(s => s.StartTime)
                .Select(s => new ScreeningDto
                {
                    Id = s.Id,
                    MovieTitle = s.Movie.Title,
                    StartTime = s.StartTime,
                    EndTime = s.EndTime,
                    HallId = s.HallId,
                    HallName = s.Hall.Name,
                    AvailableSeats = s.AvailableSeats
                })
                .ToListAsync();
        }

        public async Task<bool> HasOverlapAsync(int hallId, DateTime start, DateTime end, int? excludeScreeningId = null)
        {
            return await _context.Screening.AnyAsync(s =>
                s.HallId == hallId &&
                (!excludeScreeningId.HasValue || s.Id != excludeScreeningId.Value) &&
                start < s.EndTime.AddMinutes(MinimumGapMinutes) &&
                s.StartTime < end.AddMinutes(MinimumGapMinutes));
        }
    }
}