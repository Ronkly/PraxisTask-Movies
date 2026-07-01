using PraxisTask_Movies.Models;
using PraxisTask_Movies.Services;

namespace PraxisTask_Movies.Interfaces
{
    public interface IDirectorService : IGenericService<Director>
    {
        Task<IEnumerable<Director>> GetSelectedDirectorsByIdAsync(int[] selectedDirectors);
    }
}
