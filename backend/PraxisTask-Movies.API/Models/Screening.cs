namespace PraxisTask_Movies.Models
{
    public class Screening : IEntity
    {
        public int Id { get; set; }

        public int MovieId { get; set; }
        public virtual Movie Movie { get; set; } = null!;
        
        public int HallId { get; set; }
        public virtual Hall Hall { get; set; } = null!;
        
        public DateTime StartTime { get; set; }
        public DateTime EndTime { get; set; }
        public int AvailableSeats { get; set; }

        public virtual ICollection<Reservation> Reservations { get; set; } = new List<Reservation>();
        public Screening() { }
    }
}
