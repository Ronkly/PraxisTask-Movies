using PraxisTask_Movies.Models;

namespace PraxisTask_Movies.Interfaces
{
    public interface IReservationService : IGenericService<Reservation>
    {
        Task<(bool Success, string? Error)> ReserveAsync(int screeningId, string userId);
        Task<IEnumerable<Reservation>> GetMineAsync(string userId);
    }
}