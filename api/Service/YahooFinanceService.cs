using System.Net;
using System.Text.Json;
using api.DTOs.Market;
using api.Interfaces;
using api.Models;
using Microsoft.Extensions.Caching.Memory;

namespace api.Service
{
    public class YahooFinanceService : IMarketDataProvider
    {
        public string MarketKey => "EGX";

        private readonly IEgxMetadataRepository _metadata;
        private readonly ILogger<YahooFinanceService> _logger;
        private readonly IMemoryCache _cache;

        private static readonly HttpClientHandler _handler = new()
        {
            CookieContainer = new CookieContainer(),
            UseCookies = true
        };
        private static readonly HttpClient _httpClient = new(_handler);
        private static string? _crumb;
        private static DateTime _crumbExpiry = DateTime.MinValue;
        private static readonly SemaphoreSlim _crumbLock = new(1, 1);

        private const string QuoteUrl = "https://query1.finance.yahoo.com/v7/finance/quote";
        private const string UserAgent = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125.0.0.0 Safari/537.36";

        static YahooFinanceService()
        {
            _httpClient.DefaultRequestHeaders.Add("User-Agent", UserAgent);
        }

        private static readonly MemoryCacheEntryOptions ProfileCacheOptions = new()
        {
            AbsoluteExpirationRelativeToNow = TimeSpan.FromMinutes(3)
        };

        private static readonly MemoryCacheEntryOptions HistoricalCacheOptions = new()
        {
            AbsoluteExpirationRelativeToNow = TimeSpan.FromMinutes(5)
        };

        public YahooFinanceService(
            IEgxMetadataRepository metadataRepository,
            ILogger<YahooFinanceService> logger,
            IMemoryCache cache)
        {
            _metadata = metadataRepository;
            _logger = logger;
            _cache = cache;
        }

        private async Task<string> GetCrumbAsync(CancellationToken ct = default)
        {
            if (_crumb != null && DateTime.UtcNow < _crumbExpiry)
                return _crumb;

            await _crumbLock.WaitAsync(ct);
            try
            {
                if (_crumb != null && DateTime.UtcNow < _crumbExpiry)
                    return _crumb;

                _logger.LogInformation("Fetching new Yahoo Finance crumb...");

                try { await _httpClient.GetAsync("https://fc.yahoo.com/", ct); }
                catch { }

                var crumbResponse = await _httpClient.GetAsync(
                    "https://query2.finance.yahoo.com/v1/test/getcrumb", ct);
                crumbResponse.EnsureSuccessStatusCode();

                _crumb = await crumbResponse.Content.ReadAsStringAsync(ct);
                _crumbExpiry = DateTime.UtcNow.AddMinutes(30);

                _logger.LogInformation("Yahoo Finance crumb obtained");
                return _crumb;
            }
            finally
            {
                _crumbLock.Release();
            }
        }

        private async Task<HttpResponseMessage> YahooGetAsync(string url, CancellationToken ct)
        {
            var crumb = await GetCrumbAsync(ct);
            var separator = url.Contains('?') ? '&' : '?';
            var fullUrl = $"{url}{separator}crumb={Uri.EscapeDataString(crumb)}";
            var response = await _httpClient.GetAsync(fullUrl, ct);

            if (response.StatusCode == HttpStatusCode.Unauthorized ||
                response.StatusCode == HttpStatusCode.Forbidden)
            {
                _crumb = null;
                _crumbExpiry = DateTime.MinValue;
                crumb = await GetCrumbAsync(ct);
                fullUrl = $"{url}{separator}crumb={Uri.EscapeDataString(crumb)}";
                response = await _httpClient.GetAsync(fullUrl, ct);
            }

            return response;
        }

        private async Task<JsonElement?> GetQuoteAsync(string symbol, CancellationToken ct)
        {
            var yahooSymbol = ToYahooSymbol(symbol);
            var response = await YahooGetAsync($"{QuoteUrl}?symbols={yahooSymbol}", ct);

            if (!response.IsSuccessStatusCode)
                return null;

            var json = await response.Content.ReadAsStringAsync(ct);
            var doc = JsonDocument.Parse(json);
            var results = doc.RootElement
                .GetProperty("quoteResponse")
                .GetProperty("result");

            if (results.GetArrayLength() == 0)
                return null;

            return results[0];
        }

        private static string ToYahooSymbol(string symbol) =>
            symbol.EndsWith(".CA", StringComparison.OrdinalIgnoreCase)
                ? symbol.ToUpperInvariant()
                : $"{symbol.ToUpperInvariant()}.CA";

