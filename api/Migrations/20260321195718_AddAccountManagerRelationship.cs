using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace api.Migrations
{
    /// <inheritdoc />
    public partial class AddAccountManagerRelationship : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.CreateIndex(
                name: "IX_Clients_AccountManagerId",
                table: "Clients",
                column: "AccountManagerId");

            migrationBuilder.AddForeignKey(
                name: "FK_Clients_AccountManagers_AccountManagerId",
                table: "Clients",
                column: "AccountManagerId",
                principalTable: "AccountManagers",
                principalColumn: "Id");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_Clients_AccountManagers_AccountManagerId",
                table: "Clients");

            migrationBuilder.DropIndex(
                name: "IX_Clients_AccountManagerId",
                table: "Clients");
        }
    }
}
