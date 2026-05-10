using api.DTOs.Market;

namespace api.Interfaces
{
    public interface IMarketDataProvider
    {
        string MarketKey { get; }

        Task<List<StockSearchResultDto>> SearchAsync(string query, CancellationToken ct = default);
        Task<StockProfileDto?> GetProfileAsync(string symbol, CancellationToken ct = default);
        Task<List<StockProfileDto>> GetProfilesAsync(List<string> symbols, CancellationToken ct = default);
        Task<KeyMetricsDto?> GetKeyMetricsAsync(string symbol, CancellationToken ct = default);
        Task<List<HistoricalPriceDto>> GetHistoricalAsync(string symbol, string range = "1mo", string interval = "1d", CancellationToken ct = default);
        Task<List<IncomeStatementDto>> GetIncomeStatementAsync(string symbol, CancellationToken ct = default);
        Task<List<BalanceSheetDto>> GetBalanceSheetAsync(string symbol, CancellationToken ct = default);
        Task<List<CashFlowDto>> GetCashFlowAsync(string symbol, CancellationToken ct = default);
    }
}
