export interface CartItem {
  id: number;
  productId: number;
  productName: string;
  brand: string;
  unitPrice: number;
  quantity: number;
  lineTotal: number;
}

export interface Cart {
  cartId: number;
  userId: number;
  items: CartItem[];
  totalAmount: number;
}
