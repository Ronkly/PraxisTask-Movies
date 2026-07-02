using Microsoft.EntityFrameworkCore;
using PraxisTask_Movies.Interfaces;
using PraxisTask_Movies.Models;

namespace PraxisTask_Movies.Services
{
    public class ReservationService(AppDbContext context) : GenericService<Reservation>(context), IReservationService
    {
        public override async Task<IEnumerable<Reservation>> GetAllAsync()
            => await _context.Reservation
                .Include(r => r.Screening)
                    .ThenInclude(s => s.Movie)
                .Include(r => r.Screening)
                    .ThenInclude(s => s.Hall)
                .Include(r => r.User)
                .ToListAsync();

        public override async Task<Reservation?> GetByIdAsync(int? id)
        {
            if (id == null) return null;
            return await _context.Reservation
                .Include(r => r.Screening)
                    .ThenInclude(s => s.Movie)
                .Include(r => r.Screening)
                    .ThenInclude(s => s.Hall)
                .Include(r => r.User)
                .FirstOrDefaultAsync(r => r.Id == id);
        }

        public async Task<IEnumerable<Reservation>> GetMineAsync(string userId)
            => await _context.Reservation
                .Where(r => r.UserId == userId)
                .Include(r => r.Screening)
                    .ThenInclude(s => s.Movie)
                .Include(r => r.Screening)
                    .ThenInclude(s => s.Hall)
                .Include(r => r.User)
                .OrderByDescending(r => r.ReservedAt)
                .ToListAsync();

        public async Task<(bool Success, string? Error)> ReserveAsync(int screeningId, string userId)
        {
            using var transaction = await _context.Database.BeginTransactionAsync();

            var screening = await _context.Screening.FirstOrDefaultAsync(s => s.Id == screeningId);
            if (screening == null) return (false, "Screening not found.");

            var alreadyReserved = await _context.Reservation
                .AnyAsync(r => r.ScreeningId == screeningId && r.UserId == userId);
            if (alreadyReserved) return (false, "You already have a reservation for this screening.");

            if (screening.AvailableSeats <= 0) return (false, "No available seats for this screening.");

            screening.AvailableSeats -= 1;
            _context.Reservation.Add(new Reservation
            {
                ScreeningId = screeningId,
                UserId = userId,
                ReservedAt = DateTime.UtcNow
            });

            await _context.SaveChangesAsync();
            await transaction.CommitAsync();

            return (true, null);
        }
    }
}