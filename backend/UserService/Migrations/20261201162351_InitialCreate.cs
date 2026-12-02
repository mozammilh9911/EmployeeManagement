using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace UserService.Migrations
{
    /// <inheritdoc />
    public partial class InitialCreate : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.CreateTable(
                name: "UserService",
                columns: table => new
                {
                    UserServiceId = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    UserEmail = table.Column<string>(type: "nvarchar(255)", maxLength: 255, nullable: true),
                    UserMobile = table.Column<string>(type: "nvarchar(20)", maxLength: 20, nullable: true),
                    UserAddress = table.Column<string>(type: "nvarchar(500)", maxLength: 500, nullable: true),
                    UserMaritalStatus = table.Column<string>(type: "nvarchar(50)", maxLength: 50, nullable: true),
                    UserAge = table.Column<int>(type: "int", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_UserService", x => x.UserServiceId);
                });
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "UserService");
        }
    }
}
