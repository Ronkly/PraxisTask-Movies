namespace PraxisTask_Movies.Models
{
    public class Hall : IEntity
    {
        public int Id { get; set; }
        public string Name { get; set; } = string.Empty;
        public int Capacity { get; set; }
        public string Type { get; set; } = string.Empty; // "Standard" | "3D" | "IMAX"

        public virtual ICollection<Screening> Screenings { get; set; } = new List<Screening>();
    }
}