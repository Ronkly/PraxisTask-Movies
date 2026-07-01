using System.ComponentModel.DataAnnotations;

namespace PraxisTask_Movies.Models
{
    public class Genre : IEntity
    {
        public int Id { get; set; }
        [Required(ErrorMessage = "Name is necessary")]
        public string Name { get; set; }
        public string? Description { get; set; }
        [ScaffoldColumn(false)]
        public virtual ICollection<Movie> Movies { get; set; } = new List<Movie>();
        public Genre()
        {
        }
    }
}
