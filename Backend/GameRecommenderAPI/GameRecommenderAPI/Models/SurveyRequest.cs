namespace GameRecommenderAPI.Models;

public class SurveyRequest
{
    public List<string> Genres { get; set; }
    public string Platform { get; set; }
    public List<string> Tags { get; set; }

}