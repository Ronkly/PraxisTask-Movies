using Microsoft.AspNetCore.Mvc;
using PraxisTask_Movies.Models;
using System.Diagnostics;

namespace PraxisTask_Movies.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class HomeController : ControllerBase
    {
        private readonly ILogger<HomeController> _logger;

        public HomeController(ILogger<HomeController> logger)
        {
            _logger = logger;
        }

        [HttpGet]
        public IActionResult Index()
        {
            return Ok("Welcome to the API!");
        }

        [HttpGet("Privacy")]
        public IActionResult Privacy()
        {
            return Ok("Privacy policy goes here.");
        }

        [HttpGet("Error")]
        [ResponseCache(Duration = 0, Location = ResponseCacheLocation.None, NoStore = true)]
        public IActionResult Error()
        {
            return Ok("An error occurred.");
        }
    }
}
