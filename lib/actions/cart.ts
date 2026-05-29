'use server';

import { CartService } from '@/lib/services/cart';
import { AddToCartInput, UpdateCartItemInput, RemoveFromCartInput } from '@/lib/validations/cart';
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
 * Thêm vào giỏ hàng
 */
export async function addToCartAction(input: AddToCartInput): Promise<ActionResult<any>> {
  try {
    const user = await getCurrentUser();
    if (!user) return { success: false, error: 'Vui lòng đăng nhập' };

    const { item, error } = await CartService.addToCart(user.id, input);
    if (error) return { success: false, error };

    // No revalidatePath - client components handle their own refresh
    return { success: true, data: item };
  } catch (err) {
    const errorMessage = err instanceof Error ? err.message : 'Thêm vào giỏ thất bại';
    return { success: false, error: errorMessage };
  }
}

/**
 * Cập nhật số lượng
 */
export async function updateCartItemAction(input: UpdateCartItemInput): Promise<ActionResult<any>> {
  try {
    const user = await getCurrentUser();
    if (!user) return { success: false, error: 'Vui lòng đăng nhập' };

    const { item, error } = await CartService.updateCartItem(user.id, input);
    if (error) return { success: false, error };

    // No revalidatePath - client components handle their own refresh
    return { success: true, data: item };
  } catch (err) {
    const errorMessage = err instanceof Error ? err.message : 'Cập nhật giỏ thất bại';
    return { success: false, error: errorMessage };
  }
}

/**
 * Xóa khỏi giỏ hàng
 */
export async function removeFromCartAction(input: RemoveFromCartInput): Promise<ActionResult<null>> {
  try {
    const user = await getCurrentUser();
    if (!user) return { success: false, error: 'Vui lòng đăng nhập' };

    const { error } = await CartService.removeFromCart(user.id, input);
    if (error) return { success: false, error };

    // No revalidatePath - client components handle their own refresh
    return { success: true };
  } catch (err) {
    const errorMessage = err instanceof Error ? err.message : 'Xóa khỏi giỏ thất bại';
    return { success: false, error: errorMessage };
  }
}

/**
 * Xóa toàn bộ giỏ hàng
 */
export async function clearCartAction(): Promise<ActionResult<null>> {
  try {
    const user = await getCurrentUser();
    if (!user) return { success: false, error: 'Vui lòng đăng nhập' };

    const { error } = await CartService.clearCart(user.id);
    if (error) return { success: false, error };

    // No revalidatePath - client components handle their own refresh
    return { success: true };
  } catch (err) {
    const errorMessage = err instanceof Error ? err.message : 'Xóa giỏ thất bại';
    return { success: false, error: errorMessage };
  }
}

/**
 * Lấy giỏ hàng
 */
export async function getCartAction(): Promise<ActionResult<{ items: any[]; total: number; count: number }>> {
  try {
    const user = await getCurrentUser();
    if (!user) return { success: false, error: 'Vui lòng đăng nhập' };

    const { items, total, count, error } = await CartService.getCart(user.id);
    if (error) return { success: false, error };

    return { success: true, data: { items, total, count } };
  } catch (err) {
    const errorMessage = err instanceof Error ? err.message : 'Lấy giỏ hàng thất bại';
    return { success: false, error: errorMessage };
  }
}

/**
 * Lấy giỏ hàng với chi tiết sản phẩm (dùng cho checkout)
 */
export async function getCartWithProductsAction(): Promise<ActionResult<{ items: any[]; subtotal: number; count: number }>> {
  try {
    const user = await getCurrentUser();
    if (!user) return { success: false, error: 'Vui lòng đăng nhập' };

    const { items, total, count, error } = await CartService.getCart(user.id);
    if (error) return { success: false, error };

    return { success: true, data: { items, subtotal: total, count } };
  } catch (err) {
    const errorMessage = err instanceof Error ? err.message : 'Lấy giỏ hàng thất bại';
    return { success: false, error: errorMessage };
  }
}
