
using Microsoft.AspNetCore.Mvc;
using UserService.DTOs;
using UserService.Services.Interfaces;
using UserEntity = UserService.Models.UserService;

namespace UserService.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class UserServiceController : ControllerBase
    {
        private readonly IUserService _userService;

        public UserServiceController(IUserService userService)
        {
            _userService = userService;
        }

        // GET: api/userservice
        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            var users = await _userService.GetAllAsync();

            var response = users.Select(user => new UserResponseDto
            {
                UserServiceId = user.UserServiceId,
                UserEmail = user.UserEmail,
                UserMobile = user.UserMobile,
                UserAddress = user.UserAddress,
                UserMaritalStatus = user.UserMaritalStatus,
                UserAge = user.UserAge
            });

            return Ok(response);
        }

        // GET: api/userservice/1
        [HttpGet("{id}")]
        public async Task<IActionResult> GetById(int id)
        {
            var user = await _userService.GetByIdAsync(id);

            if (user == null)
            {
                return NotFound(new { message = "User not found" });
            }

            return Ok(new UserResponseDto
            {
                UserServiceId = user.UserServiceId,
                UserEmail = user.UserEmail,
                UserMobile = user.UserMobile,
                UserAddress = user.UserAddress,
                UserMaritalStatus = user.UserMaritalStatus,
                UserAge = user.UserAge
            });
        }

        // POST: api/userservice
        [HttpPost]
        public async Task<IActionResult> Create(UserRequestDto request)
        {
            var user = new UserEntity
            {
                UserEmail = request.UserEmail,
                UserMobile = request.UserMobile,
                UserAddress = request.UserAddress,
                UserMaritalStatus = request.UserMaritalStatus,
                UserAge = request.UserAge
            };

            var createdUser = await _userService.CreateAsync(user);

            var response = new UserResponseDto
            {
                UserServiceId = createdUser.UserServiceId,
                UserEmail = createdUser.UserEmail,
                UserMobile = createdUser.UserMobile,
                UserAddress = createdUser.UserAddress,
                UserMaritalStatus = createdUser.UserMaritalStatus,
                UserAge = createdUser.UserAge
            };

            return CreatedAtAction(
                nameof(GetById),
                new { id = createdUser.UserServiceId },
                response
            );
        }

        // PUT: api/userservice/1
        [HttpPut("{id}")]
        public async Task<IActionResult> Update(
            int id,
            UserRequestDto request)
        {
            var user = new UserEntity
            {
                UserEmail = request.UserEmail,
                UserMobile = request.UserMobile,
                UserAddress = request.UserAddress,
                UserMaritalStatus = request.UserMaritalStatus,
                UserAge = request.UserAge
            };

            var updatedUser = await _userService.UpdateAsync(id, user);

            if (updatedUser == null)
            {
                return NotFound(new { message = "User not found" });
            }

            return Ok(new UserResponseDto
            {
                UserServiceId = updatedUser.UserServiceId,
                UserEmail = updatedUser.UserEmail,
                UserMobile = updatedUser.UserMobile,
                UserAddress = updatedUser.UserAddress,
                UserMaritalStatus = updatedUser.UserMaritalStatus,
                UserAge = updatedUser.UserAge
            });
        }

        // PATCH: api/userservice/1
        [HttpPatch("{id}")]
        public async Task<IActionResult> Patch(
            int id,
            UserRequestDto request)
        {
            var user = new UserEntity
            {
                UserEmail = request.UserEmail,
                UserMobile = request.UserMobile,
                UserAddress = request.UserAddress,
                UserMaritalStatus = request.UserMaritalStatus,
                UserAge = request.UserAge
            };

            var updatedUser = await _userService.PatchAsync(id, user);

            if (updatedUser == null)
            {
                return NotFound(new { message = "User not found" });
            }

            return Ok(new UserResponseDto
            {
                UserServiceId = updatedUser.UserServiceId,
                UserEmail = updatedUser.UserEmail,
                UserMobile = updatedUser.UserMobile,
                UserAddress = updatedUser.UserAddress,
                UserMaritalStatus = updatedUser.UserMaritalStatus,
                UserAge = updatedUser.UserAge
            });
        }

        // DELETE: api/userservice/1
        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(int id)
        {
            var deleted = await _userService.DeleteAsync(id);

            if (!deleted)
            {
                return NotFound(new { message = "User not found" });
            }

            return Ok(new { message = "User deleted successfully" });
        }
    }
}
