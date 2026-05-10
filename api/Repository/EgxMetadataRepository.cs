using api.Data;
using api.Helpers;
using api.Interfaces;
using api.Models;
using Microsoft.EntityFrameworkCore;

namespace api.Repository
{
    public class EgxMetadataRepository : IEgxMetadataRepository
    {
        private readonly ApplicationDBContext _context;

        public EgxMetadataRepository(ApplicationDBContext context)
        {
            _context = context;
        }

        public async Task<List<EgxStockMetadata>> GetAllAsync(EgxQueryObject query)
        {
            var stocks = _context.EgxStockMetadata.AsQueryable();

            if (query.ShariahOnly == true)
                stocks = stocks.Where(s => s.IsShariahCompliant);

            if (!string.IsNullOrWhiteSpace(query.Sector))
                stocks = stocks.Where(s => s.Sector.ToLower() == query.Sector.ToLower());

            if (!string.IsNullOrWhiteSpace(query.StockType))
                stocks = stocks.Where(s => s.StockType.ToLower() == query.StockType.ToLower());

            var skipNumber = (query.PageNumber - 1) * query.PageSize;

            return await stocks
                .OrderBy(s => s.Symbol)
                .Skip(skipNumber)
                .Take(query.PageSize)
                .ToListAsync();
        }

        public async Task<int> GetCountAsync(EgxQueryObject query)
        {
            var stocks = _context.EgxStockMetadata.AsQueryable();

            if (query.ShariahOnly == true)
                stocks = stocks.Where(s => s.IsShariahCompliant);

            if (!string.IsNullOrWhiteSpace(query.Sector))
                stocks = stocks.Where(s => s.Sector.ToLower() == query.Sector.ToLower());

            if (!string.IsNullOrWhiteSpace(query.StockType))
                stocks = stocks.Where(s => s.StockType.ToLower() == query.StockType.ToLower());

            return await stocks.CountAsync();
        }

        public async Task<EgxStockMetadata?> GetBySymbolAsync(string symbol)
        {
            return await _context.EgxStockMetadata
                .FirstOrDefaultAsync(s => s.Symbol.ToLower() == symbol.ToLower());
        }

        public async Task<List<string>> GetSectorsAsync()
        {
            return await _context.EgxStockMetadata
                .Select(s => s.Sector)
                .Distinct()
                .OrderBy(s => s)
                .ToListAsync();
        }

        public async Task<List<EgxStockMetadata>> SearchAsync(string query)
        {
            var searchTerm = query.ToLower();

            return await _context.EgxStockMetadata
                .Where(s =>
                    s.Symbol.ToLower().Contains(searchTerm) ||
                    s.NameEn.ToLower().Contains(searchTerm) ||
                    s.NameAr.Contains(query)  // Arabic doesn't need ToLower
                )
                .OrderBy(s => s.Symbol)
                .Take(20)
                .ToListAsync();
        }
    }
}
