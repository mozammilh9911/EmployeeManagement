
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
    public class AttendanceController : ControllerBase
    {
        private readonly ApplicationDbContext _context;

        public AttendanceController(ApplicationDbContext context)
        {
            _context = context;
        }

        // GET: api/attendance
        [HttpGet]
        public async Task<IActionResult> GetAttendance()
        {
            var records = await _context.Attendances
                .AsNoTracking()
                .Include(a => a.Employee)
                .OrderByDescending(a => a.AttendanceDate)
                .Select(a => new
                {
                    a.Id,
                    a.EmployeeId,
                    EmployeeName = a.Employee!.Name,
                    a.AttendanceDate,
                    a.CheckIn,
                    a.CheckOut,
                    a.Status,
                    a.Notes
                })
                .ToListAsync();

            return Ok(records);
        }

        // GET: api/attendance/1
        [HttpGet("{id}")]
        public async Task<IActionResult> GetAttendanceById(int id)
        {
            var record = await _context.Attendances
                .AsNoTracking()
                .Include(a => a.Employee)
                .Where(a => a.Id == id)
                .Select(a => new
                {
                    a.Id,
                    a.EmployeeId,
                    EmployeeName = a.Employee!.Name,
                    a.AttendanceDate,
                    a.CheckIn,
                    a.CheckOut,
                    a.Status,
                    a.Notes
                })
                .FirstOrDefaultAsync();

            if (record == null)
            {
                return NotFound(new
                {
                    message = "Attendance record not found."
                });
            }

            return Ok(record);
        }

        // GET: api/attendance/employee/1
        [HttpGet("employee/{employeeId}")]
        public async Task<IActionResult> GetEmployeeAttendance(int employeeId)
        {
            var employeeExists = await _context.Employees
                .AnyAsync(e => e.Id == employeeId);

            if (!employeeExists)
            {
                return NotFound(new
                {
                    message = "Employee not found."
                });
            }

            var records = await _context.Attendances
                .AsNoTracking()
                .Where(a => a.EmployeeId == employeeId)
                .OrderByDescending(a => a.AttendanceDate)
                .Select(a => new
                {
                    a.Id,
                    a.EmployeeId,
                    a.AttendanceDate,
                    a.CheckIn,
                    a.CheckOut,
                    a.Status,
                    a.Notes
                })
                .ToListAsync();

            return Ok(records);
        }

        // POST: api/attendance
        [HttpPost]
        public async Task<IActionResult> CreateAttendance(
            Attendance attendance)
        {
            var employeeExists = await _context.Employees
                .AnyAsync(e => e.Id == attendance.EmployeeId);

            if (!employeeExists)
            {
                return BadRequest(new
                {
                    message = "Invalid employee ID."
                });
            }

            var validStatuses = new[]
            {
                "Present",
                "Absent",
                "Late",
                "Half-day"
            };

            if (!validStatuses.Contains(attendance.Status))
            {
                return BadRequest(new
                {
                    message = "Invalid attendance status."
                });
            }

            if (attendance.CheckIn.HasValue &&
                attendance.CheckOut.HasValue &&
                attendance.CheckOut <= attendance.CheckIn)
            {
                return BadRequest(new
                {
                    message = "Check-out must be later than check-in."
                });
            }

            var exists = await _context.Attendances
                .AnyAsync(a =>
                    a.EmployeeId == attendance.EmployeeId &&
                    a.AttendanceDate == attendance.AttendanceDate
                );

            if (exists)
            {
                return Conflict(new
                {
                    message = "Attendance already exists for this employee and date."
                });
            }

            attendance.Id = 0;
            attendance.CreatedAt = DateTime.UtcNow;

            _context.Attendances.Add(attendance);

            await _context.SaveChangesAsync();

            return Ok(new
            {
                message = "Attendance created successfully.",
                attendance.Id
            });
        }

        // PUT: api/attendance/1
        [HttpPut("{id}")]
        public async Task<IActionResult> UpdateAttendance(
            int id,
            Attendance updatedAttendance)
        {
            var attendance = await _context.Attendances
                .FindAsync(id);

            if (attendance == null)
            {
                return NotFound(new
                {
                    message = "Attendance record not found."
                });
            }

            var validStatuses = new[]
            {
                "Present",
                "Absent",
                "Late",
                "Half-day"
            };

            if (!validStatuses.Contains(updatedAttendance.Status))
            {
                return BadRequest(new
                {
                    message = "Invalid attendance status."
                });
            }

            var duplicate = await _context.Attendances
                .AnyAsync(a =>
                    a.Id != id &&
                    a.EmployeeId == updatedAttendance.EmployeeId &&
                    a.AttendanceDate == updatedAttendance.AttendanceDate
                );

            if (duplicate)
            {
                return Conflict(new
                {
                    message = "Attendance already exists for this employee and date."
                });
            }

            var employeeExists = await _context.Employees
                .AnyAsync(e => e.Id == updatedAttendance.EmployeeId);

            if (!employeeExists)
            {
                return BadRequest(new
                {
                    message = "Invalid employee ID."
                });
            }

            if (updatedAttendance.CheckIn.HasValue &&
                updatedAttendance.CheckOut.HasValue &&
                updatedAttendance.CheckOut <= updatedAttendance.CheckIn)
            {
                return BadRequest(new
                {
                    message = "Check-out must be later than check-in."
                });
            }

            attendance.EmployeeId = updatedAttendance.EmployeeId;
            attendance.AttendanceDate = updatedAttendance.AttendanceDate;
            attendance.CheckIn = updatedAttendance.CheckIn;
            attendance.CheckOut = updatedAttendance.CheckOut;
            attendance.Status = updatedAttendance.Status;
            attendance.Notes = updatedAttendance.Notes;

            await _context.SaveChangesAsync();

            return Ok(new
            {
                message = "Attendance updated successfully."
            });
        }

        // DELETE: api/attendance/1
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteAttendance(int id)
        {
            var attendance = await _context.Attendances
                .FindAsync(id);

            if (attendance == null)
            {
                return NotFound(new
                {
                    message = "Attendance record not found."
                });
            }

            _context.Attendances.Remove(attendance);

            await _context.SaveChangesAsync();

            return Ok(new
            {
                message = "Attendance deleted successfully."
            });
        }
    }
}
