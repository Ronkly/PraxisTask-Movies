using System.ComponentModel.DataAnnotations;
namespace PraxisTask_Movies.DTOs
{
    public class ReservationCreateDto
    {
        [Required]
        public int ScreeningId { get; set; }
    }
}