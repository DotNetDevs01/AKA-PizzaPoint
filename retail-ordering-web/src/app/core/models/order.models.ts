export interface OrderItem {
  productId: number;
  productName: string;
  brand: string;
  quantity: number;
  unitPrice: number;
  lineTotal: number;
}

export interface Order {
  id: number;
  userId: number;
  customerName: string;
  customerEmail: string;
  totalAmount: number;
  status: string;
  createdAtUtc: string;
  items: OrderItem[];
}
