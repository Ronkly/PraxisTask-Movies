using PraxisTask_Movies.DTOs;
using PraxisTask_Movies.Models;

namespace PraxisTask_Movies.Interfaces
{
    public interface IScreeningService : IGenericService<Screening>
    {
        Task<IEnumerable<ScreeningDto>> GetAvailableAsync();
        Task<bool> HasOverlapAsync(int hallId, DateTime start, DateTime end, int? excludeScreeningId = null);
    }
}