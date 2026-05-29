/**
 * App constants
 */

export const APP_NAME = 'Tự Nhiên Dinh Dưỡng';
export const APP_DESCRIPTION = 'Cửa hàng thực phẩm dinh dưỡng & thức uống chức năng từ thiên nhiên';

/**
 * Default pagination
 */
export const DEFAULT_PAGE = 1;
export const DEFAULT_LIMIT = 12;
export const ADMIN_PAGE_LIMIT = 10;

/**
 * Product categories
 */
export const PRODUCT_CATEGORIES = [
  'Nước uống chức năng',
  'Bột dinh dưỡng',
  'Viên hỗ trợ sức khỏe',
  'Tinh chất thiên nhiên',
];

/**
 * Order statuses
 */
export const ORDER_STATUSES = {
  pending: 'Chờ xác nhận',
  confirmed: 'Đã xác nhận',
  preparing: 'Đang chuẩn bị',
  shipping: 'Đang giao hàng',
  delivered: 'Đã giao hàng',
  cancelled: 'Đã hủy',
} as const;

/**
 * Payment statuses
 */
export const PAYMENT_STATUSES = {
  pending: 'Chưa thanh toán',
  paid: 'Đã thanh toán',
  failed: 'Thanh toán thất bại',
} as const;

/**
 * Payment methods
 */
export const PAYMENT_METHODS = {
  cod: 'Thanh toán khi nhận hàng',
  bank_transfer: 'Chuyển khoản ngân hàng',
  credit_card: 'Thẻ tín dụng',
} as const;

/**
 * User roles
 */
export const USER_ROLES = {
  0: 'Khách hàng',
  1: 'Nhân viên',
  2: 'Quản trị viên',
} as const;

/**
 * Shipping fee
 */
export const SHIPPING_FEE = 30000;

/**
 * Min order value for free shipping
 */
export const FREE_SHIPPING_THRESHOLD = 500000;

/**
 * Discount rules
 */
export const DISCOUNT_RULES = [
  { min: 100000, discount: 5 },    // 5% off for orders >= 100k
  { min: 500000, discount: 10 },   // 10% off for orders >= 500k
  { min: 1000000, discount: 15 },  // 15% off for orders >= 1m
];

/**
 * Image sizes
 */
export const IMAGE_SIZES = {
  thumbnail: 150,
  small: 300,
  medium: 600,
  large: 1200,
} as const;

/**
 * API routes
 */
export const API_ROUTES = {
  products: '/api/products',
  categories: '/api/categories',
  orders: '/api/orders',
  reviews: '/api/reviews',
  cart: '/api/cart',
  auth: '/api/auth',
} as const;

/**
 * Cache durations (in seconds)
 */
export const CACHE_DURATION = {
  short: 60,       // 1 minute
  medium: 300,     // 5 minutes
  long: 3600,      // 1 hour
  veryLong: 86400, // 24 hours
} as const;
