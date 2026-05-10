using api.Models;

namespace api.Data.Seed
{
    public static class EgxSeedData
    {
        // Static date for seed data to avoid EF Core PendingModelChangesWarning
        private static readonly DateTime SeedDate = new DateTime(2025, 5, 1, 0, 0, 0, DateTimeKind.Utc);

        public static List<EgxStockMetadata> GetAll()
        {
            return new List<EgxStockMetadata>
            {
                // === Banking Sector ===
                new() { Id = 1, Symbol = "COMI", NameEn = "Commercial International Bank", NameAr = "البنك التجاري الدولي", Sector = "Banks", IsShariahCompliant = false, StockType = "Stock", LastUpdated = SeedDate },
                new() { Id = 2, Symbol = "CIEB", NameEn = "Credit Agricole Egypt", NameAr = "كريدي أجريكول مصر", Sector = "Banks", IsShariahCompliant = false, StockType = "Stock", LastUpdated = SeedDate },
                new() { Id = 3, Symbol = "ADIB", NameEn = "Abu Dhabi Islamic Bank Egypt", NameAr = "مصرف أبوظبي الإسلامي مصر", Sector = "Banks", IsShariahCompliant = true, ShariahCertBody = "EGX Shariah Index", StockType = "Stock", LastUpdated = SeedDate },
                new() { Id = 4, Symbol = "FAISAL", NameEn = "Faisal Islamic Bank of Egypt", NameAr = "بنك فيصل الإسلامي المصري", Sector = "Banks", IsShariahCompliant = true, ShariahCertBody = "EGX Shariah Index", StockType = "Stock", LastUpdated = SeedDate },
                new() { Id = 5, Symbol = "EGBE", NameEn = "Egyptian Gulf Bank", NameAr = "البنك المصري الخليجي", Sector = "Banks", IsShariahCompliant = false, StockType = "Stock", LastUpdated = SeedDate },

                // === Real Estate ===
                new() { Id = 6, Symbol = "TMGH", NameEn = "Talaat Moustafa Group", NameAr = "مجموعة طلعت مصطفى القابضة", Sector = "Real Estate", IsShariahCompliant = true, ShariahCertBody = "EGX Shariah Index", StockType = "Stock", LastUpdated = SeedDate },
                new() { Id = 7, Symbol = "PHDC", NameEn = "Palm Hills Development", NameAr = "بالم هيلز للتعمير", Sector = "Real Estate", IsShariahCompliant = true, ShariahCertBody = "EGX Shariah Index", StockType = "Stock", LastUpdated = SeedDate },
                new() { Id = 8, Symbol = "OCDI", NameEn = "Orascom Development Egypt", NameAr = "أوراسكوم للتنمية مصر", Sector = "Real Estate", IsShariahCompliant = true, ShariahCertBody = "EGX Shariah Index", StockType = "Stock", LastUpdated = SeedDate },
                new() { Id = 9, Symbol = "EMFD", NameEn = "Emaar Misr for Development", NameAr = "إعمار مصر للتنمية", Sector = "Real Estate", IsShariahCompliant = true, ShariahCertBody = "EGX Shariah Index", StockType = "Stock", LastUpdated = SeedDate },
                new() { Id = 10, Symbol = "MNHD", NameEn = "Madinet Nasr Housing & Development", NameAr = "مدينة نصر للإسكان والتعمير", Sector = "Real Estate", IsShariahCompliant = true, ShariahCertBody = "EGX Shariah Index", StockType = "Stock", LastUpdated = SeedDate },

                // === Construction & Building Materials ===
                new() { Id = 11, Symbol = "OCIC", NameEn = "Orascom Construction", NameAr = "أوراسكوم كونستراكشون", Sector = "Construction", IsShariahCompliant = true, ShariahCertBody = "EGX Shariah Index", StockType = "Stock", LastUpdated = SeedDate },
                new() { Id = 12, Symbol = "SWDY", NameEn = "Elsewedy Electric", NameAr = "السويدي إليكتريك", Sector = "Industrial", IsShariahCompliant = true, ShariahCertBody = "EGX Shariah Index", StockType = "Stock", LastUpdated = SeedDate },
                new() { Id = 13, Symbol = "HRHO", NameEn = "EFG Hermes Holding", NameAr = "إي إف جي هيرميس القابضة", Sector = "Financial Services", IsShariahCompliant = false, StockType = "Stock", LastUpdated = SeedDate },

                // === Telecom ===
                new() { Id = 14, Symbol = "ETEL", NameEn = "Telecom Egypt", NameAr = "المصرية للاتصالات", Sector = "Telecom", IsShariahCompliant = true, ShariahCertBody = "EGX Shariah Index", StockType = "Stock", LastUpdated = SeedDate },
                new() { Id = 15, Symbol = "ORWE", NameEn = "Orange Egypt", NameAr = "أورنج مصر", Sector = "Telecom", IsShariahCompliant = false, StockType = "Stock", LastUpdated = SeedDate },

                // === Food & Beverages ===
                new() { Id = 16, Symbol = "EAST", NameEn = "Eastern Company", NameAr = "الشرقية - إيسترن كومباني", Sector = "Food & Beverages", IsShariahCompliant = true, ShariahCertBody = "EGX Shariah Index", StockType = "Stock", LastUpdated = SeedDate },
                new() { Id = 17, Symbol = "JUFO", NameEn = "Juhayna Food Industries", NameAr = "جهينة للصناعات الغذائية", Sector = "Food & Beverages", IsShariahCompliant = true, ShariahCertBody = "EGX Shariah Index", StockType = "Stock", LastUpdated = SeedDate },
                new() { Id = 18, Symbol = "DOMT", NameEn = "Domty (Arabian Food Industries)", NameAr = "دومتي للصناعات الغذائية", Sector = "Food & Beverages", IsShariahCompliant = true, ShariahCertBody = "EGX Shariah Index", StockType = "Stock", LastUpdated = SeedDate },
                new() { Id = 19, Symbol = "CCAP", NameEn = "Coca-Cola Bottling Egypt", NameAr = "كوكاكولا هيلينك مصر", Sector = "Food & Beverages", IsShariahCompliant = false, StockType = "Stock", LastUpdated = SeedDate },

                // === Chemicals & Fertilizers ===
                new() { Id = 20, Symbol = "MFPC", NameEn = "Misr Fertilizers Production (MOPCO)", NameAr = "موبكو للأسمدة", Sector = "Chemicals", IsShariahCompliant = true, ShariahCertBody = "EGX Shariah Index", StockType = "Stock", LastUpdated = SeedDate },
                new() { Id = 21, Symbol = "ABUK", NameEn = "Abu Qir Fertilizers", NameAr = "أبو قير للأسمدة", Sector = "Chemicals", IsShariahCompliant = true, ShariahCertBody = "EGX Shariah Index", StockType = "Stock", LastUpdated = SeedDate },
                new() { Id = 22, Symbol = "SKPC", NameEn = "Sidi Kerir Petrochemicals", NameAr = "سيدي كرير للبتروكيماويات", Sector = "Chemicals", IsShariahCompliant = true, ShariahCertBody = "EGX Shariah Index", StockType = "Stock", LastUpdated = SeedDate },

                // === Healthcare & Pharmaceuticals ===
                new() { Id = 23, Symbol = "IBAG", NameEn = "Integrated Diagnostics Holdings (IDH)", NameAr = "إنتجريتد دايجنوستكس هولدينجز", Sector = "Healthcare", IsShariahCompliant = true, ShariahCertBody = "EGX Shariah Index", StockType = "Stock", LastUpdated = SeedDate },
                new() { Id = 24, Symbol = "PHAR", NameEn = "Egyptian International Pharmaceuticals (EIPICO)", NameAr = "إيبيكو للأدوية", Sector = "Healthcare", IsShariahCompliant = true, ShariahCertBody = "EGX Shariah Index", StockType = "Stock", LastUpdated = SeedDate },

                // === Textiles & Personal Care ===
                new() { Id = 25, Symbol = "EFID", NameEn = "Edita Food Industries", NameAr = "إيديتا للصناعات الغذائية", Sector = "Food & Beverages", IsShariahCompliant = true, ShariahCertBody = "EGX Shariah Index", StockType = "Stock", LastUpdated = SeedDate },

                // === Energy & Gas ===
                new() { Id = 26, Symbol = "AMOC", NameEn = "Alexandria Mineral Oils Company", NameAr = "أموك للزيوت المعدنية", Sector = "Energy", IsShariahCompliant = true, ShariahCertBody = "EGX Shariah Index", StockType = "Stock", LastUpdated = SeedDate },

                // === Transportation & Logistics ===
                new() { Id = 27, Symbol = "ALCN", NameEn = "Alexandria Containers & Goods", NameAr = "الإسكندرية للحاويات والبضائع", Sector = "Transportation", IsShariahCompliant = true, ShariahCertBody = "EGX Shariah Index", StockType = "Stock", LastUpdated = SeedDate },

                // === Technology ===
                new() { Id = 28, Symbol = "FWRY", NameEn = "Fawry for Banking Technology", NameAr = "فوري لتكنولوجيا البنوك والمدفوعات", Sector = "Technology", IsShariahCompliant = true, ShariahCertBody = "EGX Shariah Index", StockType = "Stock", LastUpdated = SeedDate },
                new() { Id = 29, Symbol = "EXPA", NameEn = "Efinance Investment Group", NameAr = "إي فاينانس للاستثمارات المالية والرقمية", Sector = "Technology", IsShariahCompliant = true, ShariahCertBody = "EGX Shariah Index", StockType = "Stock", LastUpdated = SeedDate },

                // === Equity Funds ===
                new() { Id = 30, Symbol = "CIRA", NameEn = "Cairo Investment & Real Estate Development", NameAr = "سيرا للتعليم", Sector = "Education", IsShariahCompliant = true, ShariahCertBody = "EGX Shariah Index", StockType = "Stock", LastUpdated = SeedDate },
                new() { Id = 31, Symbol = "MTIE", NameEn = "Modern Shorouk for Printing & Packaging", NameAr = "مودرن الشروق للطباعة والتغليف", Sector = "Industrial", IsShariahCompliant = true, ShariahCertBody = "EGX Shariah Index", StockType = "Stock", LastUpdated = SeedDate },
                new() { Id = 32, Symbol = "HELI", NameEn = "Heliopolis Housing", NameAr = "مصر الجديدة للإسكان والتعمير", Sector = "Real Estate", IsShariahCompliant = true, ShariahCertBody = "EGX Shariah Index", StockType = "Stock", LastUpdated = SeedDate },
                new() { Id = 33, Symbol = "EKHO", NameEn = "EK Holding", NameAr = "إي كيه القابضة", Sector = "Financial Services", IsShariahCompliant = false, StockType = "Stock", LastUpdated = SeedDate },
                new() { Id = 34, Symbol = "CLHO", NameEn = "B Investments Holding", NameAr = "بي انفستمنتس القابضة", Sector = "Financial Services", IsShariahCompliant = false, StockType = "Stock", LastUpdated = SeedDate },
                new() { Id = 35, Symbol = "GBCO", NameEn = "GB Auto", NameAr = "جي بي أوتو", Sector = "Automotive", IsShariahCompliant = false, StockType = "Stock", LastUpdated = SeedDate },
            };
        }
    }
}
