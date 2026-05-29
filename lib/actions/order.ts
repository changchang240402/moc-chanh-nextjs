'use server';

import { OrderService } from '@/lib/services/order';
import { CreateOrderInput, UpdateOrderStatusInput, UpdatePaymentStatusInput, OrderFilterInput } from '@/lib/validations/order';
import { revalidatePath } from 'next/cache';
import { createClient } from '@/lib/supabase/server';

export type ActionResult<T> = {
  success: boolean;
  data?: T;
  error?: string;
};

/**
 * Lấy user hiện tại
 */
async function getCurrentUser() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  return user;
}

/**
 * Tạo đơn hàng
 */
export async function createOrderAction(input: CreateOrderInput): Promise<ActionResult<any>> {
  try {
    const user = await getCurrentUser();
    if (!user) return { success: false, error: 'Vui lòng đăng nhập' };

    const { order, error } = await OrderService.createOrder(user.id, input);
    if (error) return { success: false, error };

    revalidatePath('/orders');
    revalidatePath('/cart');
    return { success: true, data: order };
  } catch (err) {
    const errorMessage = err instanceof Error ? err.message : 'Tạo đơn hàng thất bại';
    return { success: false, error: errorMessage };
  }
}

/**
 * Lấy danh sách đơn hàng của user
 */
export async function listUserOrdersAction(input?: OrderFilterInput): Promise<ActionResult<{ orders: any[]; total: number }>> {
  try {
    const user = await getCurrentUser();
    if (!user) return { success: false, error: 'Vui lòng đăng nhập' };

    const { orders, total, error } = await OrderService.listUserOrders(user.id, input);
    if (error) return { success: false, error };

    return { success: true, data: { orders, total } };
  } catch (err) {
    const errorMessage = err instanceof Error ? err.message : 'Lấy danh sách đơn hàng thất bại';
    return { success: false, error: errorMessage };
  }
}

/**
 * Lấy đơn hàng theo ID (User có thể lấy đơn của mình)
 */
export async function getOrderByIdAction(id: string): Promise<ActionResult<any>> {
  try {
    const user = await getCurrentUser();
    if (!user) return { success: false, error: 'Vui lòng đăng nhập' };

    const { order, error } = await OrderService.getOrderDetail(id, user.id);
    if (error) return { success: false, error };
    if (!order) return { success: false, error: 'Đơn hàng không tồn tại' };

    return { success: true, data: order };
  } catch (err) {
    const errorMessage = err instanceof Error ? err.message : 'Lấy đơn hàng thất bại';
    return { success: false, error: errorMessage };
  }
}

/**
 * Lấy order ID từ order_code
 */
export async function getOrderIdByOrderCodeAction(orderCode: string): Promise<ActionResult<{ orderId: string }>> {
  try {
    const user = await getCurrentUser();
    if (!user) return { success: false, error: 'Vui lòng đăng nhập' };

    const { orderId, error } = await OrderService.getOrderIdByOrderCode(orderCode, user.id);
    if (error) return { success: false, error };
    if (!orderId) return { success: false, error: 'Đơn hàng không tồn tại' };

    return { success: true, data: { orderId } };
  } catch (err) {
    const errorMessage = err instanceof Error ? err.message : 'Lấy thông tin đơn hàng thất bại';
    return { success: false, error: errorMessage };
  }
}

/**
 * Lấy chi tiết đơn hàng với order_items và products
 */
export async function getOrderDetailAction(orderId: string): Promise<ActionResult<any>> {
  try {
    const user = await getCurrentUser();
    if (!user) return { success: false, error: 'Vui lòng đăng nhập' };

    const { order, error } = await OrderService.getOrderDetail(orderId, user.id);
    if (error) return { success: false, error };
    if (!order) return { success: false, error: 'Đơn hàng không tồn tại' };

    return { success: true, data: order };
  } catch (err) {
    const errorMessage = err instanceof Error ? err.message : 'Lấy chi tiết đơn hàng thất bại';
    return { success: false, error: errorMessage };
  }
}

/**
 * Lấy đơn hàng của user theo status với phân trang
 */
