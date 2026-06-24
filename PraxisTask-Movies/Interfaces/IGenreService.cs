using PraxisTask_Movies.Models;

namespace PraxisTask_Movies.Interfaces
{
    public interface IGenreService
    {
        Task<IEnumerable<Genre>> GetAllAsync();
        Task<Genre?> GetByIdAsync(int? id);
        Task<bool> AddAsync(Genre genre);
        Task<bool> UpdateAsync(Genre genre);
        Task<bool> DeleteAsync(int id);
        Task<bool> ExistsAsync(int id);
        Task<IEnumerable<Genre>> GetSelectedGenresByIdAsync(int[] selectedGenres);
    }
}