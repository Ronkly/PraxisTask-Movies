using PraxisTask_Movies.Models;
using PraxisTask_Movies.Services;

namespace PraxisTask_Movies.Interfaces
{
    public interface IGenreService
    {
        Task<IEnumerable<Genre>> GetAllAsync();
        Task<Genre?> GetByIdAsync(int? id);
        Task<ServiceResult> AddAsync(Genre genre);
        Task<ServiceResult> UpdateAsync(Genre genre);
        Task<ServiceResult> DeleteAsync(int id);
        Task<bool> ExistsAsync(int id);
        Task<IEnumerable<Genre>> GetSelectedGenresByIdAsync(int[] selectedGenres);
    }
}