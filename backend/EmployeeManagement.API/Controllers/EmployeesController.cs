
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Authorization;

using EmployeeManagement.API.DTOs;
using EmployeeManagement.API.Services.Interfaces;

namespace EmployeeManagement.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    [Authorize]
    public class EmployeesController : ControllerBase
    {
        private readonly IEmployeeService _employeeService;

        public EmployeesController(IEmployeeService employeeService)
        {
            _employeeService = employeeService;
        }

        // GET: api/employees
        [HttpGet]
        public async Task<IActionResult> GetEmployees()
        {
            var employees =
                await _employeeService.GetAllEmployeesAsync();

            return Ok(employees);
        }

        // GET: api/employees/1
        [HttpGet("{id:int}")]
        public async Task<IActionResult> GetEmployeeById(int id)
        {
            var employee =
                await _employeeService.GetEmployeeByIdAsync(id);

            if (employee == null)
                return NotFound("Employee not found");

            return Ok(employee);
        }

        // GET: api/employees/by-user/2
        [HttpGet("by-user/{userId:int}")]
        public async Task<IActionResult> GetEmployeeByUserId(int userId)
        {
            var employee =
                await _employeeService.GetEmployeeByUserIdAsync(userId);

            if (employee == null)
                return NotFound("Employee not found for this user");

            return Ok(employee);
        }

        // POST: api/employees
        [HttpPost]
        public async Task<IActionResult> AddEmployee(
            CreateEmployeeDto employeeDto)
        {
            var employee =
                await _employeeService.CreateEmployeeAsync(employeeDto);

            return CreatedAtAction(
                nameof(GetEmployeeById),
                new { id = employee.Id },
                employee
            );
        }

        // PUT: api/employees/1
        [HttpPut("{id:int}")]
        public async Task<IActionResult> UpdateEmployee(
            int id,
            UpdateEmployeeDto employeeDto)
        {
            var employee =
                await _employeeService.UpdateEmployeeAsync(id, employeeDto);

            if (employee == null)
                return NotFound("Employee not found");

            return Ok(employee);
        }

        // PUT: api/employees/22/link-user/2
        [HttpPut("{employeeId:int}/link-user/{userId:int}")]
        public async Task<IActionResult> LinkUserToEmployee(
            int employeeId,
            int userId)
        {
            var employee =
                await _employeeService.LinkUserToEmployeeAsync(
                    employeeId,
                    userId
                );

            if (employee == null)
            {
                return BadRequest(
                    "Employee or User does not exist, or User is already linked to another Employee."
                );
            }

            return Ok(new
            {
                message = "User successfully linked to Employee.",
                employee
            });
        }

        // DELETE: api/employees/22/unlink-user
        [HttpDelete("{employeeId:int}/unlink-user")]
        public async Task<IActionResult> UnlinkUserFromEmployee(
            int employeeId)
        {
            var employee =
                await _employeeService.UnlinkUserFromEmployeeAsync(
                    employeeId
                );

            if (employee == null)
                return NotFound("Employee not found");

            return Ok(new
            {
                message = "User successfully unlinked from Employee.",
                employee
            });
        }

        // DELETE: api/employees/1
        [HttpDelete("{id:int}")]
        public async Task<IActionResult> DeleteEmployee(int id)
        {
            var deleted =
                await _employeeService.DeleteEmployeeAsync(id);

            if (!deleted)
                return NotFound("Employee not found");

            return Ok("Employee deleted successfully");
        }
    }
}
