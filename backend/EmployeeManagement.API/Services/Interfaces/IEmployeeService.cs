
using EmployeeManagement.API.Models.DTOs.Employee;

namespace EmployeeManagement.API.Services.Interfaces
{
    public interface IEmployeeService
    {
        // READ
        Task<IEnumerable<EmployeeResponseDto>> GetAllEmployeesAsync();

        Task<EmployeeResponseDto?> GetEmployeeByIdAsync(int id);

        Task<EmployeeResponseDto?> GetEmployeeByUserIdAsync(int userId);

        Task<bool> EmployeeExistsAsync(int id);

        // CREATE
        Task<EmployeeResponseDto> CreateEmployeeAsync(
            EmployeeManagement.API.DTOs.CreateEmployeeDto employeeDto);

        // UPDATE
        Task<EmployeeResponseDto?> UpdateEmployeeAsync(
            int id,
            EmployeeManagement.API.DTOs.UpdateEmployeeDto employeeDto);

        // LINK USER TO EMPLOYEE
        Task<EmployeeResponseDto?> LinkUserToEmployeeAsync(
            int employeeId,
            int userId);

        // UNLINK USER FROM EMPLOYEE
        Task<EmployeeResponseDto?> UnlinkUserFromEmployeeAsync(
            int employeeId);

        // DELETE
        Task<bool> DeleteEmployeeAsync(int id);
    }
}
