namespace api.DTOs.Market
{
    public class BalanceSheetDto
    {
        public DateTime Date { get; set; }
        public string Period { get; set; } = string.Empty;
        public decimal? TotalAssets { get; set; }
        public decimal? TotalLiabilities { get; set; }
        public decimal? TotalEquity { get; set; }
        public decimal? CashAndEquivalents { get; set; }
        public decimal? TotalDebt { get; set; }
        public string Currency { get; set; } = "EGP";
    }
}
