using AgencySite.Models;
using Microsoft.EntityFrameworkCore;

namespace AgencySite.Data;

public class AppDbContext(DbContextOptions<AppDbContext> options) : DbContext(options)
{
    public DbSet<Enquiry> Enquiries => Set<Enquiry>();
}
