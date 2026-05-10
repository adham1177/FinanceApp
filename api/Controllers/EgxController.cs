using api.DTOs.Market;
using api.Helpers;
using api.Interfaces;
using api.Mappers;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.RateLimiting;

namespace api.Controllers
{
    [Route("api/egx")]
    [ApiController]
    [EnableRateLimiting("fixed")]
    public class EgxController : ControllerBase
    {
        private readonly IMarketDataProvider _market;
        private readonly IEgxMetadataRepository _metadata;

        public EgxController(IMarketDataProvider market, IEgxMetadataRepository metadata)
        {
            _market = market;
            _metadata = metadata;
        }
        [HttpGet("stocks")]
        public async Task<IActionResult> GetAll([FromQuery] EgxQueryObject query)
        {
            var stocks = await _metadata.GetAllAsync(query);
            var totalCount = await _metadata.GetCountAsync(query);
            var dtos = stocks.Select(s => s.ToListItemDto()).ToList();
            return Ok(new
            {
                items = dtos,
                totalCount,
                pageNumber = query.PageNumber,
                pageSize = query.PageSize,
                totalPages = (int)Math.Ceiling((double)totalCount / query.PageSize)
            });
        }

        [HttpGet("sectors")]
        public async Task<IActionResult> GetSectors()
        {
            var sectors = await _metadata.GetSectorsAsync();
            return Ok(sectors);
        }

        [HttpGet("search")]
        public async Task<IActionResult> Search([FromQuery] string q)
        {
            if (string.IsNullOrWhiteSpace(q))
                return BadRequest("Search query cannot be empty");

            var results = await _market.SearchAsync(q);
            return Ok(results);
        }

        [HttpGet("stocks/{symbol}/profile")]
        public async Task<IActionResult> GetProfile([FromRoute] string symbol)
        {
            var profile = await _market.GetProfileAsync(symbol);
            if (profile == null)
                return NotFound($"Stock '{symbol}' not found");

            return Ok(profile);
        }


        [HttpGet("stocks/{symbol}/metrics")]
        public async Task<IActionResult> GetKeyMetrics([FromRoute] string symbol)
        {
            var metrics = await _market.GetKeyMetricsAsync(symbol);
            return Ok(metrics ?? new KeyMetricsDto { Symbol = symbol });
        }

        [HttpGet("stocks/{symbol}/historical")]
        public async Task<IActionResult> GetHistorical([FromRoute] string symbol, [FromQuery] string range = "1mo", [FromQuery] string interval = "1d")
        {
            var data = await _market.GetHistoricalAsync(symbol, range, interval);
            return Ok(data);
        }

        [HttpPost("stocks/batch-quotes")]
        public async Task<IActionResult> GetBatchQuotes([FromBody] List<string> symbols)
        {
            if (symbols == null || symbols.Count == 0)
                return Ok(new List<StockProfileDto>());

            var profiles = await _market.GetProfilesAsync(symbols);
            return Ok(profiles);
        }
    }
}
