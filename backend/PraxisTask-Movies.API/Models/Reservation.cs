using Microsoft.AspNetCore.Identity;

namespace PraxisTask_Movies.Models
{
    public class Reservation : IEntity
    {
        public int Id { get; set; }

        public int ScreeningId { get; set; }
        public virtual Screening Screening { get; set; } = null!;

        public string UserId { get; set; } = string.Empty;
        public virtual IdentityUser User { get; set; } = null!;

        public DateTime ReservedAt { get; set; } = DateTime.UtcNow;
    }
}