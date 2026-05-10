namespace api.DTOs.Market
{
    public class StockProfileDto
    {
        public string Symbol { get; set; } = string.Empty;
        public string NameEn { get; set; } = string.Empty;
        public string NameAr { get; set; } = string.Empty;
        public string Sector { get; set; } = string.Empty;
        public bool IsShariahCompliant { get; set; }

        public decimal? Price { get; set; }
        public decimal? PreviousClose { get; set; }
        public decimal? Change { get; set; }
        public decimal? ChangePercent { get; set; }
        public decimal? DayHigh { get; set; }
        public decimal? DayLow { get; set; }

        public decimal? MarketCap { get; set; }
        public long? Volume { get; set; }
        public long? AvgVolume3Month { get; set; }
        public long? SharesOutstanding { get; set; }

        public decimal? PeRatio { get; set; }
        public decimal? PbRatio { get; set; }
        public decimal? EarningsPerShare { get; set; }
        public decimal? BookValue { get; set; }

        public decimal? DividendRate { get; set; }
        public decimal? DividendYield { get; set; }

        public decimal? FiftyTwoWeekHigh { get; set; }
        public decimal? FiftyTwoWeekLow { get; set; }
        public decimal? FiftyDayAverage { get; set; }
        public decimal? TwoHundredDayAverage { get; set; }

        public string Currency { get; set; } = "EGP";
        public string Exchange { get; set; } = "EGX";
    }
}
