
using UserEntity = UserService.Models.UserService;
using UserService.Repositories.Interfaces;
using UserService.Services.Interfaces;

namespace UserService.Services
{
    public class UserService : IUserService
    {
        private readonly IUserRepository _userRepository;

        public UserService(IUserRepository userRepository)
        {
            _userRepository = userRepository;
        }

        public async Task<List<UserEntity>> GetAllAsync()
        {
            return await _userRepository.GetAllAsync();
        }

        public async Task<UserEntity?> GetByIdAsync(int id)
        {
            return await _userRepository.GetByIdAsync(id);
        }

        public async Task<UserEntity> CreateAsync(UserEntity user)
        {
            await _userRepository.AddAsync(user);

            return user;
        }

        public async Task<UserEntity?> UpdateAsync(int id, UserEntity user)
        {
            var existingUser = await _userRepository.GetByIdAsync(id);

            if (existingUser == null)
            {
                return null;
            }

            existingUser.UserEmail = user.UserEmail;
            existingUser.UserMobile = user.UserMobile;
            existingUser.UserAddress = user.UserAddress;
            existingUser.UserMaritalStatus = user.UserMaritalStatus;
            existingUser.UserAge = user.UserAge;

            await _userRepository.UpdateAsync(existingUser);

            return existingUser;
        }

        public async Task<UserEntity?> PatchAsync(int id, UserEntity user)
        {
            var existingUser = await _userRepository.GetByIdAsync(id);

            if (existingUser == null)
            {
                return null;
            }

            if (user.UserEmail != null)
                existingUser.UserEmail = user.UserEmail;

            if (user.UserMobile != null)
                existingUser.UserMobile = user.UserMobile;

            if (user.UserAddress != null)
                existingUser.UserAddress = user.UserAddress;

            if (user.UserMaritalStatus != null)
                existingUser.UserMaritalStatus = user.UserMaritalStatus;

            if (user.UserAge.HasValue)
                existingUser.UserAge = user.UserAge;

            await _userRepository.UpdateAsync(existingUser);

            return existingUser;
        }

        public async Task<bool> DeleteAsync(int id)
        {
            var existingUser = await _userRepository.GetByIdAsync(id);

            if (existingUser == null)
            {
                return false;
            }

            await _userRepository.DeleteAsync(existingUser);

            return true;
        }
    }
}
