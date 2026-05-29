import { CreateOrderItemSchema, UpdateOrderItemSchema, CreateOrderItemInput, UpdateOrderItemInput } from '@/lib/validations/order_item';
import { OrderItemRepository } from '@/lib/repositories/order_item';
import { Database } from '@/lib/database.types';

type OrderItem = Database['public']['Tables']['order_items']['Row'];
type Product = Database['public']['Tables']['products']['Row'];

interface CartItem {
  product_id: string;
  quantity: number;
  products?: Product | null;
}

interface OrderItemWithProduct extends OrderItem {
  products: Product;
}

export class OrderItemService {
  /**
   * Tạo chi tiết đơn hàng
   */
  static async createOrderItem(input: CreateOrderItemInput): Promise<{ orderItem: OrderItem | null; error: string | null }> {
    try {
      const validated = CreateOrderItemSchema.parse(input);
      const orderItem = await OrderItemRepository.create({
        order_id: validated.order_id,
        product_id: validated.product_id,
        quantity: validated.quantity,
        unit_price: validated.unit_price,
      });
      return { orderItem, error: null };
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Tạo chi tiết đơn hàng thất bại';
      return { orderItem: null, error: errorMessage };
    }
  }

  /**
   * Tạo nhiều chi tiết đơn hàng từ giỏ hàng
   */
  static async createFromCart(orderId: string, cartItems: CartItem[]): Promise<{ orderItems: OrderItem[] | null; error: string | null }> {
    try {
      if (!cartItems || cartItems.length === 0) {
        return { orderItems: null, error: 'Không có sản phẩm trong giỏ hàng' };
      }

      // Chuẩn bị dữ liệu order items từ cart items
      const orderItemsData = cartItems.map(item => {
        const product = item.products || { sale_price: 0, price: 0 };
        return {
          order_id: orderId,
          product_id: item.product_id,
          quantity: item.quantity,
          unit_price: (product as Product).sale_price || (product as Product).price || 0,
        };
      });

      // Validate tất cả items
      for (const itemData of orderItemsData) {
        CreateOrderItemSchema.parse(itemData);
      }

      // Tạo batch
      const orderItems = await OrderItemRepository.createBatch(orderItemsData);
      return { orderItems, error: null };
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Tạo chi tiết đơn hàng thất bại';
      return { orderItems: null, error: errorMessage };
    }
  }

  /**
   * Lấy chi tiết đơn hàng theo ID
   */
  static async getOrderItemById(id: string): Promise<{ orderItem: OrderItem | null; error: string | null }> {
    try {
      const orderItem = await OrderItemRepository.findById(id);
      return { orderItem, error: null };
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Lấy chi tiết đơn hàng thất bại';
      return { orderItem: null, error: errorMessage };
    }
  }

  /**
   * Lấy tất cả chi tiết của một đơn hàng
   */
  static async getOrderItems(orderId: string): Promise<{ orderItems: OrderItemWithProduct[] | null; error: string | null }> {
    try {
      const orderItems = await OrderItemRepository.findByOrderIdWithProduct(orderId);
      return { orderItems, error: null };
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Lấy chi tiết đơn hàng thất bại';
      return { orderItems: null, error: errorMessage };
    }
  }

  /**
   * Cập nhật chi tiết đơn hàng
   */
  static async updateOrderItem(id: string, input: UpdateOrderItemInput): Promise<{ orderItem: OrderItem | null; error: string | null }> {
    try {
      const validated = UpdateOrderItemSchema.parse(input);
      const orderItem = await OrderItemRepository.update(id, {
        quantity: validated.quantity,
      });
      return { orderItem, error: null };
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Cập nhật chi tiết đơn hàng thất bại';
      return { orderItem: null, error: errorMessage };
    }
  }

  /**
   * Xóa chi tiết đơn hàng
   */
  static async deleteOrderItem(id: string): Promise<{ success: boolean; error: string | null }> {
    try {
      await OrderItemRepository.delete(id);
      return { success: true, error: null };
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Xóa chi tiết đơn hàng thất bại';
      return { success: false, error: errorMessage };
    }
  }

  /**
   * Lấy thông tin tóm tắt của chi tiết đơn hàng (tính toán giá trị)
   */
  static async getSummary(orderId: string): Promise<{ summary: { itemCount: number; totalPrice: number; items: Array<{ id: string; productId: string; productName: string; quantity: number; unitPrice: number; totalPrice: number }> } | null; error: string | null }> {
    try {
      const orderItems = await OrderItemRepository.findByOrderIdWithProduct(orderId);
      
      const summary = {
        itemCount: orderItems.length,
        totalPrice: orderItems.reduce((sum, item) => sum + (item.unit_price * item.quantity), 0),
        items: orderItems.map((item: OrderItemWithProduct) => ({
          id: item.id,
          productId: item.product_id,
          productName: item.products?.name || 'Sản phẩm không xác định',
          quantity: item.quantity,
          unitPrice: item.unit_price,
          totalPrice: item.unit_price * item.quantity,
        })),
      };

      return { summary, error: null };
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Lấy tóm tắt chi tiết đơn hàng thất bại';
      return { summary: null, error: errorMessage };
    }
  }

  /**
   * Kiểm tra xem một sản phẩm đã được order chưa
   */
  static async isProductInOrder(orderId: string, productId: string): Promise<boolean> {
    try {
      const orderItems = await OrderItemRepository.findByOrderId(orderId);
      return orderItems.some(item => item.product_id === productId);
    } catch {
      return false;
    }
  }
}
