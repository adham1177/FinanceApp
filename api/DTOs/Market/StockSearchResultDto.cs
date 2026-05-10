namespace api.DTOs.Market
{
    public class StockSearchResultDto
    {
        public string Symbol { get; set; } = string.Empty;
        public string NameEn { get; set; } = string.Empty;
        public string NameAr { get; set; } = string.Empty;
        public string Sector { get; set; } = string.Empty;
        public bool IsShariahCompliant { get; set; }
        public decimal? CurrentPrice { get; set; }
        public string Currency { get; set; } = "EGP";
    }
}
