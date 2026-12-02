
using UserEntity = UserService.Models.UserService;

namespace UserService.Repositories.Interfaces
{
    public interface IUserRepository
    {
        Task<List<UserEntity>> GetAllAsync();

        Task<UserEntity?> GetByIdAsync(int id);

        Task AddAsync(UserEntity user);

        Task UpdateAsync(UserEntity user);

        Task DeleteAsync(UserEntity user);
    }
}
