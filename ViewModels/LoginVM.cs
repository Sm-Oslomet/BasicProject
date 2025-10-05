using System.ComponentModel.DataAnnotations;

namespace BasicProject.ViewModels
{
    public class LoginVM
    {
        [Required(ErrorMessage = "Email is required!")] 
        [EmailAddress(ErrorMessage ="Please enter a valid email address")] 
        public string Email { get; set; }

        [Required(ErrorMessage = "Password is required!")] // Checks that the field is filled
        [DataType(DataType.Password)] // gives us a password field
        public string Password { get; set; }

        [Display(Name = "Remember me?")] // display message
        public bool RememberMe { get; set; }
    }
}


