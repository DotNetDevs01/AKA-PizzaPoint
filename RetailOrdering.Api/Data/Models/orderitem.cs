using System;
using System.Collections.Generic;

namespace RetailOrdering.Api.Data.Models;

public partial class orderitem
{
    public int Id { get; set; }

    public int? OrderId { get; set; }

    public int? ProductId { get; set; }

    public int? Quantity { get; set; }

    public decimal? Price { get; set; }

    public virtual order? Order { get; set; }

    public virtual product? Product { get; set; }
}
