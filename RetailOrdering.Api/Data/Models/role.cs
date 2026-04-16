using System;
using System.Collections.Generic;

namespace RetailOrdering.Api.Data.Models;

public partial class role
{
    public int Id { get; set; }

    public string Name { get; set; } = null!;

    public virtual ICollection<user> users { get; set; } = new List<user>();
}
