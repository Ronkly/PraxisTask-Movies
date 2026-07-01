using System.ComponentModel.DataAnnotations;

namespace PraxisTask_Movies.DTOs
{
    public class ScreeningCreateUpdateDto
    {
        [Required]
        public int MovieId { get; set; }

        [Required]
        public int HallId { get; set; }

        [Required]
        public DateTime StartTime { get; set; }

        [Required]
        public DateTime EndTime { get; set; }
    }
}