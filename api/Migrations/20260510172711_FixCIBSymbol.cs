using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace api.Migrations
{
    /// <inheritdoc />
    public partial class FixCIBSymbol : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.UpdateData(
                table: "EgxStockMetadata",
                keyColumn: "Id",
                keyValue: 1,
                column: "Symbol",
                value: "COMI");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.UpdateData(
                table: "EgxStockMetadata",
                keyColumn: "Id",
                keyValue: 1,
                column: "Symbol",
                value: "CIBE");
        }
    }
}
