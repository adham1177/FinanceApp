namespace api.DTOs.Market
{
    public class EgxStockListItemDto
    {
        public string Symbol { get; set; } = string.Empty;
        public string NameEn { get; set; } = string.Empty;
        public string NameAr { get; set; } = string.Empty;
        public string Sector { get; set; } = string.Empty;
        public bool IsShariahCompliant { get; set; }
    }
}
