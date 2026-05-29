import { Database } from '@/lib/database.types';

/**
 * Database types
 */
export type User = Database['public']['Tables']['users']['Row'];
export type Product = Database['public']['Tables']['products']['Row'];
export type Category = Database['public']['Tables']['categories']['Row'];
export type Order = Database['public']['Tables']['orders']['Row'];
export type OrderItem = Database['public']['Tables']['order_items']['Row'];
export type Review = Database['public']['Tables']['reviews']['Row'];
export type Address = Database['public']['Tables']['addresses']['Row'];
export type CartItem = Database['public']['Tables']['cart_items']['Row'];

/**
 * Insert/Update types
 */
export type UserInsert = Database['public']['Tables']['users']['Insert'];
export type ProductInsert = Database['public']['Tables']['products']['Insert'];
export type CategoryInsert = Database['public']['Tables']['categories']['Insert'];
export type OrderInsert = Database['public']['Tables']['orders']['Insert'];
export type OrderItemInsert = Database['public']['Tables']['order_items']['Insert'];
export type ReviewInsert = Database['public']['Tables']['reviews']['Insert'];
export type AddressInsert = Database['public']['Tables']['addresses']['Insert'];
export type CartItemInsert = Database['public']['Tables']['cart_items']['Insert'];

export type UserUpdate = Database['public']['Tables']['users']['Update'];
export type ProductUpdate = Database['public']['Tables']['products']['Update'];
export type CategoryUpdate = Database['public']['Tables']['categories']['Update'];
export type OrderUpdate = Database['public']['Tables']['orders']['Update'];
export type OrderItemUpdate = Database['public']['Tables']['order_items']['Update'];
export type ReviewUpdate = Database['public']['Tables']['reviews']['Update'];
export type AddressUpdate = Database['public']['Tables']['addresses']['Update'];
export type CartItemUpdate = Database['public']['Tables']['cart_items']['Update'];

/**
 * Custom types
 */
export type UserRole = 0 | 1 | 2; // 0: customer, 1: staff, 2: admin
export type OrderStatus = 'pending' | 'confirmed' | 'preparing' | 'shipping' | 'delivered' | 'cancelled';
export type PaymentStatus = 'pending' | 'paid' | 'failed';
export type PaymentMethod = 'cod' | 'bank_transfer' | 'credit_card';

/**
 * Server Action result type
 */
export type ActionResult<T> = {
  success: boolean;
  data?: T;
  error?: string;
};

/**
 * API response type
 */
export type ApiResponse<T> = {
  success: boolean;
  data?: T;
  error?: string;
};

/**
 * Pagination type
 */
export type PaginationParams = {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
};

/**
 * Filter params type
 */
export type FilterParams = {
  search?: string;
  page?: number;
  limit?: number;
  sort?: string;
};

/**
 * Cart extended with product info
 */
export type CartItemWithProduct = CartItem & {
  products: Product | null;
};

/**
 * Order extended with items and address
 */
export type OrderWithDetails = Order & {
  order_items?: (OrderItem & { products: Product | null })[];
  addresses?: Address | null;
  users?: User | null;
};

/**
 * Review extended with user info
 */
export type ReviewWithUser = Review & {
  users?: User | null;
};
