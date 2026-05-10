using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

#pragma warning disable CA1814 // Prefer jagged arrays over multidimensional

namespace api.Migrations
{
    /// <inheritdoc />
    public partial class AddEgxStockMetadata : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.CreateTable(
                name: "EgxStockMetadata",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    Symbol = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    NameEn = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    NameAr = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    Sector = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    IsShariahCompliant = table.Column<bool>(type: "bit", nullable: false),
                    ShariahCertBody = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    StockType = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    LastUpdated = table.Column<DateTime>(type: "datetime2", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_EgxStockMetadata", x => x.Id);
                });

            migrationBuilder.InsertData(
                table: "EgxStockMetadata",
                columns: new[] { "Id", "IsShariahCompliant", "LastUpdated", "NameAr", "NameEn", "Sector", "ShariahCertBody", "StockType", "Symbol" },
                values: new object[,]
                {
                    { 1, false, new DateTime(2025, 5, 1, 0, 0, 0, 0, DateTimeKind.Utc), "البنك التجاري الدولي", "Commercial International Bank", "Banks", null, "Stock", "CIBE" },
                    { 2, false, new DateTime(2025, 5, 1, 0, 0, 0, 0, DateTimeKind.Utc), "كريدي أجريكول مصر", "Credit Agricole Egypt", "Banks", null, "Stock", "CIEB" },
                    { 3, true, new DateTime(2025, 5, 1, 0, 0, 0, 0, DateTimeKind.Utc), "مصرف أبوظبي الإسلامي مصر", "Abu Dhabi Islamic Bank Egypt", "Banks", "EGX Shariah Index", "Stock", "ADIB" },
                    { 4, true, new DateTime(2025, 5, 1, 0, 0, 0, 0, DateTimeKind.Utc), "بنك فيصل الإسلامي المصري", "Faisal Islamic Bank of Egypt", "Banks", "EGX Shariah Index", "Stock", "FAISAL" },
                    { 5, false, new DateTime(2025, 5, 1, 0, 0, 0, 0, DateTimeKind.Utc), "البنك المصري الخليجي", "Egyptian Gulf Bank", "Banks", null, "Stock", "EGBE" },
                    { 6, true, new DateTime(2025, 5, 1, 0, 0, 0, 0, DateTimeKind.Utc), "مجموعة طلعت مصطفى القابضة", "Talaat Moustafa Group", "Real Estate", "EGX Shariah Index", "Stock", "TMGH" },
                    { 7, true, new DateTime(2025, 5, 1, 0, 0, 0, 0, DateTimeKind.Utc), "بالم هيلز للتعمير", "Palm Hills Development", "Real Estate", "EGX Shariah Index", "Stock", "PHDC" },
                    { 8, true, new DateTime(2025, 5, 1, 0, 0, 0, 0, DateTimeKind.Utc), "أوراسكوم للتنمية مصر", "Orascom Development Egypt", "Real Estate", "EGX Shariah Index", "Stock", "OCDI" },
                    { 9, true, new DateTime(2025, 5, 1, 0, 0, 0, 0, DateTimeKind.Utc), "إعمار مصر للتنمية", "Emaar Misr for Development", "Real Estate", "EGX Shariah Index", "Stock", "EMFD" },
                    { 10, true, new DateTime(2025, 5, 1, 0, 0, 0, 0, DateTimeKind.Utc), "مدينة نصر للإسكان والتعمير", "Madinet Nasr Housing & Development", "Real Estate", "EGX Shariah Index", "Stock", "MNHD" },
                    { 11, true, new DateTime(2025, 5, 1, 0, 0, 0, 0, DateTimeKind.Utc), "أوراسكوم كونستراكشون", "Orascom Construction", "Construction", "EGX Shariah Index", "Stock", "OCIC" },
                    { 12, true, new DateTime(2025, 5, 1, 0, 0, 0, 0, DateTimeKind.Utc), "السويدي إليكتريك", "Elsewedy Electric", "Industrial", "EGX Shariah Index", "Stock", "SWDY" },
                    { 13, false, new DateTime(2025, 5, 1, 0, 0, 0, 0, DateTimeKind.Utc), "إي إف جي هيرميس القابضة", "EFG Hermes Holding", "Financial Services", null, "Stock", "HRHO" },
                    { 14, true, new DateTime(2025, 5, 1, 0, 0, 0, 0, DateTimeKind.Utc), "المصرية للاتصالات", "Telecom Egypt", "Telecom", "EGX Shariah Index", "Stock", "ETEL" },
                    { 15, false, new DateTime(2025, 5, 1, 0, 0, 0, 0, DateTimeKind.Utc), "أورنج مصر", "Orange Egypt", "Telecom", null, "Stock", "ORWE" },
                    { 16, true, new DateTime(2025, 5, 1, 0, 0, 0, 0, DateTimeKind.Utc), "الشرقية - إيسترن كومباني", "Eastern Company", "Food & Beverages", "EGX Shariah Index", "Stock", "EAST" },
                    { 17, true, new DateTime(2025, 5, 1, 0, 0, 0, 0, DateTimeKind.Utc), "جهينة للصناعات الغذائية", "Juhayna Food Industries", "Food & Beverages", "EGX Shariah Index", "Stock", "JUFO" },
                    { 18, true, new DateTime(2025, 5, 1, 0, 0, 0, 0, DateTimeKind.Utc), "دومتي للصناعات الغذائية", "Domty (Arabian Food Industries)", "Food & Beverages", "EGX Shariah Index", "Stock", "DOMT" },
                    { 19, false, new DateTime(2025, 5, 1, 0, 0, 0, 0, DateTimeKind.Utc), "كوكاكولا هيلينك مصر", "Coca-Cola Bottling Egypt", "Food & Beverages", null, "Stock", "CCAP" },
                    { 20, true, new DateTime(2025, 5, 1, 0, 0, 0, 0, DateTimeKind.Utc), "موبكو للأسمدة", "Misr Fertilizers Production (MOPCO)", "Chemicals", "EGX Shariah Index", "Stock", "MFPC" },
                    { 21, true, new DateTime(2025, 5, 1, 0, 0, 0, 0, DateTimeKind.Utc), "أبو قير للأسمدة", "Abu Qir Fertilizers", "Chemicals", "EGX Shariah Index", "Stock", "ABUK" },
                    { 22, true, new DateTime(2025, 5, 1, 0, 0, 0, 0, DateTimeKind.Utc), "سيدي كرير للبتروكيماويات", "Sidi Kerir Petrochemicals", "Chemicals", "EGX Shariah Index", "Stock", "SKPC" },
                    { 23, true, new DateTime(2025, 5, 1, 0, 0, 0, 0, DateTimeKind.Utc), "إنتجريتد دايجنوستكس هولدينجز", "Integrated Diagnostics Holdings (IDH)", "Healthcare", "EGX Shariah Index", "Stock", "IBAG" },
                    { 24, true, new DateTime(2025, 5, 1, 0, 0, 0, 0, DateTimeKind.Utc), "إيبيكو للأدوية", "Egyptian International Pharmaceuticals (EIPICO)", "Healthcare", "EGX Shariah Index", "Stock", "PHAR" },
                    { 25, true, new DateTime(2025, 5, 1, 0, 0, 0, 0, DateTimeKind.Utc), "إيديتا للصناعات الغذائية", "Edita Food Industries", "Food & Beverages", "EGX Shariah Index", "Stock", "EFID" },
                    { 26, true, new DateTime(2025, 5, 1, 0, 0, 0, 0, DateTimeKind.Utc), "أموك للزيوت المعدنية", "Alexandria Mineral Oils Company", "Energy", "EGX Shariah Index", "Stock", "AMOC" },
                    { 27, true, new DateTime(2025, 5, 1, 0, 0, 0, 0, DateTimeKind.Utc), "الإسكندرية للحاويات والبضائع", "Alexandria Containers & Goods", "Transportation", "EGX Shariah Index", "Stock", "ALCN" },
                    { 28, true, new DateTime(2025, 5, 1, 0, 0, 0, 0, DateTimeKind.Utc), "فوري لتكنولوجيا البنوك والمدفوعات", "Fawry for Banking Technology", "Technology", "EGX Shariah Index", "Stock", "FWRY" },
                    { 29, true, new DateTime(2025, 5, 1, 0, 0, 0, 0, DateTimeKind.Utc), "إي فاينانس للاستثمارات المالية والرقمية", "Efinance Investment Group", "Technology", "EGX Shariah Index", "Stock", "EXPA" },
                    { 30, true, new DateTime(2025, 5, 1, 0, 0, 0, 0, DateTimeKind.Utc), "سيرا للتعليم", "Cairo Investment & Real Estate Development", "Education", "EGX Shariah Index", "Stock", "CIRA" },
                    { 31, true, new DateTime(2025, 5, 1, 0, 0, 0, 0, DateTimeKind.Utc), "مودرن الشروق للطباعة والتغليف", "Modern Shorouk for Printing & Packaging", "Industrial", "EGX Shariah Index", "Stock", "MTIE" },
                    { 32, true, new DateTime(2025, 5, 1, 0, 0, 0, 0, DateTimeKind.Utc), "مصر الجديدة للإسكان والتعمير", "Heliopolis Housing", "Real Estate", "EGX Shariah Index", "Stock", "HELI" },
                    { 33, false, new DateTime(2025, 5, 1, 0, 0, 0, 0, DateTimeKind.Utc), "إي كيه القابضة", "EK Holding", "Financial Services", null, "Stock", "EKHO" },
                    { 34, false, new DateTime(2025, 5, 1, 0, 0, 0, 0, DateTimeKind.Utc), "بي انفستمنتس القابضة", "B Investments Holding", "Financial Services", null, "Stock", "CLHO" },
                    { 35, false, new DateTime(2025, 5, 1, 0, 0, 0, 0, DateTimeKind.Utc), "جي بي أوتو", "GB Auto", "Automotive", null, "Stock", "GBCO" }
                });
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "EgxStockMetadata");
        }
    }
}
