using PraxisTask_Movies.Models;
using PraxisTask_Movies.Services;

namespace PraxisTask_Movies.Interfaces
{
    public interface IDirectorService
    {
        Task<IEnumerable<Director>> GetAllAsync();
        Task<Director?> GetByIdAsync(int? id);
        Task<ServiceResult> AddAsync(Director director);
        Task<ServiceResult> UpdateAsync(Director director);
        Task<ServiceResult> DeleteAsync(int id);
        Task<bool> ExistsAsync(int? id);
        Task<IEnumerable<Director>> GetSelectedDirectorsByIdAsync(int[] selectedDirectors);
    }
}
