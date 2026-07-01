using System.ComponentModel.DataAnnotations;

namespace PraxisTask_Movies.DTOs
{
    public class HallCreateUpdateDto
    {
        [Required]
        public string Name { get; set; } = string.Empty;

        [Range(1, int.MaxValue, ErrorMessage = "Capacity must be greater than zero.")]
        public int Capacity { get; set; }

        [Required]
        public string Type { get; set; } = string.Empty;
    }
}