export async function getOrdersByStatusAction(status: string, page: number = 1): Promise<ActionResult<{ orders: any[]; total: number; totalPages: number; status: string; currentPage: number }>> {
  try {
    const user = await getCurrentUser();
    if (!user) return { success: false, error: 'Vui lòng đăng nhập' };

    const { orders, total, totalPages, error } = await OrderService.getUserOrdersByStatus(user.id, status, page);
    if (error) return { success: false, error };

    return { success: true, data: { orders, total, totalPages, status, currentPage: page } };
  } catch (err) {
    const errorMessage = err instanceof Error ? err.message : 'Lấy đơn hàng thất bại';
    return { success: false, error: errorMessage };
  }
}

/**
 * Lấy tất cả đơn hàng của user, grouped by status (để hiển thị counts trên timeline)
 */
export async function getOrdersGroupedByStatusAction(): Promise<ActionResult<{ grouped: Record<string, any[]>; statusCounts: Record<string, number> }>> {
  try {
    const user = await getCurrentUser();
    if (!user) return { success: false, error: 'Vui lòng đăng nhập' };

    const { grouped, statusCounts, error } = await OrderService.getUserOrdersGroupedByStatus(user.id);
    if (error) return { success: false, error };

    return { success: true, data: { grouped, statusCounts } };
  } catch (err) {
    const errorMessage = err instanceof Error ? err.message : 'Lấy đơn hàng thất bại';
    return { success: false, error: errorMessage };
  }
}

/**
 */
export async function listAllOrdersAction(input?: OrderFilterInput): Promise<ActionResult<{ orders: any[]; total: number }>> {
  try {
    const { orders, total, error } = await OrderService.listAllOrders(input);
    if (error) return { success: false, error };

    return { success: true, data: { orders, total } };
  } catch (err) {
    const errorMessage = err instanceof Error ? err.message : 'Lấy danh sách đơn hàng thất bại';
    return { success: false, error: errorMessage };
  }
}

/**
 * Cập nhật trạng thái đơn hàng (Admin)
 */
export async function updateOrderStatusAction(id: string, input: UpdateOrderStatusInput): Promise<ActionResult<any>> {
  try {
    const { order, error } = await OrderService.updateOrderStatus(id, input);
    if (error) return { success: false, error };

    revalidatePath('/admin/orders');
    revalidatePath(`/orders/${id}`);
    return { success: true, data: order };
  } catch (err) {
    const errorMessage = err instanceof Error ? err.message : 'Cập nhật trạng thái đơn hàng thất bại';
    return { success: false, error: errorMessage };
  }
}

/**
 * Cập nhật trạng thái thanh toán (Admin)
 */
export async function updatePaymentStatusAction(id: string, input: UpdatePaymentStatusInput): Promise<ActionResult<any>> {
  try {
    const { order, error } = await OrderService.updatePaymentStatus(id, input);
    if (error) return { success: false, error };

    revalidatePath('/admin/orders');
    revalidatePath(`/orders/${id}`);
    return { success: true, data: order };
  } catch (err) {
    const errorMessage = err instanceof Error ? err.message : 'Cập nhật trạng thái thanh toán thất bại';
    return { success: false, error: errorMessage };
  }
}

/**
 * Tạo đơn hàng từ giỏ hàng
 */
export async function createOrderFromCartAction(input: {
  addressId: string;
  paymentMethod: 'cod' | 'bank_transfer' | 'credit_card' | 'momo' | 'vnpay';
  note?: string;
  discount?: number;
  shippingFee?: number;
}): Promise<ActionResult<any>> {
  try {
    const user = await getCurrentUser();
    if (!user) return { success: false, error: 'Vui lòng đăng nhập' };

    // Create order (OrderService will handle cart items automatically)
    const orderInput: CreateOrderInput = {
      address_id: input.addressId,
      payment_method: input.paymentMethod,
      note: input.note || '',
      discount: input.discount || 0,
      shipping_fee: input.shippingFee || 30000,
    };

    const { order, error } = await OrderService.createOrder(user.id, orderInput);
    if (error) return { success: false, error };

    revalidatePath('/orders');
    revalidatePath('/cart');
    revalidatePath('/checkout');
    return { success: true, data: order };
  } catch (err) {
    const errorMessage = err instanceof Error ? err.message : 'Tạo đơn hàng thất bại';
    return { success: false, error: errorMessage };
  }
}
