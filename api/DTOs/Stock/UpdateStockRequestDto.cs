using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.Linq;
using System.Threading.Tasks;

namespace api.DTOs.Stock
{
    public class UpdateStockRequestDto
    {

        [Required]
        [MaxLength(10, ErrorMessage = "Symbol cannot exceed 10 characters.")]
        public string Symbol { get; set; } = string.Empty;
        [Required]
        [MaxLength(20, ErrorMessage = "Company name cannot exceed 20 characters.")]
        public string CompanyName { get; set; } = string.Empty;
        [Required]
        [Range(1, double.MaxValue, ErrorMessage = "Purchase price must be equal to or greater than 1")]
        public decimal Purchase { get; set; }
        [Required]
        [Range(0.001, 100, ErrorMessage = "Last dividend must be a positive value")]
        public decimal LastDiv { get; set; }
        [Required]
        [MaxLength(20, ErrorMessage = "Industry cannot exceed 20 characters.")]
        public string Industry { get; set; } = string.Empty;
        [Required]
        [Range(1, long.MaxValue, ErrorMessage = "Market capitalization must be equal to or greater than 1")]
        public long MarketCaps { get; set; }
    }
}