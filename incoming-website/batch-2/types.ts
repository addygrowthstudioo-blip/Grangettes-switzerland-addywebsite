export interface Product {
  id: string;
  variantId?: string;
  name: string;
  brandName: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewsCount: number;
  category: 'skincare' | 'bodycare' | 'sets' | 'sale';
  isNew?: boolean;
  image: string;
  hoverImage: string;
  images?: string[];
  description: string;
  size: string;
  sizes: string[];
  ingredients: string[];
  benefits: string[];
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedSize: string;
}

export interface Testimonial {
  id: string;
  author: string;
  role: string;
  avatar: string;
  text: string;
  rating: number;
  productImage: string;
  productName: string;
  productPrice: number;
}

export interface BlogPost {
  id: string;
  title: string;
  category: string;
  author: string;
  date: string;
  image: string;
  fallbackImage?: string;
  readTime: string;
}
