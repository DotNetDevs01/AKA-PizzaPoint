using System;
using System.Collections.Generic;

namespace RetailOrdering.Api.Data.Models;

public partial class category
{
    public int Id { get; set; }

    public string Name { get; set; } = null!;

    public virtual ICollection<product> products { get; set; } = new List<product>();
}
