using System.ComponentModel.DataAnnotations;

namespace PraxisTask_Movies.Models
{
    public class Movie : IEntity
    {
        public int Id { get; set; }
        public string Title { get; set; }
        public string? Description { get; set; }
        public DateTime? ReleaseDate { get; set; }
        public float? Rating { get; set; }
        [Required(ErrorMessage = "Duration is required.")]
        [Range(1, int.MaxValue, ErrorMessage = "Duration must be a positive number.")]
        public int DurationMinutes { get; set; }
        [ScaffoldColumn(false)]
        public virtual ICollection<Director> Directors { get; set; } = new List<Director>();
        [ScaffoldColumn(false)]
        public virtual ICollection<Genre> Genres { get; set; } = new List<Genre>();

        public Movie() { }
    }
}
