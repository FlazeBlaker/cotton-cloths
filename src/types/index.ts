export interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  category: string;
  description: string;
  ageGroup: string;
  featured?: boolean;
  inventory?: number; // Stock count
  discount?: number; // Discount percentage (0-100)
  tag?: 'bestseller' | 'limited' | 'new' | null; // Special tags
  moq?: number; // Minimum Order Quantity for wholesale
}

export interface CartItem {
  product: Product;
  quantity: number;
}
