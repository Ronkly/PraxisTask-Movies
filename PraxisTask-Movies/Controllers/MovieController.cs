
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.Rendering;
using Microsoft.EntityFrameworkCore;
using PraxisTask_Movies.Models;

public class MovieController : Controller
{
    private readonly AppDbContext _context;

    public MovieController(AppDbContext context)
    {
        _context = context;
    }

    // GET: MOVIES
    public async Task<IActionResult> Index()    
    {
        return View(await _context.Movie.Include(m => m.Directors).Include(m => m.Genres).ToListAsync());
    }

    // GET: MOVIES/Details/5
    public async Task<IActionResult> Details(int? id)
    {
        if (id == null)
        {
            return NotFound();
        }

        var movie = await _context.Movie
    .Include(m => m.Directors)
    .Include(m => m.Genres)
    .FirstOrDefaultAsync(m => m.Id == id);

        if (movie == null)
        {
            return NotFound();
        }

        return View(movie);
    }

    // GET: MOVIES/Create
    public IActionResult Create()
    {
        var directorsList = _context.Director
        .Select(d => new { d.Id, FullName = d.FirstName + " " + d.SecondName })
        .ToList();

        ViewBag.Directors = new MultiSelectList(directorsList, "Id", "FullName");
        ViewBag.Genres = new MultiSelectList(_context.Genre.ToList(), "Id", "Name");
        return View();
    }

    // POST: MOVIES/Create
    // To protect from overposting attacks, enable the specific properties you want to bind to.
    // For more details, see http://go.microsoft.com/fwlink/?LinkId=317598.
    [HttpPost]
    [ValidateAntiForgeryToken]
    public async Task<IActionResult> Create([Bind("Id,Title,Description,ReleaseDate,Rating")] Movie movie, int[] selectedDirectors, int[] selectedGenres)
    {
        if (ModelState.IsValid)
        {
            if (selectedDirectors != null)
            {
                movie.Directors = await _context.Director.Where(d => selectedDirectors.Contains(d.Id)).ToListAsync();
            }
            if (selectedGenres != null)
            {
                movie.Genres = await _context.Genre.Where(g => selectedGenres.Contains(g.Id)).ToListAsync();
            }

            _context.Add(movie);
            await _context.SaveChangesAsync();
            return RedirectToAction(nameof(Index));
        }

        var directorsList = _context.Director
        .Select(d => new { d.Id, FullName = d.FirstName + " " + d.SecondName })
        .ToList();

        ViewBag.Directors = new MultiSelectList(directorsList, "Id", "FullName", selectedDirectors);
        ViewBag.Genres = new MultiSelectList(_context.Genre.ToList(), "Id", "Name", selectedGenres);
        return View(movie);
    }

    // GET: MOVIES/Edit/5
    public async Task<IActionResult> Edit(int? id)
    {
        if (id == null) return NotFound();

        var movie = await _context.Movie
            .Include(m => m.Directors)
            .Include(m => m.Genres)
            .FirstOrDefaultAsync(m => m.Id == id);

        if (movie == null) return NotFound();

        var currentDirectors = movie.Directors.Select(d => d.Id).ToArray();
        var currentGenres = movie.Genres.Select(g => g.Id).ToArray();

        ViewBag.Directors = new MultiSelectList(_context.Director.ToList(), "Id", "SecondName", currentDirectors);
        ViewBag.Genres = new MultiSelectList(_context.Genre.ToList(), "Id", "Name", currentGenres);

        return View(movie);
    }

    // POST: MOVIES/Edit/5
    // To protect from overposting attacks, enable the specific properties you want to bind to.
    // For more details, see http://go.microsoft.com/fwlink/?LinkId=317598.
    [HttpPost]
    [ValidateAntiForgeryToken]
    public async Task<IActionResult> Edit(int? id, [Bind("Id,Title,Description,ReleaseDate,Rating")] Movie movie, int[] selectedDirectors, int[] selectedGenres)
    {
        if (id != movie.Id) return NotFound();

        if (ModelState.IsValid)
        {
            try
            {
                var movieToUpdate = await _context.Movie
                    .Include(m => m.Directors)
                    .Include(m => m.Genres)
                    .FirstOrDefaultAsync(m => m.Id == id);

                if (movieToUpdate == null) return NotFound();

                movieToUpdate.Title = movie.Title;
                movieToUpdate.Description = movie.Description;
                movieToUpdate.ReleaseDate = movie.ReleaseDate;
                movieToUpdate.Rating = movie.Rating;

                movieToUpdate.Directors.Clear();
                if (selectedDirectors != null)
                {
                    movieToUpdate.Directors = await _context.Director.Where(d => selectedDirectors.Contains(d.Id)).ToListAsync();
                }

                movieToUpdate.Genres.Clear();
                if (selectedGenres != null)
                {
                    movieToUpdate.Genres = await _context.Genre.Where(g => selectedGenres.Contains(g.Id)).ToListAsync();
                }

                _context.Update(movieToUpdate);
                await _context.SaveChangesAsync();
            }
            catch (DbUpdateConcurrencyException)
            {
                if (!MovieExists(movie.Id)) return NotFound();
                else throw;
            }
            return RedirectToAction(nameof(Index));
        }

        ViewBag.Directors = new MultiSelectList(_context.Director.ToList(), "Id", "SecondName", selectedDirectors);
        ViewBag.Genres = new MultiSelectList(_context.Genre.ToList(), "Id", "Name", selectedGenres);
        return View(movie);
    }

    // GET: MOVIES/Delete/5
    public async Task<IActionResult> Delete(int? id)
    {
        if (id == null)
        {
            return NotFound();
        }

        var movie = await _context.Movie
            .Include(m => m.Directors)
            .Include(m => m.Genres)
            .FirstOrDefaultAsync(m => m.Id == id);
        if (movie == null)
        {
            return NotFound();
        }

        return View(movie);
    }

    // POST: MOVIES/Delete/5
    [HttpPost, ActionName("Delete")]
    [ValidateAntiForgeryToken]
    public async Task<IActionResult> DeleteConfirmed(int? id)
    {
        var movie = await _context.Movie.FindAsync(id);
        if (movie != null)
        {
            _context.Movie.Remove(movie);
        }

        await _context.SaveChangesAsync();
        return RedirectToAction(nameof(Index));
    }

    private bool MovieExists(int? id)
    {
        return _context.Movie.Any(e => e.Id == id);
    }
}
