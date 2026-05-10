using System.ComponentModel.DataAnnotations.Schema;

namespace api.Models
{
    [Table("EgxStockMetadata")]
    public class EgxStockMetadata
    {
        public int Id { get; set; }
        public string Symbol { get; set; } = string.Empty;         // e.g. "CIBE" (no .CA)
        public string NameEn { get; set; } = string.Empty;         // "Commercial International Bank"
        public string NameAr { get; set; } = string.Empty;         // "البنك التجاري الدولي"
        public string Sector { get; set; } = string.Empty;         // EGX sector classification
        public bool IsShariahCompliant { get; set; }
        public string? ShariahCertBody { get; set; }               // e.g. "EGX Shariah Index"
        public string StockType { get; set; } = "Stock";           // "Stock" or "Fund"
        public DateTime LastUpdated { get; set; }
    }
}
