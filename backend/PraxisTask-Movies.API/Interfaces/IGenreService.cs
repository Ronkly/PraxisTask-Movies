using PraxisTask_Movies.Models;

namespace PraxisTask_Movies.Interfaces
{
    public interface IGenreService : IGenericService<Genre>
    {
        Task<IEnumerable<Genre>> GetSelectedGenresByIdAsync(int[] selectedGenres);
    }
}