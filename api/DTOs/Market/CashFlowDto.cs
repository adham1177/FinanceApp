namespace api.DTOs.Market
{
    public class CashFlowDto
    {
        public DateTime Date { get; set; }
        public string Period { get; set; } = string.Empty;
        public decimal? OperatingCashFlow { get; set; }
        public decimal? InvestingCashFlow { get; set; }
        public decimal? FinancingCashFlow { get; set; }
        public decimal? FreeCashFlow { get; set; }
        public decimal? CapitalExpenditures { get; set; }
        public string Currency { get; set; } = "EGP";
    }
}
