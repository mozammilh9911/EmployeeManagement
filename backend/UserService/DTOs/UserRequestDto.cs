
using System.ComponentModel.DataAnnotations;

namespace UserService.DTOs
{
    public class UserRequestDto
    {
        [EmailAddress(ErrorMessage = "Enter a valid email address")]
        [MaxLength(255)]
        public string? UserEmail { get; set; }

        [MaxLength(20)]
        public string? UserMobile { get; set; }

        [MaxLength(500)]
        public string? UserAddress { get; set; }

        [MaxLength(50)]
        public string? UserMaritalStatus { get; set; }

        [Range(1, 120, ErrorMessage = "Age must be between 1 and 120")]
        public int? UserAge { get; set; }
    }
}
