
using EmployeeManagement.API.Models.DTOs.User;
using EmployeeManagement.API.Models.DTOs.Employee;

namespace EmployeeManagement.API.Services.Interfaces
{
    public interface IUserService
    {
        // GET ALL USERS
        Task<IEnumerable<UserResponseDto>> GetAllUsersAsync();

        // GET USER BY ID
        Task<UserResponseDto?> GetUserByIdAsync(int id);

        // GET USER BY EMAIL
        Task<UserResponseDto?> GetUserByEmailAsync(string email);

        // GET USER BY USERNAME
        Task<UserResponseDto?> GetUserByUsernameAsync(string username);

        // CHECK USER EXISTS
        Task<bool> UserExistsAsync(int id);

        // GET EMPLOYEE THROUGH EMPLOYEESERVICE
        Task<EmployeeResponseDto?> GetEmployeeByUserIdAsync(int userId);
    }
}
