using System;
using System.Text.Json.Serialization;

namespace PraxisTask_Movies.DTOs
{
    public class MovieCreateUpdateDto
    {
        public string Title { get; set; } = string.Empty;
        
        public string? Description { get; set; }
        public DateTime? ReleaseDate { get; set; }
        
        public float? Rating { get; set; }

        public int DurationMinutes { get; set; }

        [JsonPropertyName("directors")]
        public int[] SelectedDirectors { get; set; } = [];

        [JsonPropertyName("genres")]
        public int[] SelectedGenres { get; set; } = [];
    }
}