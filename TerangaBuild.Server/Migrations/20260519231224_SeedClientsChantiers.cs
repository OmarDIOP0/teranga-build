using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

#pragma warning disable CA1814 // Prefer jagged arrays over multidimensional

namespace TerangaBuild.Server.Migrations
{
    /// <inheritdoc />
    public partial class SeedClientsChantiers : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.InsertData(
                table: "Clients",
                columns: new[] { "Id", "Adresse", "Code", "ContactEmail", "ContactFonction", "ContactNom", "ContactPrenom", "ContactTelephone", "CreeLe", "CreePar", "DateModification", "DelaiPaiementJours", "Email", "EntrepriseId", "EstSupprime", "ModifieLe", "ModifiePar", "NINEA", "Notes", "Pays", "PlafondCredit", "RaisonSociale", "SiteWeb", "Statut", "SupprimeLe", "SupprimePar", "Telephone", "TelephoneMobile", "TypeClient", "Ville" },
                values: new object[,]
                {
                    { new Guid("10000000-0000-0000-0000-000000000001"), "Plateau, Rue 10", "CLI-001", null, null, null, null, null, new DateTime(2024, 1, 15, 0, 0, 0, 0, DateTimeKind.Utc), null, null, 30, "contact@mansour-btp.sn", new Guid("00000000-0000-0000-0000-000000000001"), false, null, null, "002345678 2A3", null, "Sénégal", 0m, "Groupe Mansour BTP", null, 0, null, null, "+221 77 234 56 78", null, "Entreprise", "Dakar" },
                    { new Guid("10000000-0000-0000-0000-000000000002"), "Cité Malick Sy", "CLI-002", null, null, null, null, null, new DateTime(2024, 3, 10, 0, 0, 0, 0, DateTimeKind.Utc), null, null, 30, "aminata.diallo@gmail.com", new Guid("00000000-0000-0000-0000-000000000001"), false, null, null, null, null, "Sénégal", 0m, "Aminata Diallo", null, 0, null, null, "+221 76 345 67 89", null, "Particulier", "Thiès" },
                    { new Guid("10000000-0000-0000-0000-000000000003"), null, "CLI-003", null, null, null, null, null, new DateTime(2023, 11, 20, 0, 0, 0, 0, DateTimeKind.Utc), null, null, 30, "contact@habitat.gouv.sn", new Guid("00000000-0000-0000-0000-000000000001"), false, null, null, null, null, "Sénégal", 0m, "Ministère de l'Habitat", null, 0, null, null, "+221 33 823 00 00", null, "Administration", "Dakar" }
                });

            migrationBuilder.UpdateData(
                table: "Entreprises",
                keyColumn: "Id",
                keyValue: new Guid("00000000-0000-0000-0000-000000000001"),
                column: "CreeLe",
                value: new DateTime(2026, 5, 19, 23, 12, 19, 833, DateTimeKind.Utc).AddTicks(1860));

            migrationBuilder.UpdateData(
                table: "Utilisateurs",
                keyColumn: "Id",
                keyValue: new Guid("00000000-0000-0000-0001-000000000001"),
                column: "CreeLe",
                value: new DateTime(2026, 5, 19, 23, 12, 19, 833, DateTimeKind.Utc).AddTicks(2975));

            migrationBuilder.UpdateData(
                table: "Utilisateurs",
                keyColumn: "Id",
                keyValue: new Guid("00000000-0000-0000-0001-000000000002"),
                column: "CreeLe",
                value: new DateTime(2026, 5, 19, 23, 12, 19, 833, DateTimeKind.Utc).AddTicks(3013));

            migrationBuilder.UpdateData(
                table: "Utilisateurs",
                keyColumn: "Id",
                keyValue: new Guid("00000000-0000-0000-0001-000000000003"),
                column: "CreeLe",
                value: new DateTime(2026, 5, 19, 23, 12, 19, 833, DateTimeKind.Utc).AddTicks(3033));

            migrationBuilder.UpdateData(
                table: "Utilisateurs",
                keyColumn: "Id",
                keyValue: new Guid("00000000-0000-0000-0001-000000000004"),
                column: "CreeLe",
                value: new DateTime(2026, 5, 19, 23, 12, 19, 833, DateTimeKind.Utc).AddTicks(3052));

            migrationBuilder.UpdateData(
                table: "Utilisateurs",
                keyColumn: "Id",
                keyValue: new Guid("00000000-0000-0000-0001-000000000005"),
                column: "CreeLe",
                value: new DateTime(2026, 5, 19, 23, 12, 19, 833, DateTimeKind.Utc).AddTicks(3118));

