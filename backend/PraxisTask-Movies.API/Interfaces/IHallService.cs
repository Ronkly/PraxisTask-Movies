using PraxisTask_Movies.Models;

namespace PraxisTask_Movies.Interfaces
{
    public interface IHallService : IGenericService<Hall>
    {
        Task<bool> NameExistsAsync(string name, int? excludeId = null);
        Task<bool> HasScreeningsAsync(int hallId);
    }
}