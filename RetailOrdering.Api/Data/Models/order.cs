using System;
using System.Collections.Generic;

namespace RetailOrdering.Api.Data.Models;

public partial class order
{
    public int Id { get; set; }

    public int? UserId { get; set; }

    public decimal? TotalAmount { get; set; }

    public string? Status { get; set; }

    public DateTime? CreatedAt { get; set; }

    public virtual user? User { get; set; }

    public virtual ICollection<orderitem> orderitems { get; set; } = new List<orderitem>();
}
