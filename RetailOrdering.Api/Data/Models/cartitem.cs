using System;
using System.Collections.Generic;

namespace RetailOrdering.Api.Data.Models;

public partial class cartitem
{
    public int Id { get; set; }

    public int? CartId { get; set; }

    public int? ProductId { get; set; }

    public int Quantity { get; set; }

    public virtual cart? Cart { get; set; }

    public virtual product? Product { get; set; }
}
