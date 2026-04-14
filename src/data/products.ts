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

export const products: Product[] = [
  {
    id: 1,
    name: "Soft Cotton Onesie - Blue",
    price: 599,
    image: "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=600&h=800&fit=crop&crop=center",
    category: "Onesies",
    description: "Ultra-soft cotton onesie perfect for newborns. Gentle on sensitive skin.",
    ageGroup: "0-6 months",
    featured: true,
    inventory: 15,
    discount: 0,
    tag: 'bestseller' as const,
    moq: 100
  },
  {
    id: 2,
    name: "Pastel Pink Dress",
    price: 899,
    image: "https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?w=600&h=800&fit=crop&crop=center",
    category: "Dresses",
    description: "Adorable pastel pink dress with delicate embroidery. Perfect for special occasions.",
    ageGroup: "2-4 years",
    featured: true,
    inventory: 8,
    discount: 20,
    tag: 'limited' as const,
    moq: 75
  },
  {
    id: 3,
    name: "Striped Cotton T-Shirt",
    price: 449,
    image: "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=600&h=800&fit=crop&crop=center",
    category: "T-Shirts",
    description: "Classic striped t-shirt made from 100% organic cotton. Comfortable and stylish.",
    ageGroup: "1-3 years",
    featured: true,
    inventory: 25,
    discount: 0,
    tag: null,
    moq: 150
  },
  {
    id: 4,
    name: "Beige Shorts Set",
    price: 749,
    image: "https://images.unsplash.com/photo-1471286174890-9c112ffca5b4?w=600&h=800&fit=crop&crop=center",
    category: "Sets",
    description: "Matching shorts and t-shirt set in soft beige. Perfect for playtime.",
    ageGroup: "2-5 years",
    inventory: 12,
    discount: 15,
    tag: 'bestseller' as const,
    moq: 100
  },
  {
    id: 5,
    name: "Lavender Romper",
    price: 699,
    image: "https://images.unsplash.com/photo-1503944583220-79d8926ad5e2?w=600&h=800&fit=crop&crop=center",
    category: "Rompers",
    description: "Sweet lavender romper with snap buttons. Easy to change and comfortable.",
    ageGroup: "6-12 months",
    inventory: 6,
    discount: 0,
    tag: 'limited' as const,
    moq: 80
  },
  {
    id: 6,
    name: "Mint Green Pajama Set",
    price: 799,
    image: "https://images.unsplash.com/photo-1514090458221-65bb69cf63e6?w=600&h=800&fit=crop&crop=center",
    category: "Sleepwear",
    description: "Cozy pajama set in mint green. Soft cotton for a good night's sleep.",
    ageGroup: "3-6 years",
    featured: true,
    inventory: 18,
    discount: 25,
    tag: null,
    moq: 120
  },
  {
    id: 7,
    name: "Yellow Sunflower Dress",
    price: 949,
    image: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=600&h=800&fit=crop&crop=center",
    category: "Dresses",
    description: "Bright and cheerful sunflower dress. Perfect for summer days.",
    ageGroup: "2-4 years",
    inventory: 4,
    discount: 30,
    tag: 'limited' as const,
    moq: 60
  },
  {
    id: 8,
    name: "Grey Jogger Set",
    price: 899,
    image: "https://images.unsplash.com/photo-1519457431-44ccd64a579b?w=600&h=800&fit=crop&crop=center",
    category: "Sets",
    description: "Comfortable grey jogger set for active kids. Durable and soft.",
    ageGroup: "4-7 years",
    inventory: 20,
    discount: 0,
    tag: 'bestseller' as const,
    moq: 100
  },
  {
    id: 9,
    name: "White Knit Cardigan",
    price: 1099,
    image: "https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?w=600&h=800&fit=crop&crop=center",
    category: "Outerwear",
    description: "Delicate white knit cardigan. Perfect for layering on cool evenings.",
    ageGroup: "2-5 years",
    inventory: 7,
    discount: 10,
    tag: 'new' as const,
    moq: 50
  },
  {
    id: 10,
    name: "Blue Denim Overalls",
    price: 1199,
    image: "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=600&h=800&fit=crop&crop=center",
    category: "Overalls",
    description: "Classic denim overalls with adjustable straps. Durable and trendy.",
    ageGroup: "3-6 years",
    inventory: 3,
    discount: 0,
    tag: 'limited' as const,
    moq: 50
  }
];

export const categories = ["All", "Onesies", "Dresses", "T-Shirts", "Sets", "Rompers", "Sleepwear", "Outerwear", "Overalls"];

export const getFeaturedProducts = (): Product[] => {
  return products.filter(product => product.featured);
};

export const getProductById = (id: number): Product | undefined => {
  return products.find(product => product.id === id);
};

export const getProductsByCategory = (category: string): Product[] => {
  if (category === "All") return products;
  return products.filter(product => product.category === category);
};
