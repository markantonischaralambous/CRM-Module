//full CRUD
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using api.Data;
using api.Models;

namespace api.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class ClientsController : ControllerBase
    {
        private readonly AppDbContext _context;

        public ClientsController(AppDbContext context)
        {
            _context = context;
        }

        // GET api/clients
        [HttpGet]
        public IActionResult GetAll()
        {
            var clients = _context.Clients
                .Include(c => c.AccountManager)
                .ToList();
            return Ok(clients);
        }

        // GET api/clients/1
        [HttpGet("{id}")]
        public IActionResult GetById(int id)
        {
            var client = _context.Clients
                .Include(c => c.AccountManager)
                .FirstOrDefault(c => c.Id == id);

            if (client == null)
                return NotFound();

            return Ok(client);
        }

        // POST api/clients
        [HttpPost]
        public IActionResult Create(Client client)
        {
            client.CreatedAt = DateTime.UtcNow;
            _context.Clients.Add(client);
            _context.SaveChanges();
            return CreatedAtAction(nameof(GetById), new { id = client.Id }, client);
        }

        // PUT api/clients/1
        [HttpPut("{id}")]
        public IActionResult Update(int id, Client client)
        {
            if (id != client.Id)
                return BadRequest();

            var existing = _context.Clients.Find(id);
            if (existing == null)
                return NotFound();

            existing.FullName = client.FullName;
            existing.Email = client.Email;
            existing.Phone = client.Phone;
            existing.CompanyName = client.CompanyName;
            existing.Status = client.Status;
            existing.AccountManagerId = client.AccountManagerId;
            existing.Notes = client.Notes;

            _context.SaveChanges();

            var updated = _context.Clients
                .Include(c => c.AccountManager)
                .FirstOrDefault(c => c.Id == id);

            return Ok(existing);
        }

        // DELETE api/clients/1
        [HttpDelete("{id}")]
        public IActionResult Delete(int id)
        {
            var client = _context.Clients.Find(id);
            if (client == null)
                return NotFound();

            _context.Clients.Remove(client);
            _context.SaveChanges();
            return NoContent();
        }
    }
}