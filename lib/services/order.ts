import { CreateOrderSchema, UpdateOrderStatusSchema, UpdatePaymentStatusSchema, OrderFilterSchema, CreateOrderInput, UpdateOrderStatusInput, UpdatePaymentStatusInput, OrderFilterInput } from '@/lib/validations/order';
import { OrderRepository } from '@/lib/repositories/order';
import { OrderItemService } from '@/lib/services/order_item';
import { CartRepository } from '@/lib/repositories/cart';
import { AddressRepository } from '@/lib/repositories/address';
import { ProductRepository } from '@/lib/repositories/product';
import { Database } from '@/lib/database.types';

type Order = Database['public']['Tables']['orders']['Row'];

export class OrderService {
  /**
   * Tạo đơn hàng từ giỏ hàng
   */
  static async createOrder(userId: string, input: CreateOrderInput): Promise<{ order: Order | null; error: string | null }> {
    try {
      // Validate input
      const validated = CreateOrderSchema.parse(input);

      // Check if address belongs to user
      const addressBelongs = await AddressRepository.belongsToUser(validated.address_id, userId);
      if (!addressBelongs) {
        return { order: null, error: 'Địa chỉ không hợp lệ' };
      }

      // Get cart items
      const cartItems = await CartRepository.findByUserIdWithProduct(userId);
      if (cartItems.length === 0) {
        return { order: null, error: 'Giỏ hàng trống' };
      }

      // Check stock and calculate subtotal
      let subtotal = 0;
      for (const cartItem of cartItems) {
        const product = cartItem.products as any;
        if (product.stock_quantity < cartItem.quantity) {
          return { order: null, error: `Sản phẩm ${product.name} không đủ số lượng` };
        }
        const price = product.sale_price || product.price;
        subtotal += price * cartItem.quantity;
      }

      // Create order
      const orderCode = OrderRepository.generateOrderCode();
      const orderData = {
        user_id: userId,
        address_id: validated.address_id,
        order_code: orderCode,
        status: 'pending' as any,
        payment_method: validated.payment_method as any, // Cast to bypass type check
        payment_status: 'pending' as any,
        subtotal,
        discount: validated.discount || 0,
        shipping_fee: validated.shipping_fee || 30000,
        note: validated.note,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      };
      const order = await OrderRepository.createOrder(orderData);

      // Create order items using OrderItemService
      const { orderItems: createdItems, error: orderItemsError } = await OrderItemService.createFromCart(order.id, cartItems);
      if (orderItemsError) {
        return { order: null, error: `Lỗi tạo chi tiết đơn hàng: ${orderItemsError}` };
      }

      // Reduce product stock
      for (const cartItem of cartItems) {
        const product = await ProductRepository.findById(cartItem.product_id);
        if (product) {
          await ProductRepository.update(cartItem.product_id, {
            stock_quantity: product.stock_quantity - cartItem.quantity,
          });
        }
      }

      // Clear cart
      await CartRepository.clearCart(userId);

      return { order, error: null };
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Tạo đơn hàng thất bại';
      return { order: null, error: errorMessage };
    }
  }

  /**
   * Lấy order ID từ order_code
   */
  static async getOrderIdByOrderCode(orderCode: string, userId: string): Promise<{ orderId: string | null; error: string | null }> {
    try {
      const order = await OrderRepository.findByOrderCode(orderCode);
      if (!order) return { orderId: null, error: 'Đơn hàng không tồn tại' };
      
      // Check ownership
      if (order.user_id !== userId) {
        return { orderId: null, error: 'Không có quyền xem đơn hàng này' };
      }

      return { orderId: order.id, error: null };
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Lấy thông tin đơn hàng thất bại';
      return { orderId: null, error: errorMessage };
    }
  }

