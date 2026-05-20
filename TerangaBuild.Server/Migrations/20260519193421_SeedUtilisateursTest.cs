using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

#pragma warning disable CA1814 // Prefer jagged arrays over multidimensional

namespace TerangaBuild.Server.Migrations
{
    /// <inheritdoc />
    public partial class SeedUtilisateursTest : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.UpdateData(
                table: "Entreprises",
                keyColumn: "Id",
                keyValue: new Guid("00000000-0000-0000-0000-000000000001"),
                column: "CreeLe",
                value: new DateTime(2026, 5, 19, 19, 34, 15, 652, DateTimeKind.Utc).AddTicks(677));

            migrationBuilder.InsertData(
                table: "Utilisateurs",
                columns: new[] { "Id", "CreeLe", "CreePar", "DateModification", "DerniereConnexion", "DoitChangerMotDePasse", "Email", "EmployeId", "EntrepriseId", "EstActif", "EstSupprime", "ModifieLe", "ModifiePar", "MotDePasseHash", "Nom", "PhotoUrl", "Prenom", "Role", "Statut", "SupprimeLe", "SupprimePar", "Telephone", "TentativesConnexion", "VerrouillageJusquA" },
                values: new object[,]
                {
                    { new Guid("00000000-0000-0000-0001-000000000001"), new DateTime(2026, 5, 19, 19, 34, 15, 652, DateTimeKind.Utc).AddTicks(1380), null, null, null, false, "superadmin@terangabuild.sn", null, new Guid("00000000-0000-0000-0000-000000000001"), true, false, null, null, "72EpKQx9Nx2iWYzUwelyVRQ5fRjrq8oRjCBt8exsWhE=", "Diallo", null, "Amadou", 0, 0, null, null, "+221 77 100 00 01", 0, null },
                    { new Guid("00000000-0000-0000-0001-000000000002"), new DateTime(2026, 5, 19, 19, 34, 15, 652, DateTimeKind.Utc).AddTicks(1403), null, null, null, false, "admin@terangabuild.sn", null, new Guid("00000000-0000-0000-0000-000000000001"), true, false, null, null, "o2rvWhHEBz++YDFPyd9TCp1fmGUzWU0fUZB0L/ng5Ag=", "Ndiaye", null, "Fatou", 1, 0, null, null, "+221 77 100 00 02", 0, null },
                    { new Guid("00000000-0000-0000-0001-000000000003"), new DateTime(2026, 5, 19, 19, 34, 15, 652, DateTimeKind.Utc).AddTicks(1420), null, null, null, false, "chef@terangabuild.sn", null, new Guid("00000000-0000-0000-0000-000000000001"), true, false, null, null, "y8S4TpFrI6S16rcxSTUoek3P3deENMoEoymjufhIuxY=", "Sow", null, "Ibrahima", 5, 0, null, null, "+221 77 100 00 03", 0, null },
                    { new Guid("00000000-0000-0000-0001-000000000004"), new DateTime(2026, 5, 19, 19, 34, 15, 652, DateTimeKind.Utc).AddTicks(1433), null, null, null, false, "conducteur@terangabuild.sn", null, new Guid("00000000-0000-0000-0000-000000000001"), true, false, null, null, "UmYqWZ7g6mksRgHkh34gaHzj0+vvd6uJuAzV1L0Tr8c=", "Ba", null, "Mariama", 6, 0, null, null, "+221 77 100 00 04", 0, null },
                    { new Guid("00000000-0000-0000-0001-000000000005"), new DateTime(2026, 5, 19, 19, 34, 15, 652, DateTimeKind.Utc).AddTicks(1477), null, null, null, false, "comptable@terangabuild.sn", null, new Guid("00000000-0000-0000-0000-000000000001"), true, false, null, null, "qwrgAEHqRsP18PPVFGGWUwJG0T0DztmOuJ9DD4itFo0=", "Fall", null, "Ousmane", 4, 0, null, null, "+221 77 100 00 05", 0, null }
                });
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DeleteData(
                table: "Utilisateurs",
                keyColumn: "Id",
                keyValue: new Guid("00000000-0000-0000-0001-000000000001"));

            migrationBuilder.DeleteData(
                table: "Utilisateurs",
                keyColumn: "Id",
                keyValue: new Guid("00000000-0000-0000-0001-000000000002"));

            migrationBuilder.DeleteData(
                table: "Utilisateurs",
                keyColumn: "Id",
                keyValue: new Guid("00000000-0000-0000-0001-000000000003"));

            migrationBuilder.DeleteData(
                table: "Utilisateurs",
                keyColumn: "Id",
                keyValue: new Guid("00000000-0000-0000-0001-000000000004"));

            migrationBuilder.DeleteData(
                table: "Utilisateurs",
                keyColumn: "Id",
                keyValue: new Guid("00000000-0000-0000-0001-000000000005"));

            migrationBuilder.UpdateData(
                table: "Entreprises",
                keyColumn: "Id",
                keyValue: new Guid("00000000-0000-0000-0000-000000000001"),
                column: "CreeLe",
                value: new DateTime(2026, 5, 18, 18, 59, 25, 608, DateTimeKind.Utc).AddTicks(8647));
        }
    }
}
