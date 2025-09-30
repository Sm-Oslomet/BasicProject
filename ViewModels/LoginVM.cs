
smBranch
using System.ComponentModel.DataAnnotations;

namespace BasicProject.ViewModels
{
    public class LoginVM
    {
        //  We use attributes from System.ComponentModel.DataAnnotations in order to validate inputs
        [Required(ErrorMessage = "Email is required!")] // checks that the field is filled
        [EmailAddress(ErrorMessage ="Please enter a valid email address")] // checks that the input matches the form of an email address
        public string Email { get; set; }

        [Required(ErrorMessage = "Password is required!")] // Checks that the field is filled
        [DataType(DataType.Password)] // gives us a password field
        public string Password { get; set; }

        [Display(Name = "Remember me?")] // display message
        public bool RememberMe { get; set; }
    }
}


 main
