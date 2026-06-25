namespace PraxisTask_Movies.DTOs
{
    public class MovieCreateUpdateDto
    {
        public string Title { get; set; } = string.Empty;
        public string Description { get; set; } = string.Empty;
        public DateTime ReleaseDate { get; set; }
        public double Rating { get; set; }
        public int[] SelectedDirectors { get; set; } = [];
        public int[] SelectedGenres { get; set; } = [];
    }
}