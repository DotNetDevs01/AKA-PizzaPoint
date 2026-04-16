using System;
using System.Collections.Generic;

namespace RetailOrdering.Api.Data.Models;

public partial class user
{
    public int Id { get; set; }

    public string? Name { get; set; }

    public string Email { get; set; } = null!;

    public string PasswordHash { get; set; } = null!;

    public int? RoleId { get; set; }

    public DateTime? CreatedAt { get; set; }

    public virtual role? Role { get; set; }

    public virtual cart? cart { get; set; }

    public virtual ICollection<order> orders { get; set; } = new List<order>();
}
