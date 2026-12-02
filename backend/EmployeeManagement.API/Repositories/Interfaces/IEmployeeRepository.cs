
using EmployeeManagement.API.Models;

namespace EmployeeManagement.API.Repositories.Interfaces
{
    public interface IEmployeeRepository
    {
        // READ
        Task<IEnumerable<Employee>> GetAllEmployeesAsync();

        Task<Employee?> GetEmployeeByIdAsync(int id);

        Task<Employee?> GetEmployeeByUserIdAsync(int userId);

        Task<bool> EmployeeExistsAsync(int id);

        // CREATE
        Task<Employee> AddEmployeeAsync(Employee employee);

        // UPDATE
        Task<Employee?> GetEmployeeByIdForUpdateAsync(int id);

        Task UpdateEmployeeAsync(Employee employee);

        // LINK USER TO EMPLOYEE
        Task<Employee?> LinkUserToEmployeeAsync(
            int employeeId,
            int userId);

        // UNLINK USER FROM EMPLOYEE
        Task<Employee?> UnlinkUserFromEmployeeAsync(int employeeId);

        // DELETE
        Task DeleteEmployeeAsync(Employee employee);
    }
}
