namespace PraxisTask_Movies.DTOs
{
    public class ScreeningDto
    {
        public int Id { get; set; }
        public string MovieTitle { get; set; } = string.Empty;
        public DateTime StartTime { get; set; }
        public DateTime EndTime { get; set; }
        public int HallId { get; set; }
        public string HallName { get; set; } = string.Empty;
        public int AvailableSeats { get; set; }
    }
}