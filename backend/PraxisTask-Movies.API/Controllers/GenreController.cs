using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using PraxisTask_Movies.Models;
using PraxisTask_Movies.Interfaces;
using Microsoft.AspNetCore.Authorization;

namespace PraxisTask_Movies.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class GenreController(IGenericService<Genre> _genreService) : GenericController<Genre>(_genreService)
    {
    }
}