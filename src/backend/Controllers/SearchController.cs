using Microsoft.AspNetCore.Mvc;// Importa o namespace necessário para controllers

[ApiController]
[Route("api/[controller]")]
public class SearchController : ControllerBase
{
    private readonly SearchService _searchService;

    public SearchController(SearchService searchService)
    {
        _searchService = searchService;
    }

    [HttpGet]
    public async Task<IActionResult> Busca([FromQuery] string q)
    {
        if (string.IsNullOrWhiteSpace(q))
            return BadRequest("Query string 'q' é obrigatória.");

        var results = await _searchService.SearchAsync(q);
        return Ok(results);
    }
}