        private static string ToCleanSymbol(string symbol) =>
            symbol.Replace(".CA", "", StringComparison.OrdinalIgnoreCase).ToUpperInvariant();

        public async Task<List<StockSearchResultDto>> SearchAsync(string query, CancellationToken ct = default)
        {
            var results = await _metadata.SearchAsync(query);
            return results.Select(m => new StockSearchResultDto
            {
                Symbol = m.Symbol,
                NameEn = m.NameEn,
                NameAr = m.NameAr,
                Sector = m.Sector,
                IsShariahCompliant = m.IsShariahCompliant,
                Currency = "EGP"
            }).ToList();
        }

        public async Task<StockProfileDto?> GetProfileAsync(string symbol, CancellationToken ct = default)
        {
            var cacheKey = $"profile:{ToCleanSymbol(symbol)}";
            if (_cache.TryGetValue(cacheKey, out StockProfileDto? cached))
                return cached;

            var meta = await _metadata.GetBySymbolAsync(ToCleanSymbol(symbol));

            try
            {
                var quote = await GetQuoteAsync(symbol, ct);

                if (quote == null)
                {
                    var fallback = meta != null ? CreateProfileFromMetadataOnly(meta) : null;
                    if (fallback != null) _cache.Set(cacheKey, fallback, ProfileCacheOptions);
                    return fallback;
                }

                var q = quote.Value;

                var profile = new StockProfileDto
                {
                    Symbol = ToCleanSymbol(symbol),
                    NameEn = meta?.NameEn ?? GetStringOrNull(q, "longName") ?? GetStringOrNull(q, "shortName") ?? "",
                    NameAr = meta?.NameAr ?? "",
                    Sector = meta?.Sector ?? "",
                    IsShariahCompliant = meta?.IsShariahCompliant ?? false,

                    Price = GetDecimalOrNull(q, "regularMarketPrice"),
                    PreviousClose = GetDecimalOrNull(q, "regularMarketPreviousClose"),
                    Change = GetDecimalOrNull(q, "regularMarketChange"),
                    ChangePercent = GetDecimalOrNull(q, "regularMarketChangePercent"),
                    DayHigh = GetDecimalOrNull(q, "regularMarketDayHigh"),
                    DayLow = GetDecimalOrNull(q, "regularMarketDayLow"),

                    MarketCap = GetDecimalOrNull(q, "marketCap"),
                    Volume = GetLongOrNull(q, "regularMarketVolume"),
                    AvgVolume3Month = GetLongOrNull(q, "averageDailyVolume3Month"),
                    SharesOutstanding = GetLongOrNull(q, "sharesOutstanding"),

                    PeRatio = GetDecimalOrNull(q, "trailingPE"),
                    PbRatio = GetDecimalOrNull(q, "priceToBook"),
                    EarningsPerShare = GetDecimalOrNull(q, "epsTrailingTwelveMonths"),
                    BookValue = GetDecimalOrNull(q, "bookValue"),

                    DividendRate = GetDecimalOrNull(q, "trailingAnnualDividendRate"),
                    DividendYield = GetDecimalOrNull(q, "trailingAnnualDividendYield"),

                    FiftyTwoWeekHigh = GetDecimalOrNull(q, "fiftyTwoWeekHigh"),
                    FiftyTwoWeekLow = GetDecimalOrNull(q, "fiftyTwoWeekLow"),
                    FiftyDayAverage = GetDecimalOrNull(q, "fiftyDayAverage"),
                    TwoHundredDayAverage = GetDecimalOrNull(q, "twoHundredDayAverage"),

                    Currency = GetStringOrNull(q, "currency") ?? "EGP",
                    Exchange = "EGX"
                };

                _cache.Set(cacheKey, profile, ProfileCacheOptions);
                return profile;
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error fetching profile for {Symbol}", symbol);
                return meta != null ? CreateProfileFromMetadataOnly(meta) : null;
            }
        }

