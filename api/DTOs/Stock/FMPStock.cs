using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace api.DTOs.Stock
{
    public class FMPStock
    {
        public string symbol { get; set; }
        public string name { get; set; }
        public string cik { get; set; }
        public string sicCode { get; set; }
        public string industryTitle { get; set; }
        public string businessAddress { get; set; }
        public string phoneNumber { get; set; }
    }
}