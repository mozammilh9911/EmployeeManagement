
using Microsoft.EntityFrameworkCore;
using UserEntity = UserService.Models.UserService;
using UserService.Data;
using UserService.Repositories.Interfaces;

namespace UserService.Repositories
{
    public class UserRepository : IUserRepository
    {
        private readonly UserServiceDbContext _context;

        public UserRepository(UserServiceDbContext context)
        {
            _context = context;
        }

        public async Task<List<UserEntity>> GetAllAsync()
        {
            return await _context.UserServices.ToListAsync();
        }

        public async Task<UserEntity?> GetByIdAsync(int id)
        {
            return await _context.UserServices
                .FirstOrDefaultAsync(user => user.UserServiceId == id);
        }

        public async Task AddAsync(UserEntity user)
        {
            await _context.UserServices.AddAsync(user);
            await _context.SaveChangesAsync();
        }

        public async Task UpdateAsync(UserEntity user)
        {
            _context.UserServices.Update(user);
            await _context.SaveChangesAsync();
        }

        public async Task DeleteAsync(UserEntity user)
        {
            _context.UserServices.Remove(user);
            await _context.SaveChangesAsync();
        }
    }
}