        public async Task<List<StockProfileDto>> GetProfilesAsync(List<string> symbols, CancellationToken ct = default)
        {
            var profiles = new List<StockProfileDto>();
            if (symbols == null || symbols.Count == 0) return profiles;

            var sortedKey = string.Join(",", symbols.OrderBy(s => s));
            var cacheKey = $"batch:{sortedKey}";
            if (_cache.TryGetValue(cacheKey, out List<StockProfileDto>? cachedBatch))
                return cachedBatch!;

            try
            {
                var yahooSymbols = string.Join(",", symbols.Select(s => ToYahooSymbol(s)));
                var response = await YahooGetAsync($"{QuoteUrl}?symbols={yahooSymbols}", ct);

                if (!response.IsSuccessStatusCode)
                    return profiles;

                var json = await response.Content.ReadAsStringAsync(ct);
                var doc = JsonDocument.Parse(json);
                var results = doc.RootElement
                    .GetProperty("quoteResponse")
                    .GetProperty("result");

                for (int i = 0; i < results.GetArrayLength(); i++)
                {
                    var q = results[i];
                    var rawSymbol = GetStringOrNull(q, "symbol") ?? "";
                    var cleanSymbol = ToCleanSymbol(rawSymbol);
                    var meta = await _metadata.GetBySymbolAsync(cleanSymbol);

                    profiles.Add(new StockProfileDto
                    {
                        Symbol = cleanSymbol,
                        NameEn = meta?.NameEn ?? GetStringOrNull(q, "longName") ?? GetStringOrNull(q, "shortName") ?? "",
                        NameAr = meta?.NameAr ?? "",
                        Sector = meta?.Sector ?? "",
                        IsShariahCompliant = meta?.IsShariahCompliant ?? false,

                        Price = GetDecimalOrNull(q, "regularMarketPrice"),
                        PreviousClose = GetDecimalOrNull(q, "regularMarketPreviousClose"),
                        Change = GetDecimalOrNull(q, "regularMarketChange"),
                        ChangePercent = GetDecimalOrNull(q, "regularMarketChangePercent"),
                        DayHigh = GetDecimalOrNull(q, "regularMarketDayHigh"),
                        DayLow = GetDecimalOrNull(q, "regularMarketDayLow"),

                        MarketCap = GetDecimalOrNull(q, "marketCap"),
                        Volume = GetLongOrNull(q, "regularMarketVolume"),
                        AvgVolume3Month = GetLongOrNull(q, "averageDailyVolume3Month"),
                        SharesOutstanding = GetLongOrNull(q, "sharesOutstanding"),

                        PeRatio = GetDecimalOrNull(q, "trailingPE"),
                        PbRatio = GetDecimalOrNull(q, "priceToBook"),
                        EarningsPerShare = GetDecimalOrNull(q, "epsTrailingTwelveMonths"),
                        BookValue = GetDecimalOrNull(q, "bookValue"),

                        DividendRate = GetDecimalOrNull(q, "trailingAnnualDividendRate"),
                        DividendYield = GetDecimalOrNull(q, "trailingAnnualDividendYield"),

                        FiftyTwoWeekHigh = GetDecimalOrNull(q, "fiftyTwoWeekHigh"),
                        FiftyTwoWeekLow = GetDecimalOrNull(q, "fiftyTwoWeekLow"),
                        FiftyDayAverage = GetDecimalOrNull(q, "fiftyDayAverage"),
                        TwoHundredDayAverage = GetDecimalOrNull(q, "twoHundredDayAverage"),

                        Currency = GetStringOrNull(q, "currency") ?? "EGP",
                        Exchange = "EGX"
                    });
                }
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error fetching batch profiles for {Symbols}", string.Join(",", symbols));
            }

            if (profiles.Count > 0)
                _cache.Set(cacheKey, profiles, ProfileCacheOptions);

            return profiles;
        }

        public async Task<KeyMetricsDto?> GetKeyMetricsAsync(string symbol, CancellationToken ct = default)
        {
            try
            {
                var quote = await GetQuoteAsync(symbol, ct);
                if (quote == null) return null;

                var q = quote.Value;
                return new KeyMetricsDto
                {
                    Symbol = ToCleanSymbol(symbol),
                    PeRatio = GetDecimalOrNull(q, "trailingPE"),
                    PbRatio = GetDecimalOrNull(q, "priceToBook"),
                    EarningsPerShare = GetDecimalOrNull(q, "epsTrailingTwelveMonths"),
                    RevenuePerShare = null,
                    DebtToEquity = null,
                    ReturnOnEquity = null,
                    ReturnOnAssets = null,
                    CurrentRatio = null,
                    ProfitMargin = null
                };
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error fetching key metrics for {Symbol}", symbol);
                return null;
            }
        }

