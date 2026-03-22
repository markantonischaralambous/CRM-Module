//GET
using Microsoft.AspNetCore.Mvc;
using api.Data;

namespace api.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class AccountManagersController : ControllerBase
    {
        private readonly AppDbContext _context;

        public AccountManagersController(AppDbContext context)
        {
            _context = context;
        }

        [HttpGet]
        public IActionResult Get()
        {
            return Ok(_context.AccountManagers.ToList());
        }
    }
}