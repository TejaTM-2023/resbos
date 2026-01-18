import { MenuItem, InventoryItem, SalesMetric } from './types';

// Replace this URL with your local logo path (e.g., "/logo.png") or hosted URL
export const APP_LOGO = "https://cdn-icons-png.flaticon.com/512/1046/1046857.png";

export const MENU_ITEMS: MenuItem[] = [
  { id: '1', name: 'Paneer Tikka', category: 'Starters', price: 280, isVeg: true, image: 'https://picsum.photos/200/200?random=1' },
  { id: '2', name: 'Chicken Wings', category: 'Starters', price: 350, isVeg: false, image: 'https://picsum.photos/200/200?random=2' },
  { id: '3', name: 'Butter Chicken', category: 'Main Course', price: 450, isVeg: false, image: 'https://picsum.photos/200/200?random=3' },
  { id: '4', name: 'Dal Makhani', category: 'Main Course', price: 320, isVeg: true, image: 'https://picsum.photos/200/200?random=4' },
  { id: '5', name: 'Garlic Naan', category: 'Breads', price: 60, isVeg: true, image: 'https://picsum.photos/200/200?random=5' },
  { id: '6', name: 'Jeera Rice', category: 'Rice', price: 180, isVeg: true, image: 'https://picsum.photos/200/200?random=6' },
  { id: '7', name: 'Veg Biryani', category: 'Rice', price: 290, isVeg: true, image: 'https://picsum.photos/200/200?random=7' },
  { id: '8', name: 'Coca Cola', category: 'Beverages', price: 60, isVeg: true, image: 'https://picsum.photos/200/200?random=8' },
  { id: '9', name: 'Fresh Lime Soda', category: 'Beverages', price: 110, isVeg: true, image: 'https://picsum.photos/200/200?random=9' },
  { id: '10', name: 'Gulab Jamun', category: 'Desserts', price: 120, isVeg: true, image: 'https://picsum.photos/200/200?random=10' },
];

export const INVENTORY_DATA: InventoryItem[] = [
  { id: 'i1', name: 'Chicken Breast', quantity: 45, unit: 'kg', threshold: 10, category: 'Meat', lastUpdated: '2 mins ago' },
  { id: 'i2', name: 'Paneer', quantity: 8, unit: 'kg', threshold: 10, category: 'Dairy', lastUpdated: '1 hour ago' },
  { id: 'i3', name: 'Basmati Rice', quantity: 120, unit: 'kg', threshold: 25, category: 'Grains', lastUpdated: '1 day ago' },
  { id: 'i4', name: 'Tomatoes', quantity: 15, unit: 'kg', threshold: 5, category: 'Vegetables', lastUpdated: '4 hours ago' },
  { id: 'i5', name: 'Cooking Oil', quantity: 80, unit: 'L', threshold: 20, category: 'Pantry', lastUpdated: '2 days ago' },
  { id: 'i6', name: 'Butter', quantity: 2, unit: 'kg', threshold: 5, category: 'Dairy', lastUpdated: '30 mins ago' },
];

export const SALES_DATA: SalesMetric[] = [
  { date: 'Mon', revenue: 12500, orders: 45 },
  { date: 'Tue', revenue: 14200, orders: 52 },
  { date: 'Wed', revenue: 11800, orders: 40 },
  { date: 'Thu', revenue: 15600, orders: 58 },
  { date: 'Fri', revenue: 24500, orders: 85 },
  { date: 'Sat', revenue: 32000, orders: 110 },
  { date: 'Sun', revenue: 29800, orders: 105 },
];

export const CATEGORIES = ['All', 'Starters', 'Main Course', 'Breads', 'Rice', 'Beverages', 'Desserts'];