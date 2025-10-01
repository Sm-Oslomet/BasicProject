
using Microsoft.AspNetCore.Identity;

namespace BasicProject.Models
{
    public class Users : IdentityUser
    {
        public string Fullname { get; set; }
    }
}
