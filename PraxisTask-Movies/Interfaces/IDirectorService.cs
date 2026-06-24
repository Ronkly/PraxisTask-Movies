using PraxisTask_Movies.Models;

namespace PraxisTask_Movies.Interfaces
{
    public interface IDirectorService
    {
        Task<IEnumerable<Director>> GetAllAsync();
        Task<Director?> GetByIdAsync(int? id);
        Task<bool> AddAsync(Director director);
        Task<bool> UpdateAsync(Director director);
        Task<bool> DeleteAsync(int id);
        Task<bool> ExistsAsync(int? id);
        Task<IEnumerable<Director>> GetSelectedDirectorsByIdAsync(int[] selectedDirectors);
    }
}
