using PraxisTask_Movies.Models;
using PraxisTask_Movies.Services;

namespace PraxisTask_Movies.Interfaces
{
    public interface IMovieService
    {
        Task<IEnumerable<Movie>> GetAllAsync();
        Task<(IEnumerable<Movie> Items, int TotalCount)> SearchAsync(string? search, int? genreId, int? year, int page, int pageSize);
        Task<Movie?> GetByIdAsync(int? id);
        Task<ServiceResult> AddAsync(Movie movie);
        Task<ServiceResult> UpdateAsync(Movie movie);
        Task<ServiceResult> DeleteAsync(int id);
        Task<bool> ExistsAsync(int id);
    }
}