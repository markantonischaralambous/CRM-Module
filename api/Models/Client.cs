using System.ComponentModel.DataAnnotations;

namespace api.Models
{

    //enum
    public enum ClientStatus
    {
        Active,
        Pending,
        Inactive
    }

    public class Client
    {
        public int Id { get; set; }

        [Required]
        public string FullName { get; set; } = string.Empty;

        [Required]
        [EmailAddress]
        public string Email { get; set; } = string.Empty;

        public string? Phone { get; set; }

        [Required]
        public string CompanyName { get; set; } = string.Empty;

        public ClientStatus Status { get; set; } = ClientStatus.Pending;

        public int? AccountManagerId { get; set; }
        //FK
        public AccountManager? AccountManager { get; set; }

        public string? Notes { get; set; }

        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    }
}
