namespace api.DTOs.Market
{
    public class IncomeStatementDto
    {
        public DateTime Date { get; set; }
        public string Period { get; set; } = string.Empty;
        public decimal? TotalRevenue { get; set; }
        public decimal? GrossProfit { get; set; }
        public decimal? OperatingIncome { get; set; }
        public decimal? NetIncome { get; set; }
        public decimal? Ebitda { get; set; }
        public string Currency { get; set; } = "EGP";
    }
}
