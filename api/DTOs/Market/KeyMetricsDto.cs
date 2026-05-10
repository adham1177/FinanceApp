namespace api.DTOs.Market
{
    public class KeyMetricsDto
    {
        public string Symbol { get; set; } = string.Empty;
        public decimal? PeRatio { get; set; }
        public decimal? PbRatio { get; set; }
        public decimal? EarningsPerShare { get; set; }
        public decimal? RevenuePerShare { get; set; }
        public decimal? DebtToEquity { get; set; }
        public decimal? ReturnOnEquity { get; set; }
        public decimal? ReturnOnAssets { get; set; }
        public decimal? CurrentRatio { get; set; }
        public decimal? ProfitMargin { get; set; }
    }
}
