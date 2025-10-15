using System.ComponentModel.DataAnnotations;

namespace BasicProject.ViewModels
{

    // RegisterVM is near identical to LoginVM, with only the addition of "confirm password" since it's a standard for registration forms
    public class RegisterVM
    {
        [Required(ErrorMessage = "Please enter your name!")]
        public string? Name { get; set; }

        [Required(ErrorMessage = "Email required!")]
        [EmailAddress(ErrorMessage = "Please enter a valid email!")]
        public string? Email { get; set; }

        [Required(ErrorMessage = "Password is required!")]
        [DataType(DataType.Password)]
        public string? Password { get; set; }

        [Required(ErrorMessage = "Confirm your password")]
        [DataType(DataType.Password)]
        [Compare("Password", ErrorMessage = "Passwords do not match!")] // we compare to previous "Password" to see if they match
        public string? ConfirmPassword { get; set; }
    }
}