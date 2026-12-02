
using System.ComponentModel.DataAnnotations;

namespace UserService.Models
{
    public class UserService
    {
        [Key]
        public int UserServiceId { get; set; }

        [MaxLength(255)]
        public string? UserEmail { get; set; }

        [MaxLength(20)]
        public string? UserMobile { get; set; }

        [MaxLength(500)]
        public string? UserAddress { get; set; }

        [MaxLength(50)]
        public string? UserMaritalStatus { get; set; }

        public int? UserAge { get; set; }
    }
}
