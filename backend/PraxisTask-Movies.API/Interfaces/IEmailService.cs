using PraxisTask_Movies.Models;

namespace PraxisTask_Movies.Interfaces
{
    public interface IEmailService
    {
        Task SendEmailAsync(EmailDto request);
    }
}
