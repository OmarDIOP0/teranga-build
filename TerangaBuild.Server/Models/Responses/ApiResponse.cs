namespace TerangaBuild.Server.Models.Responses
{
    public class ApiResponse<T>
    {
        public bool Success { get; set; }
        public string Message { get; set; } = string.Empty;
        public T? Data { get; set; }
        public List<string>? Errors { get; set; }
        public DateTime Timestamp { get; set; } = DateTime.UtcNow;

        public static ApiResponse<T> Ok(T data, string message = "Succès")
            => new() { Success = true, Message = message, Data = data };

        public static ApiResponse<T> Fail(string message, List<string>? errors = null)
            => new() { Success = false, Message = message, Errors = errors };

        public static ApiResponse<T> Created(T data, string message = "Créé avec succès")
            => new() { Success = true, Message = message, Data = data };
    }

    public class AuthResponse
    {
        public bool Success { get; set; }
        public string Token { get; set; } = string.Empty;
        public string RefreshToken { get; set; } = string.Empty;
        public DateTime Expiration { get; set; }
        public UtilisateurInfoResponse Utilisateur { get; set; } = null!;
    }

    public class UtilisateurInfoResponse
    {
        public Guid Id { get; set; }
        public string Nom { get; set; } = string.Empty;
        public string Prenom { get; set; } = string.Empty;
        public string Email { get; set; } = string.Empty;
        public string Role { get; set; } = string.Empty;
        public bool EstActif { get; set; } = true;
        public string? PhotoUrl { get; set; }
        public Guid EntrepriseId { get; set; }
    }

    public class DashboardResponse
    {
        public int TotalChantiers { get; set; }
        public int ChantiersEnCours { get; set; }
        public int ChantiersTermines { get; set; }
        public decimal BudgetTotalChantiers { get; set; }
        public decimal MontantFactureTotalMois { get; set; }
        public decimal MontantRecouvreTotal { get; set; }
        public int TotalClients { get; set; }
        public int TotalEmployes { get; set; }
        public int TotalFournisseurs { get; set; }
        public int DevisEnAttente { get; set; }
        public int FacturesEnRetard { get; set; }
        public int AlertesStock { get; set; }
        public int EquipementsEnMaintenance { get; set; }
        public decimal TresorerieDisponible { get; set; }
        public List<ChantierKpiItem> TopChantiers { get; set; } = new();
        public List<FactureKpiItem> DernièresFactures { get; set; } = new();
    }

    public class ChantierKpiItem
    {
        public Guid Id { get; set; }
        public string Code { get; set; } = string.Empty;
        public string Nom { get; set; } = string.Empty;
        public decimal Avancement { get; set; }
        public string Statut { get; set; } = string.Empty;
    }

    public class FactureKpiItem
    {
        public Guid Id { get; set; }
        public string Numero { get; set; } = string.Empty;
        public string ClientNom { get; set; } = string.Empty;
        public decimal MontantTTC { get; set; }
        public string Statut { get; set; } = string.Empty;
        public DateTime DateEcheance { get; set; }
    }
}
