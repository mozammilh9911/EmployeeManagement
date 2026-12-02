
using Microsoft.EntityFrameworkCore;
using UserService.Models;

namespace UserService.Data
{
    public class UserServiceDbContext : DbContext
    {
        public UserServiceDbContext(
            DbContextOptions<UserServiceDbContext> options)
            : base(options)
        {
        }

        public DbSet<UserService.Models.UserService> UserServices { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            modelBuilder.Entity<UserService.Models.UserService>()
                .ToTable("UserService");
        }
    }
}
