using GameRecommenderAPI.Models;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using System.Text.Json;

namespace GameRecommenderAPI.Controllers;

[ApiController]
[Route("api/[controller]")]
public class RecommendController : ControllerBase
{
    private HttpClient _httpClient;
    private string _apiKey;


    public RecommendController(IConfiguration configuration, HttpClient httpClient)
    {
        _apiKey = configuration["RawgApiKey"];
        _httpClient = httpClient;
    }

    [HttpGet("ping")]
    public IActionResult Ping()
    {
        return Ok("It works!");
    }

    [HttpPost]
    public async Task<IActionResult> Post([FromBody] SurveyRequest request)
    {
        

        var genres = string.Join(",", request.Genres);
        var tags = string.Join(",", request.Tags);

        string url = $"https://api.rawg.io/api/games?key={_apiKey}&genres={genres}&tags={tags}&platforms={request.Platform}&page_size=40";

        Console.WriteLine(url);
        Console.WriteLine($"Genres: {request.Genres}");
        Console.WriteLine($"Platform: {request.Platform}");
        Console.WriteLine($"Tags: {request.Tags}");
        HttpResponseMessage response = await _httpClient.GetAsync(url);

        string content = await response.Content.ReadAsStringAsync();

        var options = new JsonSerializerOptions
        {
            PropertyNameCaseInsensitive = true
        };

        var data = JsonSerializer.Deserialize<GameResponse>(content, options);
        return Ok(data.Results);
    }
}
