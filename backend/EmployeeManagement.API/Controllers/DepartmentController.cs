
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

using EmployeeManagement.API.Data;
using EmployeeManagement.API.Models;

namespace EmployeeManagement.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    [Authorize]
    public class DepartmentController : ControllerBase
    {
        private readonly ApplicationDbContext _context;

        public DepartmentController(ApplicationDbContext context)
        {
            _context = context;
        }

        // GET: api/department
        [HttpGet]
        public async Task<IActionResult> GetDepartments()
        {
            var departments = await _context.Departments
                .AsNoTracking()
                .OrderBy(d => d.Name)
                .Select(d => new
                {
                    d.Id,
                    d.Name,
                    d.Description,
                    EmployeeCount = _context.Employees.Count(
                        e => e.Department == d.Name
                    )
                })
                .ToListAsync();

            return Ok(departments);
        }

        // GET: api/department/1
        [HttpGet("{id}")]
        public async Task<IActionResult> GetDepartment(int id)
        {
            var department = await _context.Departments
                .AsNoTracking()
                .Where(d => d.Id == id)
                .Select(d => new
                {
                    d.Id,
                    d.Name,
                    d.Description,
                    EmployeeCount = _context.Employees.Count(
                        e => e.Department == d.Name
                    )
                })
                .FirstOrDefaultAsync();

            if (department == null)
            {
                return NotFound(new
                {
                    message = "Department not found."
                });
            }

            return Ok(department);
        }

        // POST: api/department
        [HttpPost]
        public async Task<IActionResult> CreateDepartment(
            Department department)
        {
            var exists = await _context.Departments
                .AnyAsync(d => d.Name == department.Name);

            if (exists)
            {
                return Conflict(new
                {
                    message = "Department already exists."
                });
            }

            _context.Departments.Add(department);

            await _context.SaveChangesAsync();

            return CreatedAtAction(
                nameof(GetDepartment),
                new { id = department.Id },
                department
            );
        }

        // PUT: api/department/1
        [HttpPut("{id}")]
        public async Task<IActionResult> UpdateDepartment(
            int id,
            Department updatedDepartment)
        {
            var department = await _context.Departments
                .FindAsync(id);

            if (department == null)
            {
                return NotFound(new
                {
                    message = "Department not found."
                });
            }

            var duplicateName = await _context.Departments
                .AnyAsync(d =>
                    d.Name == updatedDepartment.Name &&
                    d.Id != id
                );

            if (duplicateName)
            {
                return Conflict(new
                {
                    message = "Another department already uses this name."
                });
            }

            var oldName = department.Name;

            department.Name = updatedDepartment.Name;
            department.Description = updatedDepartment.Description;

            // Keep existing employee department names in sync.
            var employees = await _context.Employees
                .Where(e => e.Department == oldName)
                .ToListAsync();

            foreach (var employee in employees)
            {
                employee.Department = department.Name;
            }

            await _context.SaveChangesAsync();

            return Ok(new
            {
                message = "Department updated successfully."
            });
        }

        // DELETE: api/department/1
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteDepartment(int id)
        {
            var department = await _context.Departments
                .FindAsync(id);

            if (department == null)
            {
                return NotFound(new
                {
                    message = "Department not found."
                });
            }

            var hasEmployees = await _context.Employees
                .AnyAsync(e => e.Department == department.Name);

            if (hasEmployees)
            {
                return BadRequest(new
                {
                    message = "Cannot delete a department that has employees."
                });
            }

            _context.Departments.Remove(department);

            await _context.SaveChangesAsync();

            return Ok(new
            {
                message = "Department deleted successfully."
            });
        }
    }
}
