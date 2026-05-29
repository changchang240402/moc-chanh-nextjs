'use server';

import { OrderItemService } from '@/lib/services/order_item';
import { CreateOrderItemInput, UpdateOrderItemInput } from '@/lib/validations/order_item';
import { createClient } from '@/lib/supabase/server';
import { Database } from '@/lib/database.types';

type OrderItem = Database['public']['Tables']['order_items']['Row'];
type Product = Database['public']['Tables']['products']['Row'];

interface OrderItemWithProduct extends OrderItem {
  products: Product;
}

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
 * Tạo chi tiết đơn hàng
 */
export async function createOrderItemAction(input: CreateOrderItemInput): Promise<ActionResult<OrderItem | null>> {
  try {
    const user = await getCurrentUser();
    if (!user) return { success: false, error: 'Vui lòng đăng nhập' };

    const { orderItem, error } = await OrderItemService.createOrderItem(input);
    if (error) return { success: false, error };

    return { success: true, data: orderItem };
  } catch (err) {
    const errorMessage = err instanceof Error ? err.message : 'Tạo chi tiết đơn hàng thất bại';
    return { success: false, error: errorMessage };
  }
}

/**
 * Lấy chi tiết đơn hàng theo ID
 */
export async function getOrderItemAction(id: string): Promise<ActionResult<OrderItem | null>> {
  try {
    const user = await getCurrentUser();
    if (!user) return { success: false, error: 'Vui lòng đăng nhập' };

    const { orderItem, error } = await OrderItemService.getOrderItemById(id);
    if (error) return { success: false, error };

    return { success: true, data: orderItem };
  } catch (err) {
    const errorMessage = err instanceof Error ? err.message : 'Lấy chi tiết đơn hàng thất bại';
    return { success: false, error: errorMessage };
  }
}

/**
 * Lấy tất cả chi tiết của một đơn hàng
 */
export async function listOrderItemsAction(orderId: string): Promise<ActionResult<OrderItemWithProduct[] | null>> {
  try {
    const user = await getCurrentUser();
    if (!user) return { success: false, error: 'Vui lòng đăng nhập' };

    const { orderItems, error } = await OrderItemService.getOrderItems(orderId);
    if (error) return { success: false, error };

    return { success: true, data: orderItems || [] };
  } catch (err) {
    const errorMessage = err instanceof Error ? err.message : 'Lấy chi tiết đơn hàng thất bại';
    return { success: false, error: errorMessage };
  }
}

/**
 * Cập nhật chi tiết đơn hàng
 */
export async function updateOrderItemAction(id: string, input: UpdateOrderItemInput): Promise<ActionResult<OrderItem | null>> {
  try {
    const user = await getCurrentUser();
    if (!user) return { success: false, error: 'Vui lòng đăng nhập' };

    const { orderItem, error } = await OrderItemService.updateOrderItem(id, input);
    if (error) return { success: false, error };

    return { success: true, data: orderItem };
  } catch (err) {
    const errorMessage = err instanceof Error ? err.message : 'Cập nhật chi tiết đơn hàng thất bại';
    return { success: false, error: errorMessage };
  }
}

/**
 * Xóa chi tiết đơn hàng
 */
export async function deleteOrderItemAction(id: string): Promise<ActionResult<null>> {
  try {
    const user = await getCurrentUser();
    if (!user) return { success: false, error: 'Vui lòng đăng nhập' };

    const { success, error } = await OrderItemService.deleteOrderItem(id);
    if (error) return { success: false, error };

    return { success };
  } catch (err) {
    const errorMessage = err instanceof Error ? err.message : 'Xóa chi tiết đơn hàng thất bại';
    return { success: false, error: errorMessage };
  }
}

/**
 * Lấy thông tin tóm tắt chi tiết đơn hàng
 */
export async function getOrderItemsSummaryAction(orderId: string): Promise<ActionResult<{ itemCount: number; totalPrice: number; items: Array<{ id: string; productId: string; productName: string; quantity: number; unitPrice: number; totalPrice: number }> } | null>> {
  try {
    const user = await getCurrentUser();
    if (!user) return { success: false, error: 'Vui lòng đăng nhập' };

    const { summary, error } = await OrderItemService.getSummary(orderId);
    if (error) return { success: false, error };

    return { success: true, data: summary };
  } catch (err) {
    const errorMessage = err instanceof Error ? err.message : 'Lấy tóm tắt chi tiết đơn hàng thất bại';
    return { success: false, error: errorMessage };
  }
}
