
using UserEntity = UserService.Models.UserService;

namespace UserService.Services.Interfaces
{
    public interface IUserService
    {
        Task<List<UserEntity>> GetAllAsync();

        Task<UserEntity?> GetByIdAsync(int id);

        Task<UserEntity> CreateAsync(UserEntity user);

        Task<UserEntity?> UpdateAsync(int id, UserEntity user);

        Task<UserEntity?> PatchAsync(int id, UserEntity user);

        Task<bool> DeleteAsync(int id);
    }
}
