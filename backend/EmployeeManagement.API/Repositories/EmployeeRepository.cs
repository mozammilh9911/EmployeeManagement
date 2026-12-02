
using EmployeeManagement.API.Data;
using EmployeeManagement.API.Models;
using EmployeeManagement.API.Repositories.Interfaces;
using Microsoft.EntityFrameworkCore;

namespace EmployeeManagement.API.Repositories
{
    public class EmployeeRepository : IEmployeeRepository
    {
        private readonly ApplicationDbContext _context;

        public EmployeeRepository(ApplicationDbContext context)
        {
            _context = context;
        }

        // GET ALL EMPLOYEES
        public async Task<IEnumerable<Employee>> GetAllEmployeesAsync()
        {
            return await _context.Employees
                .AsNoTracking()
                .Include(e => e.User)
                .ToListAsync();
        }

        // GET EMPLOYEE BY ID
        public async Task<Employee?> GetEmployeeByIdAsync(int id)
        {
            return await _context.Employees
                .AsNoTracking()
                .Include(e => e.User)
                .FirstOrDefaultAsync(e => e.Id == id);
        }

        // GET EMPLOYEE BY USER ID
        public async Task<Employee?> GetEmployeeByUserIdAsync(int userId)
        {
            return await _context.Employees
                .AsNoTracking()
                .Include(e => e.User)
                .FirstOrDefaultAsync(e => e.UserId == userId);
        }

        // CHECK EMPLOYEE EXISTS
        public async Task<bool> EmployeeExistsAsync(int id)
        {
            return await _context.Employees
                .AnyAsync(e => e.Id == id);
        }

        // CREATE EMPLOYEE
        public async Task<Employee> AddEmployeeAsync(Employee employee)
        {
            _context.Employees.Add(employee);

            await _context.SaveChangesAsync();

            return employee;
        }

        // GET EMPLOYEE FOR UPDATE
        public async Task<Employee?> GetEmployeeByIdForUpdateAsync(int id)
        {
            return await _context.Employees
                .FirstOrDefaultAsync(e => e.Id == id);
        }

        // UPDATE EMPLOYEE
        public async Task UpdateEmployeeAsync(Employee employee)
        {
            await _context.SaveChangesAsync();
        }

        // LINK USER TO EMPLOYEE
        public async Task<Employee?> LinkUserToEmployeeAsync(
            int employeeId,
            int userId)
        {
            var employee = await _context.Employees
                .FirstOrDefaultAsync(e => e.Id == employeeId);

            if (employee == null)
                return null;

            employee.UserId = userId;

            await _context.SaveChangesAsync();

            return await _context.Employees
                .AsNoTracking()
                .Include(e => e.User)
                .FirstOrDefaultAsync(e => e.Id == employeeId);
        }

        // UNLINK USER FROM EMPLOYEE
        public async Task<Employee?> UnlinkUserFromEmployeeAsync(
            int employeeId)
        {
            var employee = await _context.Employees
                .FirstOrDefaultAsync(e => e.Id == employeeId);

            if (employee == null)
                return null;

            employee.UserId = null;

            await _context.SaveChangesAsync();

            return await _context.Employees
                .AsNoTracking()
                .Include(e => e.User)
                .FirstOrDefaultAsync(e => e.Id == employeeId);
        }

        // DELETE EMPLOYEE
        public async Task DeleteEmployeeAsync(Employee employee)
        {
            _context.Employees.Remove(employee);

            await _context.SaveChangesAsync();
        }
    }
}
