
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Authorization;
using System.Security.Claims;

using EmployeeManagement.API.Services.Interfaces;

namespace EmployeeManagement.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    [Authorize]
    public class UsersController : ControllerBase
    {
        private readonly IUserService _userService;

        public UsersController(IUserService userService)
        {
            _userService = userService;
        }

        // Get the currently authenticated user's ID
        private int GetCurrentUserId()
        {
            var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);

            return int.TryParse(userId, out var id) ? id : 0;
        }

        // GET: api/users
        // Only administrators should get all users in a future role system.
        [HttpGet]
        public IActionResult GetAllUsers()
        {
            return Forbid();
        }

        // GET: api/users/2
        [HttpGet("{id:int}")]
        public async Task<IActionResult> GetUserById(int id)
        {
            if (id != GetCurrentUserId())
                return Forbid();

            var user = await _userService.GetUserByIdAsync(id);

            if (user == null)
                return NotFound(new { message = "User not found." });

            return Ok(user);
        }

        // GET: api/users/email/example@gmail.com
        [HttpGet("email/{email}")]
        public async Task<IActionResult> GetUserByEmail(string email)
        {
            var user = await _userService.GetUserByEmailAsync(email);

            if (user == null)
                return NotFound(new { message = "User not found." });

            if (user.Id != GetCurrentUserId())
                return Forbid();

            return Ok(user);
        }

        // GET: api/users/username/mozammil
        [HttpGet("username/{username}")]
        public async Task<IActionResult> GetUserByUsername(string username)
        {
            var user = await _userService.GetUserByUsernameAsync(username);

            if (user == null)
                return NotFound(new { message = "User not found." });

            if (user.Id != GetCurrentUserId())
                return Forbid();

            return Ok(user);
        }

        // GET: api/users/exists/2
        [HttpGet("exists/{id:int}")]
        public async Task<IActionResult> CheckUserExists(int id)
        {
            if (id != GetCurrentUserId())
                return Forbid();

            var exists = await _userService.UserExistsAsync(id);

            return Ok(new
            {
                userId = id,
                exists
            });
        }

        // GET: api/users/2/employee
        [HttpGet("{id:int}/employee")]
        public async Task<IActionResult> GetEmployeeByUserId(int id)
        {
            if (id != GetCurrentUserId())
                return Forbid();

            var userExists = await _userService.UserExistsAsync(id);

            if (!userExists)
                return NotFound(new { message = "User not found." });

            var employee = await _userService.GetEmployeeByUserIdAsync(id);

            if (employee == null)
                return NotFound(new
                {
                    message = "No employee is linked to this user."
                });

            return Ok(employee);
        }
    }
}
