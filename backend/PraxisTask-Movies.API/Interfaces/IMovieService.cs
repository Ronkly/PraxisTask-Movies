using PraxisTask_Movies.Models;
using PraxisTask_Movies.Services;

namespace PraxisTask_Movies.Interfaces
{
    public interface IMovieService : IGenericService<Movie>
    {
        Task<(IEnumerable<Movie> Items, int TotalCount)> SearchAsync(string? search, int? genreId, int? year, int page, int pageSize);
    }
}