using System;
using System.Collections.Generic;

namespace RetailOrdering.Api.Data.Models;

public partial class cart
{
    public int Id { get; set; }

    public int? UserId { get; set; }

    public DateTime? CreatedAt { get; set; }

    public virtual user? User { get; set; }

    public virtual ICollection<cartitem> cartitems { get; set; } = new List<cartitem>();
}
