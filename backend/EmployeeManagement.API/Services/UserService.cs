
using EmployeeManagement.API.Models.DTOs.User;
using EmployeeManagement.API.Models.DTOs.Employee;
using EmployeeManagement.API.Repositories.Interfaces;
using EmployeeManagement.API.Services.Interfaces;
using Microsoft.Extensions.DependencyInjection;

namespace EmployeeManagement.API.Services
{
    public class UserService : IUserService
    {
        private readonly IUserRepository _userRepository;
        private readonly IServiceScopeFactory _serviceScopeFactory;

        public UserService(
            IUserRepository userRepository,
            IServiceScopeFactory serviceScopeFactory)
        {
            _userRepository = userRepository;
            _serviceScopeFactory = serviceScopeFactory;
        }

        public async Task<IEnumerable<UserResponseDto>> GetAllUsersAsync()
        {
            var users = await _userRepository.GetAllUsersAsync();

            return users.Select(user => new UserResponseDto
            {
                Id = user.Id,
                Username = user.Username,
                Email = user.Email
            });
        }

        public async Task<UserResponseDto?> GetUserByIdAsync(int id)
        {
            var user = await _userRepository.GetUserByIdAsync(id);

            if (user == null)
                return null;

            return new UserResponseDto
            {
                Id = user.Id,
                Username = user.Username,
                Email = user.Email
            };
        }

        public async Task<UserResponseDto?> GetUserByEmailAsync(string email)
        {
            var user = await _userRepository.GetUserByEmailAsync(email);

            if (user == null)
                return null;

            return new UserResponseDto
            {
                Id = user.Id,
                Username = user.Username,
                Email = user.Email
            };
        }

        public async Task<UserResponseDto?> GetUserByUsernameAsync(string username)
        {
            var user = await _userRepository.GetUserByUsernameAsync(username);

            if (user == null)
                return null;

            return new UserResponseDto
            {
                Id = user.Id,
                Username = user.Username,
                Email = user.Email
            };
        }

        public Task<bool> UserExistsAsync(int id)
        {
            return _userRepository.UserExistsAsync(id);
        }

        // USER SERVICE → EMPLOYEE SERVICE
        public async Task<EmployeeResponseDto?> GetEmployeeByUserIdAsync(int userId)
        {
            using var scope = _serviceScopeFactory.CreateScope();

            var employeeService = scope.ServiceProvider
                .GetRequiredService<IEmployeeService>();

            return await employeeService.GetEmployeeByUserIdAsync(userId);
        }
    }
}