            migrationBuilder.InsertData(
                table: "Chantiers",
                columns: new[] { "Id", "Adresse", "BudgetPrevisionnel", "ChefChantierId", "ClientId", "Code", "ConducteurTravauxId", "CreeLe", "CreePar", "DateDebutPrevue", "DateDebutReelle", "DateFinPrevue", "DateFinReelle", "DateModification", "Description", "DureePrevisionnelleJours", "EntrepriseId", "EstSupprime", "Latitude", "Longitude", "ModifieLe", "ModifiePar", "MontantDepense", "MontantFacture", "Nom", "NombreNiveaux", "Notes", "NumeroMarche", "NumeroPermis", "PourcentageAvancement", "Priorite", "Region", "Statut", "SupprimeLe", "SupprimePar", "SurfacePlancher", "SurfaceTerrain", "Type", "Ville" },
                values: new object[,]
                {
                    { new Guid("20000000-0000-0000-0000-000000000001"), "Route des Almadies, Lot 47", 185000000m, null, new Guid("10000000-0000-0000-0000-000000000001"), "CH-2026-001", null, new DateTime(2025, 8, 1, 0, 0, 0, 0, DateTimeKind.Utc), null, new DateTime(2025, 9, 1, 0, 0, 0, 0, DateTimeKind.Utc), null, new DateTime(2026, 8, 31, 0, 0, 0, 0, DateTimeKind.Utc), null, null, "Construction d'un immeuble R+6 de 24 appartements.", null, new Guid("00000000-0000-0000-0000-000000000001"), false, null, null, null, null, 0m, 0m, "Résidence Les Baobabs", null, null, null, null, 72m, 1, "Dakar", 3, null, null, null, null, 0, "Dakar" },
                    { new Guid("20000000-0000-0000-0000-000000000002"), "Avenue Léopold Sédar Senghor", 320000000m, null, new Guid("10000000-0000-0000-0000-000000000002"), "CH-2026-002", null, new DateTime(2025, 10, 1, 0, 0, 0, 0, DateTimeKind.Utc), null, new DateTime(2025, 11, 15, 0, 0, 0, 0, DateTimeKind.Utc), null, new DateTime(2027, 5, 30, 0, 0, 0, 0, DateTimeKind.Utc), null, null, "Réhabilitation et extension d'un immeuble de bureaux.", null, new Guid("00000000-0000-0000-0000-000000000001"), false, null, null, null, null, 0m, 0m, "Immeuble Commercial Plateau", null, null, null, null, 45m, 1, "Dakar", 3, null, null, null, null, 1, "Dakar" }
                });
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DeleteData(
                table: "Chantiers",
                keyColumn: "Id",
                keyValue: new Guid("20000000-0000-0000-0000-000000000001"));

            migrationBuilder.DeleteData(
                table: "Chantiers",
                keyColumn: "Id",
                keyValue: new Guid("20000000-0000-0000-0000-000000000002"));

            migrationBuilder.DeleteData(
                table: "Clients",
                keyColumn: "Id",
                keyValue: new Guid("10000000-0000-0000-0000-000000000003"));

            migrationBuilder.DeleteData(
                table: "Clients",
                keyColumn: "Id",
                keyValue: new Guid("10000000-0000-0000-0000-000000000001"));

            migrationBuilder.DeleteData(
                table: "Clients",
                keyColumn: "Id",
                keyValue: new Guid("10000000-0000-0000-0000-000000000002"));

            migrationBuilder.UpdateData(
                table: "Entreprises",
                keyColumn: "Id",
                keyValue: new Guid("00000000-0000-0000-0000-000000000001"),
                column: "CreeLe",
                value: new DateTime(2026, 5, 19, 19, 34, 15, 652, DateTimeKind.Utc).AddTicks(677));

            migrationBuilder.UpdateData(
                table: "Utilisateurs",
                keyColumn: "Id",
                keyValue: new Guid("00000000-0000-0000-0001-000000000001"),
                column: "CreeLe",
                value: new DateTime(2026, 5, 19, 19, 34, 15, 652, DateTimeKind.Utc).AddTicks(1380));

            migrationBuilder.UpdateData(
                table: "Utilisateurs",
                keyColumn: "Id",
                keyValue: new Guid("00000000-0000-0000-0001-000000000002"),
                column: "CreeLe",
                value: new DateTime(2026, 5, 19, 19, 34, 15, 652, DateTimeKind.Utc).AddTicks(1403));

            migrationBuilder.UpdateData(
                table: "Utilisateurs",
                keyColumn: "Id",
                keyValue: new Guid("00000000-0000-0000-0001-000000000003"),
                column: "CreeLe",
                value: new DateTime(2026, 5, 19, 19, 34, 15, 652, DateTimeKind.Utc).AddTicks(1420));

            migrationBuilder.UpdateData(
                table: "Utilisateurs",
                keyColumn: "Id",
                keyValue: new Guid("00000000-0000-0000-0001-000000000004"),
                column: "CreeLe",
                value: new DateTime(2026, 5, 19, 19, 34, 15, 652, DateTimeKind.Utc).AddTicks(1433));

            migrationBuilder.UpdateData(
                table: "Utilisateurs",
                keyColumn: "Id",
                keyValue: new Guid("00000000-0000-0000-0001-000000000005"),
                column: "CreeLe",
                value: new DateTime(2026, 5, 19, 19, 34, 15, 652, DateTimeKind.Utc).AddTicks(1477));
        }
    }
}
