
using EmployeeManagement.API.Models;
using EmployeeManagement.API.DTOs;
using EmployeeManagement.API.Models.DTOs.Employee;
using EmployeeManagement.API.Models.DTOs.User;
using EmployeeManagement.API.Repositories.Interfaces;
using EmployeeManagement.API.Services.Interfaces;

namespace EmployeeManagement.API.Services
{
    public class EmployeeService : IEmployeeService
    {
        private readonly IEmployeeRepository _employeeRepository;
        private readonly IUserService _userService;

        public EmployeeService(
            IEmployeeRepository employeeRepository,
            IUserService userService)
        {
            _employeeRepository = employeeRepository;
            _userService = userService;
        }

        // GET ALL EMPLOYEES
        public async Task<IEnumerable<EmployeeResponseDto>> GetAllEmployeesAsync()
        {
            var employees = await _employeeRepository.GetAllEmployeesAsync();

            var result = new List<EmployeeResponseDto>();

            foreach (var employee in employees)
            {
                var user = employee.UserId.HasValue
                    ? await _userService.GetUserByIdAsync(employee.UserId.Value)
                    : null;

                result.Add(MapToResponseDto(employee, user));
            }

            return result;
        }

        // GET EMPLOYEE BY ID
        public async Task<EmployeeResponseDto?> GetEmployeeByIdAsync(int id)
        {
            var employee = await _employeeRepository.GetEmployeeByIdAsync(id);

            if (employee == null)
                return null;

            var user = employee.UserId.HasValue
                ? await _userService.GetUserByIdAsync(employee.UserId.Value)
                : null;

            return MapToResponseDto(employee, user);
        }

        // GET EMPLOYEE BY USER ID
        public async Task<EmployeeResponseDto?> GetEmployeeByUserIdAsync(int userId)
        {
            var employee = await _employeeRepository.GetEmployeeByUserIdAsync(userId);

            if (employee == null)
                return null;

            var user = await _userService.GetUserByIdAsync(userId);

            return MapToResponseDto(employee, user);
        }

        // CREATE EMPLOYEE
        public async Task<EmployeeResponseDto> CreateEmployeeAsync(
            CreateEmployeeDto employeeDto)
        {
            var employee = new Employee
            {
                Name = employeeDto.Name,
                Email = employeeDto.Email,
                Department = employeeDto.Department,
                Salary = employeeDto.Salary
            };

            var createdEmployee =
                await _employeeRepository.AddEmployeeAsync(employee);

            return MapToResponseDto(createdEmployee, null);
        }

        // UPDATE EMPLOYEE
        public async Task<EmployeeResponseDto?> UpdateEmployeeAsync(
            int id,
            UpdateEmployeeDto employeeDto)
        {
            var employee =
                await _employeeRepository.GetEmployeeByIdForUpdateAsync(id);

            if (employee == null)
                return null;

            employee.Name = employeeDto.Name;
            employee.Email = employeeDto.Email;
            employee.Department = employeeDto.Department;
            employee.Salary = employeeDto.Salary;

            await _employeeRepository.UpdateEmployeeAsync(employee);

            var user = employee.UserId.HasValue
                ? await _userService.GetUserByIdAsync(employee.UserId.Value)
                : null;

            return MapToResponseDto(employee, user);
        }

        // LINK USER TO EMPLOYEE
        public async Task<EmployeeResponseDto?> LinkUserToEmployeeAsync(
            int employeeId,
            int userId)
        {
            var employee =
                await _employeeRepository.GetEmployeeByIdAsync(employeeId);

            if (employee == null)
                return null;

            var userExists = await _userService.UserExistsAsync(userId);

            if (!userExists)
                return null;

            var existingEmployee =
                await _employeeRepository.GetEmployeeByUserIdAsync(userId);

            if (existingEmployee != null &&
                existingEmployee.Id != employeeId)
            {
                return null;
            }

            var linkedEmployee =
                await _employeeRepository.LinkUserToEmployeeAsync(
                    employeeId,
                    userId
                );

            if (linkedEmployee == null)
                return null;

            var user = await _userService.GetUserByIdAsync(userId);

            return MapToResponseDto(linkedEmployee, user);
        }

        // UNLINK USER FROM EMPLOYEE
        public async Task<EmployeeResponseDto?> UnlinkUserFromEmployeeAsync(
            int employeeId)
        {
            var employee =
                await _employeeRepository.GetEmployeeByIdAsync(employeeId);

            if (employee == null)
                return null;

            var unlinkedEmployee =
                await _employeeRepository.UnlinkUserFromEmployeeAsync(
                    employeeId
                );

            if (unlinkedEmployee == null)
                return null;

            return MapToResponseDto(unlinkedEmployee, null);
        }

        // DELETE EMPLOYEE
        public async Task<bool> DeleteEmployeeAsync(int id)
        {
            var employee =
                await _employeeRepository.GetEmployeeByIdForUpdateAsync(id);

            if (employee == null)
                return false;

            await _employeeRepository.DeleteEmployeeAsync(employee);

            return true;
        }

        // CHECK EMPLOYEE EXISTS
        public Task<bool> EmployeeExistsAsync(int id)
        {
            return _employeeRepository.EmployeeExistsAsync(id);
        }

        // MAP EMPLOYEE AND USER TO RESPONSE DTO
        private static EmployeeResponseDto MapToResponseDto(
            Employee employee,
            UserResponseDto? user)
        {
            return new EmployeeResponseDto
            {
                Id = employee.Id,
                Name = employee.Name,
                Email = employee.Email,
                Department = employee.Department,
                Salary = employee.Salary,
                UserId = employee.UserId,
                Username = user?.Username,
                UserEmail = user?.Email
            };
        }
    }
}