        public async Task<List<HistoricalPriceDto>> GetHistoricalAsync(string symbol, string range = "1mo", string interval = "1d", CancellationToken ct = default)
        {
            var validRanges = new HashSet<string> { "1d", "5d", "1mo", "3mo", "6mo", "1y", "2y", "5y", "max" };
            var validIntervals = new HashSet<string> { "1m", "5m", "15m", "1h", "1d", "1wk", "1mo" };

            if (!validRanges.Contains(range)) range = "1mo";
            if (!validIntervals.Contains(interval)) interval = "1d";

            var cacheKey = $"historical:{ToCleanSymbol(symbol)}:{range}:{interval}";
            if (_cache.TryGetValue(cacheKey, out List<HistoricalPriceDto>? cachedHistory))
                return cachedHistory!;

            try
            {
                var yahooSymbol = ToYahooSymbol(symbol);
                var url = $"https://query1.finance.yahoo.com/v8/finance/chart/{yahooSymbol}?range={range}&interval={interval}";
                var response = await YahooGetAsync(url, ct);

                if (!response.IsSuccessStatusCode)
                    return new List<HistoricalPriceDto>();

                var json = await response.Content.ReadAsStringAsync(ct);
                var doc = JsonDocument.Parse(json);
                var result = doc.RootElement
                    .GetProperty("chart")
                    .GetProperty("result");

                if (result.GetArrayLength() == 0)
                    return new List<HistoricalPriceDto>();

                var chartData = result[0];
                var timestamps = chartData.GetProperty("timestamp");
                var quotes = chartData.GetProperty("indicators").GetProperty("quote")[0];

                var opens = quotes.GetProperty("open");
                var highs = quotes.GetProperty("high");
                var lows = quotes.GetProperty("low");
                var closes = quotes.GetProperty("close");
                var volumes = quotes.GetProperty("volume");

                var prices = new List<HistoricalPriceDto>();
                for (int i = 0; i < timestamps.GetArrayLength(); i++)
                {
                    if (closes[i].ValueKind == JsonValueKind.Null) continue;

                    prices.Add(new HistoricalPriceDto
                    {
                        Date = DateTimeOffset.FromUnixTimeSeconds(timestamps[i].GetInt64()).UtcDateTime,
                        Open = opens[i].ValueKind != JsonValueKind.Null ? opens[i].GetDecimal() : 0,
                        High = highs[i].ValueKind != JsonValueKind.Null ? highs[i].GetDecimal() : 0,
                        Low = lows[i].ValueKind != JsonValueKind.Null ? lows[i].GetDecimal() : 0,
                        Close = closes[i].GetDecimal(),
                        Volume = volumes[i].ValueKind != JsonValueKind.Null ? volumes[i].GetInt64() : 0
                    });
                }

                if (prices.Count > 0)
                    _cache.Set(cacheKey, prices, HistoricalCacheOptions);

                return prices;
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error fetching historical data for {Symbol}", symbol);
                return new List<HistoricalPriceDto>();
            }
        }

        public Task<List<IncomeStatementDto>> GetIncomeStatementAsync(string symbol, CancellationToken ct = default)
            => Task.FromResult(new List<IncomeStatementDto>());

        public Task<List<BalanceSheetDto>> GetBalanceSheetAsync(string symbol, CancellationToken ct = default)
            => Task.FromResult(new List<BalanceSheetDto>());

        public Task<List<CashFlowDto>> GetCashFlowAsync(string symbol, CancellationToken ct = default)
            => Task.FromResult(new List<CashFlowDto>());

        private static StockProfileDto CreateProfileFromMetadataOnly(EgxStockMetadata meta)
        {
            return new StockProfileDto
            {
                Symbol = meta.Symbol,
                NameEn = meta.NameEn,
                NameAr = meta.NameAr,
                Sector = meta.Sector,
                IsShariahCompliant = meta.IsShariahCompliant,
                Currency = "EGP",
                Exchange = "EGX"
            };
        }

        private static string? GetStringOrNull(JsonElement el, string prop)
        {
            if (el.TryGetProperty(prop, out var v) && v.ValueKind == JsonValueKind.String)
                return v.GetString();
            return null;
        }

        private static decimal? GetDecimalOrNull(JsonElement el, string prop)
        {
            if (!el.TryGetProperty(prop, out var v)) return null;
            if (v.ValueKind == JsonValueKind.Null || v.ValueKind == JsonValueKind.Undefined) return null;
            if (v.TryGetDecimal(out var val)) return val;
            return null;
        }

        private static long? GetLongOrNull(JsonElement el, string prop)
        {
            if (!el.TryGetProperty(prop, out var v)) return null;
            if (v.TryGetInt64(out var val)) return val;
            return null;
        }
    }
}
