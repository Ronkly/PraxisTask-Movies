using PraxisTask_Movies.Services;

namespace PraxisTask_Movies.Interfaces
{
    public interface IGenericService<T> where T : class
    {
        Task<IEnumerable<T>> GetAllAsync();
        Task<T?> GetByIdAsync(int? id);
        Task<ServiceResult> AddAsync(T entity);
        Task<ServiceResult> UpdateAsync(T entity);
        Task<ServiceResult> DeleteAsync(int id);
        Task<bool> ExistsAsync(int id);
    }
}