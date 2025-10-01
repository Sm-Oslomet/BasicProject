using System.ComponentModel.DataAnnotations;

namespace BasicProject.ViewModels
{
    public class VerifyEmailVM
    {
        [Required(ErrorMessage = "Please enter your email")]
        [EmailAddress(ErrorMessage = "Please enter a valid email")]
        public string? Email { get; set; }
    }
}
