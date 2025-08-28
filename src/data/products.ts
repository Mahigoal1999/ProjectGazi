import { Product, Category } from '../types';

export const categories: Category[] = [
  {
    id: 'electronics',
    name: 'Electronics',
    subcategories: ['Smartphones', 'Laptops', 'Headphones', 'Smart Watches']
  },
  {
    id: 'clothing',
    name: 'Clothing',
    subcategories: ['Men\'s Fashion', 'Women\'s Fashion', 'Shoes', 'Accessories']
  },
  {
    id: 'home',
    name: 'Home & Garden',
    subcategories: ['Furniture', 'Decor', 'Kitchen', 'Outdoor']
  },
  {
    id: 'books',
    name: 'Books',
    subcategories: ['Fiction', 'Non-Fiction', 'Educational', 'Children\'s Books']
  },
  {
    id: 'sports',
    name: 'Sports & Outdoors',
    subcategories: ['Fitness', 'Outdoor Sports', 'Team Sports', 'Water Sports']
  }
];

export const products: Product[] = [
  {
    id: 1,
    name: 'Premium Wireless Headphones',
    price: 299,
    originalPrice: 399,
    image: 'https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg?auto=compress&cs=tinysrgb&w=800',
    category: 'Electronics',
    description: 'High-quality wireless headphones with noise cancellation and premium sound quality.',
    rating: 4.8,
    reviews: 1247,
    inStock: true,
    featured: true
  },
  {
    id: 2,
    name: 'Stylish Running Shoes',
    price: 129,
    image: 'https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg?auto=compress&cs=tinysrgb&w=800',
    category: 'Clothing',
    description: 'Comfortable and stylish running shoes perfect for daily workouts and casual wear.',
    rating: 4.6,
    reviews: 892,
    inStock: true,
    featured: true
  },
  {
    id: 3,
    name: 'Modern Office Chair',
    price: 450,
    originalPrice: 599,
    image: 'https://images.pexels.com/photos/586998/pexels-photo-586998.jpeg?auto=compress&cs=tinysrgb&w=800',
    category: 'Home & Garden',
    description: 'Ergonomic office chair with lumbar support and premium materials for all-day comfort.',
    rating: 4.9,
    reviews: 543,
    inStock: true,
    featured: true
  },
  {
    id: 4,
    name: 'Smart Fitness Watch',
    price: 199,
    image: 'https://images.pexels.com/photos/437037/pexels-photo-437037.jpeg?auto=compress&cs=tinysrgb&w=800',
    category: 'Electronics',
    description: 'Advanced fitness tracking with heart rate monitoring and GPS capabilities.',
    rating: 4.5,
    reviews: 1156,
    inStock: true
  },
  {
    id: 5,
    name: 'Designer Backpack',
    price: 89,
    originalPrice: 120,
    image: 'https://images.pexels.com/photos/1545558/pexels-photo-1545558.jpeg?auto=compress&cs=tinysrgb&w=800',
    category: 'Clothing',
    description: 'Stylish and functional backpack perfect for work, travel, or everyday use.',
    rating: 4.4,
    reviews: 324,
    inStock: true
  },
  {
    id: 6,
    name: 'Bestselling Novel',
    price: 24,
    image: 'https://images.pexels.com/photos/1130980/pexels-photo-1130980.jpeg?auto=compress&cs=tinysrgb&w=800',
    category: 'Books',
    description: 'Captivating fiction novel that has topped bestseller lists worldwide.',
    rating: 4.7,
    reviews: 2341,
    inStock: true,
    featured: true
  },
  {
    id: 7,
    name: 'Professional Camera',
    price: 899,
    originalPrice: 1099,
    image: 'https://images.pexels.com/photos/90946/pexels-photo-90946.jpeg?auto=compress&cs=tinysrgb&w=800',
    category: 'Electronics',
    description: 'Professional-grade camera with advanced features for photography enthusiasts.',
    rating: 4.9,
    reviews: 678,
    inStock: true
  },
  {
    id: 8,
    name: 'Yoga Equipment Set',
    price: 75,
    image: 'https://images.pexels.com/photos/3822906/pexels-photo-3822906.jpeg?auto=compress&cs=tinysrgb&w=800',
    category: 'Sports & Outdoors',
    description: 'Complete yoga set including mat, blocks, and strap for your practice.',
    rating: 4.3,
    reviews: 456,
    inStock: true
  }
];