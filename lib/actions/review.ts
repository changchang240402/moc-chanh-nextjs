'use server';

import { ReviewService } from '@/lib/services/review';
import { CreateReviewInput, UpdateReviewInput, ReviewFilterInput } from '@/lib/validations/review';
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
 * Tạo đánh giá
 */
export async function createReviewAction(input: CreateReviewInput): Promise<ActionResult<any>> {
  try {
    const user = await getCurrentUser();
    if (!user) return { success: false, error: 'Vui lòng đăng nhập' };

    const { review, error } = await ReviewService.createReview(user.id, input);
    if (error) return { success: false, error };

    revalidatePath(`/products/${input.product_id}`);
    revalidatePath('/admin/reviews');
    return { success: true, data: review };
  } catch (err) {
    const errorMessage = err instanceof Error ? err.message : 'Tạo đánh giá thất bại';
    return { success: false, error: errorMessage };
  }
}

/**
 * Cập nhật đánh giá
 */
export async function updateReviewAction(id: string, input: UpdateReviewInput): Promise<ActionResult<any>> {
  try {
    const user = await getCurrentUser();
    if (!user) return { success: false, error: 'Vui lòng đăng nhập' };

    const { review, error } = await ReviewService.updateReview(id, user.id, input);
    if (error) return { success: false, error };

    revalidatePath(`/products/${review?.product_id}`);
    revalidatePath('/admin/reviews');
    return { success: true, data: review };
  } catch (err) {
    const errorMessage = err instanceof Error ? err.message : 'Cập nhật đánh giá thất bại';
    return { success: false, error: errorMessage };
  }
}

/**
 * Xóa đánh giá
 */
export async function deleteReviewAction(id: string, productId: string): Promise<ActionResult<null>> {
  try {
    const user = await getCurrentUser();
    if (!user) return { success: false, error: 'Vui lòng đăng nhập' };

    const { error } = await ReviewService.deleteReview(id, user.id);
    if (error) return { success: false, error };

    revalidatePath(`/products/${productId}`);
    revalidatePath('/admin/reviews');
    return { success: true };
  } catch (err) {
    const errorMessage = err instanceof Error ? err.message : 'Xóa đánh giá thất bại';
    return { success: false, error: errorMessage };
  }
}

/**
 * Lấy danh sách đánh giá của sản phẩm
 */
export async function listProductReviewsAction(productId: string, input?: ReviewFilterInput): Promise<ActionResult<{ reviews: any[]; total: number }>> {
  try {
    const { reviews, total, error } = await ReviewService.listProductReviews(productId, input);
    if (error) return { success: false, error };

    return { success: true, data: { reviews, total } };
  } catch (err) {
    const errorMessage = err instanceof Error ? err.message : 'Lấy danh sách đánh giá thất bại';
    return { success: false, error: errorMessage };
  }
}

/**
 * Lấy danh sách đánh giá của user
 */
export async function listUserReviewsAction(input?: ReviewFilterInput): Promise<ActionResult<{ reviews: any[]; total: number }>> {
  try {
    const user = await getCurrentUser();
    if (!user) return { success: false, error: 'Vui lòng đăng nhập' };

    const { reviews, total, error } = await ReviewService.listUserReviews(user.id, input);
    if (error) return { success: false, error };

    return { success: true, data: { reviews, total } };
  } catch (err) {
    const errorMessage = err instanceof Error ? err.message : 'Lấy danh sách đánh giá thất bại';
    return { success: false, error: errorMessage };
  }
}

/**
 * Lấy thống kê đánh giá
 */
export async function getReviewStatsAction(productId: string): Promise<ActionResult<{ avg: number; counts: Record<number, number> }>> {
  try {
    const { avg, counts, error } = await ReviewService.getReviewStats(productId);
    if (error) return { success: false, error };

    return { success: true, data: { avg, counts } };
  } catch (err) {
    const errorMessage = err instanceof Error ? err.message : 'Lấy thống kê đánh giá thất bại';
    return { success: false, error: errorMessage };
  }
}
