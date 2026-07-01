using System.ComponentModel.DataAnnotations;
using static System.Net.WebRequestMethods;

namespace PraxisTask_Movies.Models
{
    public class Director : IEntity
    {
        public int Id { get; set; }
        [Required(ErrorMessage = "Name is necessary")]
        public string FirstName { get; set; }
        public string? MiddleName { get; set; }
        [Required(ErrorMessage = "Surname is necessary")]
        public string SecondName { get; set; }
        public string? Biography { get; set; }
        public DateTime? Birthday { get; set; }
        [ScaffoldColumn(false)]
        public virtual ICollection<Movie> Movies { get; set; } = new List<Movie>();
        public Director()
        {

        }
    }
}
