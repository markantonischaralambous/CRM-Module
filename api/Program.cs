using api.Data;
using api.Models;
using Microsoft.EntityFrameworkCore;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowAngular", policy =>
    {
        policy.WithOrigins("http://localhost:4200",
                           "https://localhost:4200")
              .AllowAnyMethod()
              .AllowAnyHeader();
    });
});

builder.Services.AddControllers();
//swagger
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseSqlite("Data Source=crm.db"));

var app = builder.Build();

//swagger
app.UseSwagger();
app.UseSwaggerUI();

//seeding
using (var scope = app.Services.CreateScope())
{
    var db = scope.ServiceProvider.GetRequiredService<AppDbContext>();
    if (!db.AccountManagers.Any())
    {
        db.AccountManagers.AddRange(
            new AccountManager { Name = "John Smith", Email = "john@crm.com" },
            new AccountManager { Name = "Jane Doe", Email = "jane@crm.com" },
            new AccountManager { Name = "Mike Johnson", Email = "mike@crm.com" }
        );
        db.SaveChanges();
    }

    if (!db.Clients.Any())
    {
        var manager1 = db.AccountManagers.Skip(0).First();
        var manager2 = db.AccountManagers.Skip(1).First();
        var manager3 = db.AccountManagers.Skip(2).First();

        db.Clients.AddRange(
            new Client { FullName = "Alice Brown", Email = "alice@browncorp.com", Phone = "123-456-7890", CompanyName = "Brown Corp", Status = ClientStatus.Active, AccountManagerId = manager1.Id, Notes = "Key client", CreatedAt = DateTime.UtcNow },
            new Client { FullName = "Bob Wilson", Email = "bob@wilsonstartup.com", Phone = null, CompanyName = "Wilson Startup", Status = ClientStatus.Pending, AccountManagerId = manager2.Id, Notes = null, CreatedAt = DateTime.UtcNow },
            new Client { FullName = "Carol White", Email = "carol@whiteenterprise.com", Phone = "987-654-3210", CompanyName = "White Enterprise", Status = ClientStatus.Inactive, AccountManagerId = manager3.Id, Notes = "Inactive since 2024", CreatedAt = DateTime.UtcNow },
            new Client { FullName = "David Lee", Email = "david@leetech.com", Phone = "555-111-2222", CompanyName = "Lee Tech", Status = ClientStatus.Active, AccountManagerId = manager1.Id, Notes = "Prefers email contact", CreatedAt = DateTime.UtcNow },
            new Client { FullName = "Emma Davis", Email = "emma@davisgroup.com", Phone = "555-333-4444", CompanyName = "Davis Group", Status = ClientStatus.Active, AccountManagerId = manager2.Id, Notes = null, CreatedAt = DateTime.UtcNow },
            new Client { FullName = "Frank Miller", Email = "frank@millerco.com", Phone = null, CompanyName = "Miller Co", Status = ClientStatus.Pending, AccountManagerId = manager3.Id, Notes = "Follow up next month", CreatedAt = DateTime.UtcNow },
            new Client { FullName = "Grace Taylor", Email = "grace@taylorinc.com", Phone = "555-555-6666", CompanyName = "Taylor Inc", Status = ClientStatus.Active, AccountManagerId = manager1.Id, Notes = null, CreatedAt = DateTime.UtcNow },
            new Client { FullName = "Henry Clark", Email = "henry@clarkltd.com", Phone = "555-777-8888", CompanyName = "Clark Ltd", Status = ClientStatus.Inactive, AccountManagerId = null, Notes = "Contract ended", CreatedAt = DateTime.UtcNow },
            new Client { FullName = "Isabella Moore", Email = "isabella@moorepartners.com", Phone = "555-999-0000", CompanyName = "Moore Partners", Status = ClientStatus.Pending, AccountManagerId = manager2.Id, Notes = "New lead", CreatedAt = DateTime.UtcNow },
            new Client { FullName = "James Anderson", Email = "james@andersongroup.com", Phone = null, CompanyName = "Anderson Group", Status = ClientStatus.Active, AccountManagerId = manager3.Id, Notes = "High priority", CreatedAt = DateTime.UtcNow }
        );
        db.SaveChanges();
    }
}

app.UseCors("AllowAngular");
app.MapControllers();
app.Run();