using System.ComponentModel.DataAnnotations;

namespace BasicProject.ViewModels
{
    public class ChangePasswordVM
    {
        [Required(ErrorMessage = "Please enter your email")]
        [EmailAddress(ErrorMessage = "Please enter a valid email")]
        public string? Email { get; set; }

        [Required(ErrorMessage = "Enter your new password!")]
        [DataType(DataType.Password)]
        public string? NewPassword { get; set; }

        [Required(ErrorMessage = "Please confirm password")]
        [DataType(DataType.Password)]
        [Compare("NewPassword", ErrorMessage = "Password does not match")]
        public string? ConfirmPassword { get; set; }
        
        // Can add a "old password" in the future, to make sure a user can't change someoen's password just with their emial
    }
}
