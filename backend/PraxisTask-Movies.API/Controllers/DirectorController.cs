using Microsoft.AspNetCore.Mvc;
using PraxisTask_Movies.Interfaces;
using PraxisTask_Movies.Models;

namespace PraxisTask_Movies.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class DirectorController(IDirectorService _directorService) : GenericController<Director>(_directorService)
    {
    }
}