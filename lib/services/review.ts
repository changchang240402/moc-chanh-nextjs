import { CreateReviewSchema, UpdateReviewSchema, ReviewFilterSchema, CreateReviewInput, UpdateReviewInput, ReviewFilterInput } from '@/lib/validations/review';
import { ReviewRepository } from '@/lib/repositories/review';
import { ProductRepository } from '@/lib/repositories/product';
import { Database } from '@/lib/database.types';

type Review = Database['public']['Tables']['reviews']['Row'];

export class ReviewService {
  /**
   * Tạo đánh giá mới
   */
  static async createReview(userId: string, input: CreateReviewInput): Promise<{ review: Review | null; error: string | null }> {
    try {
      // Validate input
      const validated = CreateReviewSchema.parse(input);

      // Check if product exists
      const product = await ProductRepository.findById(validated.product_id);
      if (!product) {
        return { review: null, error: 'Sản phẩm không tồn tại' };
      }

      // Check if user already reviewed this product
      const existing = await ReviewRepository.findByProductAndUser(validated.product_id, userId);
      if (existing) {
        return { review: null, error: 'Bạn đã đánh giá sản phẩm này rồi' };
      }

      // Create review
      const review = await ReviewRepository.create({
        product_id: validated.product_id,
        user_id: userId,
        rating: validated.rating,
        comment: validated.comment,
        images: validated.images,
        is_verified: false,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      });

      return { review, error: null };
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Tạo đánh giá thất bại';
      return { review: null, error: errorMessage };
    }
  }

  /**
   * Lấy đánh giá theo ID
   */
  static async getReviewById(id: string): Promise<{ review: Review | null; error: string | null }> {
    try {
      const review = await ReviewRepository.findById(id);
      return { review, error: null };
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Lấy đánh giá thất bại';
      return { review: null, error: errorMessage };
    }
  }

  /**
   * Danh sách đánh giá của sản phẩm
   */
  static async listProductReviews(productId: string, input?: ReviewFilterInput): Promise<{ reviews: Review[]; total: number; error: string | null }> {
    try {
      const validated = input ? ReviewFilterSchema.parse(input) : {};

      const { data, total } = await ReviewRepository.findByProductId(productId, {
        page: (validated as any).page,
        limit: (validated as any).limit,
      });

      return { reviews: data, total, error: null };
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Lấy danh sách đánh giá thất bại';
      return { reviews: [], total: 0, error: errorMessage };
    }
  }

  /**
   * Danh sách đánh giá của user
   */
  static async listUserReviews(userId: string, input?: ReviewFilterInput): Promise<{ reviews: Review[]; total: number; error: string | null }> {
    try {
      const validated = input ? ReviewFilterSchema.parse(input) : {};

      const { data, total } = await ReviewRepository.findByUserId(userId, {
        page: (validated as any).page,
        limit: (validated as any).limit,
      });

      return { reviews: data, total, error: null };
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Lấy danh sách đánh giá thất bại';
      return { reviews: [], total: 0, error: errorMessage };
    }
  }

  /**
   * Cập nhật đánh giá
   */
  static async updateReview(id: string, userId: string, input: UpdateReviewInput): Promise<{ review: Review | null; error: string | null }> {
    try {
      // Validate input
      const validated = UpdateReviewSchema.parse(input);

      // Get review
      const review = await ReviewRepository.findById(id);
      if (!review) {
        return { review: null, error: 'Đánh giá không tồn tại' };
      }

      // Check ownership
      if (review.user_id !== userId) {
        return { review: null, error: 'Bạn không có quyền chỉnh sửa đánh giá này' };
      }

      // Update review
      const updated = await ReviewRepository.update(id, {
        ...validated,
        updated_at: new Date().toISOString(),
      });

      return { review: updated, error: null };
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Cập nhật đánh giá thất bại';
      return { review: null, error: errorMessage };
    }
  }

  /**
   * Xóa đánh giá
   */
  static async deleteReview(id: string, userId: string): Promise<{ error: string | null }> {
    try {
      // Get review
      const review = await ReviewRepository.findById(id);
      if (!review) {
        return { error: 'Đánh giá không tồn tại' };
      }

      // Check ownership
      if (review.user_id !== userId) {
        return { error: 'Bạn không có quyền xóa đánh giá này' };
      }

      // Delete review
      await ReviewRepository.delete(id);
      return { error: null };
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Xóa đánh giá thất bại';
      return { error: errorMessage };
    }
  }

  /**
   * Lấy thống kê đánh giá
   */
  static async getReviewStats(productId: string): Promise<{ avg: number; counts: Record<number, number>; error: string | null }> {
    try {
      const avg = await ReviewRepository.getAverageRating(productId);
      const counts = await ReviewRepository.getRatingCounts(productId);
      return { avg, counts, error: null };
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Lấy thống kê đánh giá thất bại';
      return { avg: 0, counts: {}, error: errorMessage };
    }
  }
}
