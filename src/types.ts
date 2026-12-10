export type ServiceHub = 'flipkart' | 'value365' | 'travel' | 'grocery';

export type Category =
  | 'All'
  | 'Clothes'
  | 'Shoes'
  | 'Mobiles'
  | 'Electronics'
  | 'Home'
  | 'Grocery';

export type ProductCategory = Exclude<Category, 'All'>;

export type BottomTab = 'home' | 'play' | 'categories' | 'account';

export interface ProductColor {
  name: string;
  hex: string;
  accentHex?: string;
}

export interface ProductReview {
  id: string;
  author: string;
  rating: number;
  date: string;
  title: string;
  comment: string;
  verified: boolean;
}

export type SvgArtworkType =
  | 'hoodie'
  | 'court-sneaker'
  | 'trail-boot'
  | 'smartphone'
  | 'gas-stove'
  | 'luggage'
  | 'grocery-pack';

export interface Product {
  id: string;
  name: string;
  brand: string;
  category: ProductCategory;
  subCategory: string;
  hubs: ServiceHub[];
  price: number;
  mrp: number;
  rating: number;
  reviewCount: number;
  kicker?: string;
  codEligible: boolean;
  deliveryDays: number;
  imageUrl?: string;
  svgArtwork?: SvgArtworkType;
  description: string;
  highlights: string[];
  colors: ProductColor[];
  sizes: string[];
  sizeLabel: string;
  specs: Array<{label: string; value: string}>;
  reviews: ProductReview[];
}

export interface CartItem {
  key: string;
  productId: string;
  name: string;
  brand: string;
  category: ProductCategory;
  price: number;
  mrp: number;
  color: ProductColor;
  size: string;
  quantity: number;
  imageUrl?: string;
  svgArtwork?: SvgArtworkType;
}

export interface ShippingAddress {
  fullName: string;
  phone: string;
  street: string;
  city: string;
  pincode: string;
}

export type PaymentMethod = 'cod' | 'upi' | 'card';

export type OrderStatus = 'Confirmed' | 'Packed' | 'Shipped' | 'Delivered' | 'Cancelled';

export interface Order {
  id: string;
  createdAt: string;
  estimatedDelivery: string;
  items: CartItem[];
  subtotal: number;
  discount: number;
  deliveryFee: number;
  total: number;
  couponCode?: string;
  paymentMethod: PaymentMethod;
  address: ShippingAddress;
  status: OrderStatus;
}

export type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'rating-desc';
export type PriceRange = 'all' | 'under-3000' | '3000-10000' | 'above-10000';
