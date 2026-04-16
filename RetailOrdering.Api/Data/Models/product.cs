using System;
using System.Collections.Generic;

namespace RetailOrdering.Api.Data.Models;

public partial class product
{
    public int Id { get; set; }

    public string Name { get; set; } = null!;

    public string? Description { get; set; }

    public decimal Price { get; set; }

    public int? CategoryId { get; set; }

    public string? Brand { get; set; }

    public bool? IsAvailable { get; set; }

    public virtual category? Category { get; set; }

    public virtual ICollection<cartitem> cartitems { get; set; } = new List<cartitem>();

    public virtual inventory? inventory { get; set; }

    public virtual ICollection<orderitem> orderitems { get; set; } = new List<orderitem>();
}