  /**
   * Lấy chi tiết đơn hàng với order_items và products
   */
  static async getOrderDetail(orderId: string, userId: string): Promise<{ order: any; error: string | null }> {
    try {
      const order = await OrderRepository.findByIdWithItems(orderId);
      if (!order) return { order: null, error: 'Đơn hàng không tồn tại' };

      // Check ownership
      if ((order as any).user_id !== userId) {
        return { order: null, error: 'Không có quyền xem đơn hàng này' };
      }

      return { order, error: null };
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Lấy chi tiết đơn hàng thất bại';
      return { order: null, error: errorMessage };
    }
  }

  /**
   * Danh sách đơn hàng của user
   */
  static async listUserOrders(userId: string, input?: OrderFilterInput): Promise<{ orders: Order[]; total: number; error: string | null }> {
    try {
      const validated = input ? OrderFilterSchema.parse(input) : {};

      const { data, total } = await OrderRepository.findByUserId(userId, {
        page: (validated as any).page,
        limit: (validated as any).limit,
        status: (validated as any).status,
      });

      return { orders: data, total, error: null };
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Lấy danh sách đơn hàng thất bại';
      return { orders: [], total: 0, error: errorMessage };
    }
  }

  /**
   * Lấy đơn hàng của user theo status với phân trang
   */
  static async getUserOrdersByStatus(userId: string, status: string, page: number = 1): Promise<{ orders: Order[]; total: number; totalPages: number; error: string | null }> {
    try {
      const ITEMS_PER_PAGE = 5;
      const { data, total } = await OrderRepository.findByUserIdAndStatus(userId, status, page, ITEMS_PER_PAGE);
      const totalPages = Math.ceil(total / ITEMS_PER_PAGE);

      return { orders: data, total, totalPages, error: null };
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Lấy đơn hàng thất bại';
      return { orders: [], total: 0, totalPages: 0, error: errorMessage };
    }
  }

  /**
   * Lấy tất cả đơn hàng của user, grouped by status với count mỗi status
   */
  static async getUserOrdersGroupedByStatus(userId: string): Promise<{ grouped: Record<string, Order[]>; statusCounts: Record<string, number>; error: string | null }> {
    try {
      const grouped = await OrderRepository.findByUserIdGroupedByStatus(userId);
      
      const statusCounts: Record<string, number> = {
        pending: grouped.pending.length,
        confirmed: grouped.confirmed.length,
        processing: grouped.processing.length,
        shipped: grouped.shipped.length,
        delivered: grouped.delivered.length,
        cancelled: grouped.cancelled.length,
      };

      return { grouped, statusCounts, error: null };
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Lấy đơn hàng thất bại';
      return { grouped: {}, statusCounts: {}, error: errorMessage };
    }
  }

  /**
   * Danh sách tất cả đơn hàng (admin)
   */
  static async listAllOrders(input?: OrderFilterInput): Promise<{ orders: Order[]; total: number; error: string | null }> {
    try {
      const validated = input ? OrderFilterSchema.parse(input) : {};

      const { data, total } = await OrderRepository.findAll({
        page: (validated as any).page,
        limit: (validated as any).limit,
        status: (validated as any).status,
      });

      return { orders: data, total, error: null };
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Lấy danh sách đơn hàng thất bại';
      return { orders: [], total: 0, error: errorMessage };
    }
  }

  /**
   * Cập nhật trạng thái đơn hàng
   */
  static async updateOrderStatus(id: string, input: UpdateOrderStatusInput): Promise<{ order: Order | null; error: string | null }> {
    try {
      const validated = UpdateOrderStatusSchema.parse(input);

      const order = await OrderRepository.updateStatus(id, validated.status);
      return { order, error: null };
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Cập nhật trạng thái đơn hàng thất bại';
      return { order: null, error: errorMessage };
    }
  }

  /**
   * Cập nhật trạng thái thanh toán
   */
  static async updatePaymentStatus(id: string, input: UpdatePaymentStatusInput): Promise<{ order: Order | null; error: string | null }> {
    try {
      const validated = UpdatePaymentStatusSchema.parse(input);

      const order = await OrderRepository.updatePaymentStatus(id, validated.payment_status);
      return { order, error: null };
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Cập nhật trạng thái thanh toán thất bại';
      return { order: null, error: errorMessage };
    }
  }
}
