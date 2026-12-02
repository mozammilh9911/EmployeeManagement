using System.ComponentModel.DataAnnotations;

namespace EmployeeManagement.API.DTOs
{
    public class UpdateEmployeeDto
    {
        [Required(ErrorMessage = "Employee name is required")]
        public string Name { get; set; } = string.Empty;

        [Required(ErrorMessage = "Email is required")]
        [EmailAddress(ErrorMessage = "Enter a valid email address")]
        public string Email { get; set; } = string.Empty;

        [Required(ErrorMessage = "Department is required")]
        public string Department { get; set; } = string.Empty;

        [Range(0.01, 999999999, ErrorMessage = "Salary must be greater than zero")]
        public decimal Salary { get; set; }
    }
}