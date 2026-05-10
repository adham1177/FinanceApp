namespace api.Helpers
{
    public class EgxQueryObject
    {
        public bool? ShariahOnly { get; set; }
        public string? Sector { get; set; }
        public string? StockType { get; set; }  // "Stock" or "Fund"
        public int PageNumber { get; set; } = 1;
        public int PageSize { get; set; } = 50;
    }
}
