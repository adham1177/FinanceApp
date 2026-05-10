using api.DTOs.Market;
using api.Models;

namespace api.Mappers
{
    public static class MarketDataMappers
    {
        public static EgxStockListItemDto ToListItemDto(this EgxStockMetadata metadata)
        {
            return new EgxStockListItemDto
            {
                Symbol = metadata.Symbol,
                NameEn = metadata.NameEn,
                NameAr = metadata.NameAr,
                Sector = metadata.Sector,
                IsShariahCompliant = metadata.IsShariahCompliant
            };
        }

        public static StockSearchResultDto ToSearchResultDto(this EgxStockMetadata metadata, decimal? price = null)
        {
            return new StockSearchResultDto
            {
                Symbol = metadata.Symbol,
                NameEn = metadata.NameEn,
                NameAr = metadata.NameAr,
                Sector = metadata.Sector,
                IsShariahCompliant = metadata.IsShariahCompliant,
                CurrentPrice = price,
                Currency = "EGP"
            };
        }

        public static Stock ToStockFromMarketData(this StockProfileDto profile)
        {
            return new Stock
            {
                Symbol = profile.Symbol,
                CompanyName = profile.NameEn,
                Industry = profile.Sector,
                MarketCaps = (long)(profile.MarketCap ?? 0),
                Purchase = profile.Price ?? 0,
                LastDiv = profile.DividendYield ?? 0
            };
        }
    }
}
