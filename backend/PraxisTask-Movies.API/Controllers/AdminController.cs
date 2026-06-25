using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using PraxisTask_Movies.Models.ViewModels;
using System.Linq;
using System.Threading.Tasks;

namespace PraxisTask_Movies.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    [Authorize(Roles = "Admin")]
    public class AdminController : Controller
    {
        private readonly UserManager<IdentityUser> _userManager;

        public AdminController(UserManager<IdentityUser> userManager)
        {
            _userManager = userManager;
        }

        public async Task<IActionResult> Index()
        {
            var users = await _userManager.Users.ToListAsync();
            var userRolesViewModel = new System.Collections.Generic.List<UserRolesViewModel>();
            foreach (IdentityUser user in users)
            {
                var thisViewModel = new UserRolesViewModel();
                thisViewModel.UserId = user.Id;
                thisViewModel.Email = user.Email;
                thisViewModel.Roles = await GetUserRoles(user);
                userRolesViewModel.Add(thisViewModel);
            }
            return View(userRolesViewModel);
        }

        private async Task<System.Collections.Generic.List<string>> GetUserRoles(IdentityUser user)
        {
            return new System.Collections.Generic.List<string>(await _userManager.GetRolesAsync(user));
        }

        [HttpPost]
        public async Task<IActionResult> MakeAdmin(string userId)
        {
            var user = await _userManager.FindByIdAsync(userId);
            if (user != null)
            {
                if (!await _userManager.IsInRoleAsync(user, "Admin"))
                {
                    await _userManager.AddToRoleAsync(user, "Admin");
                }
            }
            return RedirectToAction("Index");
        }
        
        [HttpPost]
        public async Task<IActionResult> RemoveAdmin(string userId)
        {
            var user = await _userManager.FindByIdAsync(userId);
            if (user != null)
            {
                // Prevent removing admin from the seeder account if needed, but we'll keep it simple
                if (await _userManager.IsInRoleAsync(user, "Admin"))
                {
                    await _userManager.RemoveFromRoleAsync(user, "Admin");
                }
            }
            return RedirectToAction("Index");
        }

        [HttpPost]
        public async Task<IActionResult> DeleteUser(string userId)
        {
            var user = await _userManager.FindByIdAsync(userId);
            if (user != null)
            {
                // Prevent deleting oneself
                if (user.Id != _userManager.GetUserId(User))
                {
                    await _userManager.DeleteAsync(user);
                }
                else
                {
                    TempData["ErrorMessage"] = "You cannot delete your own account from the Admin Panel.";
                }
            }
            return RedirectToAction("Index");
        }

        // For react

        [HttpGet]
        public async Task<IActionResult> ApiGetAllUsers()
        {
            var users = await _userManager.Users.ToListAsync();
            var result = new System.Collections.Generic.List<object>();
            foreach (var user in users)
            {
                var roles = await _userManager.GetRolesAsync(user);
                result.Add(new { userId = user.Id, email = user.Email, roles });
            }
            return Ok(result);
        }

        [HttpPost]
        public async Task<IActionResult> ApiMakeAdmin([FromBody] UserIdRequest request)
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

        [HttpPost]
        public async Task<IActionResult> ApiRemoveAdmin([FromBody] UserIdRequest request)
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

        [HttpPost]
        public async Task<IActionResult> ApiDeleteUser([FromBody] UserIdRequest request)
        {
            var user = await _userManager.FindByIdAsync(request.UserId);
            if (user == null)
            {
                return NotFound(new { error = "User not found." });
            }

            // Prevent deleting oneself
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
        public System.Collections.Generic.IEnumerable<string> Roles { get; set; }
    }

    public class UserIdRequest
    {
        public string UserId { get; set; }
    }
}
