export interface Category {
  id: number;
  name: string;
}

export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  brand: string;
  isAvailable: boolean;
  categoryId: number | null;
  categoryName: string;
  availableQuantity: number;
}
