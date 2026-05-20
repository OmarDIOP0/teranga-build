using System.ComponentModel.DataAnnotations;

namespace TerangaBuild.Server.Models.Entities.Base
{
    public interface IAuditable
    {
        DateTime CreeLe { get; set; }
        string? CreePar { get; set; }
        DateTime? ModifieLe { get; set; }
        string? ModifiePar { get; set; }
    }

    public interface ISoftDelete
    {
        bool EstSupprime { get; set; }
        DateTime? SupprimeLe { get; set; }
        string? SupprimePar { get; set; }
    }

    public interface ITenantEntity
    {
        Guid EntrepriseId { get; set; }
    }
    public abstract class BaseEntity : IAuditable, ISoftDelete
    {
        [Key]
        public Guid Id { get; set; } = Guid.NewGuid();

        // Audit
        public DateTime CreeLe { get; set; } = DateTime.UtcNow;
        public string? CreePar { get; set; }
        public DateTime? ModifieLe { get; set; }
        public string? ModifiePar { get; set; }

        // Soft Delete
        public bool EstSupprime { get; set; } = false;
        public DateTime? SupprimeLe { get; set; }
        public string? SupprimePar { get; set; }

        // Concurrency
        [Timestamp]
        public byte[]? RowVersion { get; set; }
    }

    // Multi-tenant base
    public abstract class TenantEntity : BaseEntity, ITenantEntity
    {
        public Guid EntrepriseId { get; set; }
        public virtual Entreprise Entreprise { get; set; } = null!;
    }
}
