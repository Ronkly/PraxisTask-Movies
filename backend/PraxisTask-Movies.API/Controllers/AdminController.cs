using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using PraxisTask_Movies.Models.ViewModels;
using System.Linq;
using System.Threading.Tasks;
using System.Collections.Generic;

namespace PraxisTask_Movies.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    [Authorize(Roles = "Admin")]
    public class AdminController : ControllerBase
    {
        private readonly UserManager<IdentityUser> _userManager;

        public AdminController(UserManager<IdentityUser> userManager)
        {
            _userManager = userManager;
        }

        [HttpGet]
        public async Task<IActionResult> GetAllUsers()
        {
            var users = await _userManager.Users.ToListAsync();
            var result = new List<object>();
            foreach (var user in users)
            {
                var roles = await _userManager.GetRolesAsync(user);
                result.Add(new { userId = user.Id, email = user.Email, roles });
            }
            return Ok(result);
        }

        [HttpPost("make-admin")]
        public async Task<IActionResult> MakeAdmin([FromBody] UserIdRequest request)
        {
            var user = await _userManager.FindByIdAsync(request.UserId);
            if (user == null)
            {
                return NotFound(new { error = "User not found." });
            }

            if (!await _userManager.IsInRoleAsync(user, "Admin"))
            {
                await _userManager.AddToRoleAsync(user, "Admin");
            }

            var roles = await _userManager.GetRolesAsync(user);
            return Ok(new { userId = user.Id, email = user.Email, roles });
        }

        [HttpPost("remove-admin")]
        public async Task<IActionResult> RemoveAdmin([FromBody] UserIdRequest request)
        {
            var user = await _userManager.FindByIdAsync(request.UserId);
            if (user == null)
            {
                return NotFound(new { error = "User not found." });
            }

            if (await _userManager.IsInRoleAsync(user, "Admin"))
            {
                await _userManager.RemoveFromRoleAsync(user, "Admin");
            }

            var roles = await _userManager.GetRolesAsync(user);
            return Ok(new { userId = user.Id, email = user.Email, roles });
        }

        [HttpPost("make-employee")]
        public async Task<IActionResult> MakeEmployee([FromBody] UserIdRequest request)
        {
            var user = await _userManager.FindByIdAsync(request.UserId);
            if (user == null)
            {
                return NotFound(new { error = "User not found." });
            }

            if (!await _userManager.IsInRoleAsync(user, "Employee"))
            {
                await _userManager.AddToRoleAsync(user, "Employee");
            }

            var roles = await _userManager.GetRolesAsync(user);
            return Ok(new { userId = user.Id, email = user.Email, roles });
        }

        [HttpPost("remove-employee")]
        public async Task<IActionResult> RemoveEmployee([FromBody] UserIdRequest request)
        {
            var user = await _userManager.FindByIdAsync(request.UserId);
            if (user == null)
            {
                return NotFound(new { error = "User not found." });
            }

            if (await _userManager.IsInRoleAsync(user, "Employee"))
            {
                await _userManager.RemoveFromRoleAsync(user, "Employee");
            }

            var roles = await _userManager.GetRolesAsync(user);
            return Ok(new { userId = user.Id, email = user.Email, roles });
        }

        [HttpPost("delete-user")]
        public async Task<IActionResult> DeleteUser([FromBody] UserIdRequest request)
        {
            var user = await _userManager.FindByIdAsync(request.UserId);
            if (user == null)
            {
                return NotFound(new { error = "User not found." });
            }

            if (user.Id == _userManager.GetUserId(User))
            {
                return BadRequest(new { error = "You cannot delete your own account from the Admin Panel." });
            }

            var result = await _userManager.DeleteAsync(user);
            if (!result.Succeeded)
            {
                return BadRequest(new { errors = result.Errors.Select(e => e.Description) });
            }

            return Ok(new { message = "User deleted successfully." });
        }
    }
}

namespace PraxisTask_Movies.Models.ViewModels
{
    public class UserRolesViewModel
    {
        public string UserId { get; set; }
        public string Email { get; set; }
        public IEnumerable<string> Roles { get; set; }
    }

    public class UserIdRequest
    {
        public string UserId { get; set; }
    }
}