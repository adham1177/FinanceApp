using api.Helpers;
using api.Models;

namespace api.Interfaces
{
    public interface IEgxMetadataRepository
    {
        Task<List<EgxStockMetadata>> GetAllAsync(EgxQueryObject query);
        Task<int> GetCountAsync(EgxQueryObject query);
        Task<EgxStockMetadata?> GetBySymbolAsync(string symbol);
        Task<List<EgxStockMetadata>> SearchAsync(string query);
        Task<List<string>> GetSectorsAsync();
    }
}
