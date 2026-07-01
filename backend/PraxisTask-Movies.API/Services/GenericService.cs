using Microsoft.EntityFrameworkCore;
using PraxisTask_Movies.Interfaces;
using PraxisTask_Movies.Models;

namespace PraxisTask_Movies.Services
{
    public class GenericService<T> : IGenericService<T> where T : class, IEntity
    {
        protected readonly AppDbContext _context;
        protected readonly DbSet<T> _dbSet;

        public GenericService(AppDbContext context)
        {
            _context = context;
            _dbSet = context.Set<T>();
        }

        public virtual async Task<IEnumerable<T>> GetAllAsync()
            => await _dbSet.ToListAsync();

        public virtual async Task<T?> GetByIdAsync(int? id)
        {
            if (id == null) return null;
            return await _dbSet.FindAsync(id.Value);
        }

        public virtual async Task<ServiceResult> AddAsync(T entity)
        {
            _dbSet.Add(entity);
            await _context.SaveChangesAsync();
            return ServiceResult.Ok();
        }

        public virtual async Task<ServiceResult> UpdateAsync(T entity)
        {
            _context.Update(entity);
            await _context.SaveChangesAsync();
            return ServiceResult.Ok();
        }

        public virtual async Task<ServiceResult> DeleteAsync(int id)
        {
            var entity = await _dbSet.FindAsync(id);
            if (entity == null) return ServiceResult.Error($"{typeof(T).Name} not found");

            _dbSet.Remove(entity);
            await _context.SaveChangesAsync();
            return ServiceResult.Ok();
        }

        public virtual async Task<bool> ExistsAsync(int id)
            => await _dbSet.AnyAsync(e => e.Id == id);
    }
}