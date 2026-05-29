import { AddToCartSchema, UpdateCartItemSchema, RemoveFromCartSchema, AddToCartInput, UpdateCartItemInput, RemoveFromCartInput } from '@/lib/validations/cart';
import { CartRepository } from '@/lib/repositories/cart';
import { ProductRepository } from '@/lib/repositories/product';
import { Database } from '@/lib/database.types';

type CartItem = Database['public']['Tables']['cart_items']['Row'];

export class CartService {
  /**
   * Thêm sản phẩm vào giỏ
   * - Nếu sản phẩm đã có trong cart: AUTO-INCREMENT quantity
   * - Nếu sản phẩm mới: thêm với quantity từ input
   */
  static async addToCart(userId: string, input: AddToCartInput): Promise<{ item: CartItem | null; error: string | null }> {
    try {
      // Validate input
      const validated = AddToCartSchema.parse(input);

      // Check if product exists
      const product = await ProductRepository.findById(validated.product_id);
      if (!product || !product.is_active) {
        return { item: null, error: 'Sản phẩm không tồn tại hoặc không có sẵn' };
      }

      // Check if product already in cart
      const existingItem = await CartRepository.findByProductId(userId, validated.product_id);
      
      let item: CartItem;
      if (existingItem) {
        // Product already in cart - AUTO-INCREMENT quantity
        const newQuantity = existingItem.quantity + validated.quantity;
        
        // Check if stock is enough for the additional quantity
        if (product.stock_quantity < validated.quantity) {
          return { item: null, error: `Số lượng sản phẩm không đủ. Còn lại: ${product.stock_quantity}` };
        }
        
        // Decrease stock by the additional quantity
        await ProductRepository.decreaseStock(validated.product_id, validated.quantity);
        
        // Update cart with new total quantity
        item = await CartRepository.updateQuantity(userId, validated.product_id, newQuantity);
      } else {
        // New item - check stock
        if (product.stock_quantity < validated.quantity) {
          return { item: null, error: `Số lượng sản phẩm không đủ. Còn lại: ${product.stock_quantity}` };
        }
        
        // Decrease stock by added quantity
        await ProductRepository.decreaseStock(validated.product_id, validated.quantity);
        
        // Add new item to cart
        item = await CartRepository.addItem({
          user_id: userId,
          product_id: validated.product_id,
          quantity: validated.quantity,
          created_at: new Date().toISOString(),
        });
      }

      return { item, error: null };
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Thêm vào giỏ thất bại';
      return { item: null, error: errorMessage };
    }
  }

  /**
   * Cập nhật số lượng
   */
  static async updateCartItem(userId: string, input: UpdateCartItemInput): Promise<{ item: CartItem | null; error: string | null }> {
    try {
      // Validate input
      const validated = UpdateCartItemSchema.parse(input);

      // Get current cart item
      const currentItem = await CartRepository.findByProductId(userId, validated.product_id);
      if (!currentItem) {
        return { item: null, error: 'Sản phẩm không có trong giỏ' };
      }

      // Check if product exists
      const product = await ProductRepository.findById(validated.product_id);
      if (!product || !product.is_active) {
        return { item: null, error: 'Sản phẩm không tồn tại hoặc không có sẵn' };
      }

      // Calculate quantity difference
      const quantityDiff = validated.quantity - currentItem.quantity;

      if (quantityDiff > 0) {
        // User is adding more items - check if stock is enough
        if (product.stock_quantity < quantityDiff) {
          return { item: null, error: 'Số lượng sản phẩm không đủ' };
        }
        // Decrease stock
        await ProductRepository.decreaseStock(validated.product_id, quantityDiff);
      } else if (quantityDiff < 0) {
        // User is reducing items - increase stock
        await ProductRepository.increaseStock(validated.product_id, Math.abs(quantityDiff));
      }

      // Update quantity
      const item = await CartRepository.updateQuantity(userId, validated.product_id, validated.quantity);
      return { item, error: null };
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Cập nhật giỏ thất bại';
      return { item: null, error: errorMessage };
    }
  }

  /**
   * Xóa sản phẩm khỏi giỏ
   */
  static async removeFromCart(userId: string, input: RemoveFromCartInput): Promise<{ error: string | null }> {
    try {
      // Validate input
      const validated = RemoveFromCartSchema.parse(input);

      // Get current cart item to know quantity
      const currentItem = await CartRepository.findByProductId(userId, validated.product_id);
      if (currentItem) {
        // Increase stock when removing from cart
        await ProductRepository.increaseStock(validated.product_id, currentItem.quantity);
      }

      // Remove item
      await CartRepository.removeItem(userId, validated.product_id);
      return { error: null };
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Xóa khỏi giỏ thất bại';
      return { error: errorMessage };
    }
  }

  /**
   * Xóa toàn bộ giỏ hàng
   */
  static async clearCart(userId: string): Promise<{ error: string | null }> {
    try {
      // Get all cart items first to restore stock
      const cartItems = await CartRepository.findByUserId(userId);
      for (const item of cartItems) {
        // Increase stock for each item
        await ProductRepository.increaseStock(item.product_id, item.quantity);
      }

      await CartRepository.clearCart(userId);
      return { error: null };
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Xóa giỏ thất bại';
      return { error: errorMessage };
    }
  }

  /**
   * Lấy giỏ hàng
   */
  static async getCart(userId: string): Promise<{ items: any[]; total: number; count: number; error: string | null }> {
    try {
      const items = await CartRepository.findByUserIdWithProduct(userId);
      const total = await CartRepository.getCartTotal(userId);
      const count = await CartRepository.getCartCount(userId);

      return { items, total, count, error: null };
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Lấy giỏ hàng thất bại';
      return { items: [], total: 0, count: 0, error: errorMessage };
    }
  }
}
