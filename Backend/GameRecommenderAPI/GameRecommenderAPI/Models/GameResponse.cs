namespace GameRecommenderAPI.Models
{
    public class GameResponse
    {
        public int Count {  get; set; }
        public List<Game> Results { get; set; }
    }

    public class Game
    {
        public int Id { get; set; }
        public string Name { get; set; }
        public string Released { get; set; }
        public string Background_Image { get; set; }
        public double Rating { get; set; }
        public int? Metacritic { get; set; }
        public string Updated { get; set; }

    }
}
