import { createClient } from '@/lib/supabase/server';
import { Database } from '@/lib/database.types';

type Review = Database['public']['Tables']['reviews']['Row'];
type InsertReview = Database['public']['Tables']['reviews']['Insert'];
type UpdateReview = Database['public']['Tables']['reviews']['Update'];

export class ReviewRepository {
  /**
   * Tạo đánh giá mới
   */
  static async create(data: InsertReview): Promise<Review> {
    const supabase = await createClient();
    const { data: review, error } = await supabase
      .from('reviews')
      .insert([data])
      .select()
      .single();

    if (error) throw new Error(`Create review failed: ${error.message}`);
    return review;
  }

  /**
   * Lấy đánh giá theo ID
   */
  static async findById(id: string): Promise<Review | null> {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from('reviews')
      .select('*')
      .eq('id', id)
      .single();

    if (error && error.code !== 'PGRST116') throw new Error(`Find review failed: ${error.message}`);
    return data || null;
  }

  /**
   * Lấy đánh giá của user cho sản phẩm
   */
  static async findByProductAndUser(productId: string, userId: string): Promise<Review | null> {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from('reviews')
      .select('*')
      .eq('product_id', productId)
      .eq('user_id', userId)
      .single();

    if (error && error.code !== 'PGRST116') throw new Error(`Find review by product and user failed: ${error.message}`);
    return data || null;
  }

  /**
   * Lấy danh sách đánh giá của sản phẩm
   */
  static async findByProductId(productId: string, params?: {
    page?: number;
    limit?: number;
  }): Promise<{ data: Review[]; total: number }> {
    const supabase = await createClient();
    const page = params?.page || 1;
    const limit = params?.limit || 10;
    const offset = (page - 1) * limit;

    const { data, error, count } = await supabase
      .from('reviews')
      .select('*', { count: 'exact' })
      .eq('product_id', productId)
      .order('created_at', { ascending: false })
      .range(offset, offset + limit - 1);

    if (error) throw new Error(`Find reviews by product failed: ${error.message}`);
    return { data: data || [], total: count || 0 };
  }

  /**
   * Lấy danh sách đánh giá của user
   */
  static async findByUserId(userId: string, params?: {
    page?: number;
    limit?: number;
  }): Promise<{ data: Review[]; total: number }> {
    const supabase = await createClient();
    const page = params?.page || 1;
    const limit = params?.limit || 10;
    const offset = (page - 1) * limit;

    const { data, error, count } = await supabase
      .from('reviews')
      .select('*', { count: 'exact' })
      .eq('user_id', userId)
      .order('created_at', { ascending: false })
      .range(offset, offset + limit - 1);

    if (error) throw new Error(`Find reviews by user failed: ${error.message}`);
    return { data: data || [], total: count || 0 };
  }

  /**
   * Lấy danh sách tất cả đánh giá (admin)
   */
  static async findAll(params?: {
    page?: number;
    limit?: number;
  }): Promise<{ data: Review[]; total: number }> {
    const supabase = await createClient();
    const page = params?.page || 1;
    const limit = params?.limit || 10;
    const offset = (page - 1) * limit;

    const { data, error, count } = await supabase
      .from('reviews')
      .select('*', { count: 'exact' })
      .order('created_at', { ascending: false })
      .range(offset, offset + limit - 1);

    if (error) throw new Error(`Find all reviews failed: ${error.message}`);
    return { data: data || [], total: count || 0 };
  }

  /**
   * Cập nhật đánh giá
   */
  static async update(id: string, data: UpdateReview): Promise<Review> {
    const supabase = await createClient();
    const { data: review, error } = await supabase
      .from('reviews')
      .update(data)
      .eq('id', id)
      .select()
      .single();

    if (error) throw new Error(`Update review failed: ${error.message}`);
    return review;
  }

  /**
   * Xóa đánh giá
   */
  static async delete(id: string): Promise<void> {
    const supabase = await createClient();
    const { error } = await supabase
      .from('reviews')
      .delete()
      .eq('id', id);

    if (error) throw new Error(`Delete review failed: ${error.message}`);
  }

  /**
   * Lấy đánh giá trung bình của sản phẩm
   */
  static async getAverageRating(productId: string): Promise<number> {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from('reviews')
      .select('rating')
      .eq('product_id', productId);

    if (error) throw new Error(`Get average rating failed: ${error.message}`);
    if (!data || data.length === 0) return 0;

    const sum = data.reduce((acc, review) => acc + review.rating, 0);
    return sum / data.length;
  }

  /**
   * Lấy số đánh giá theo sao
   */
  static async getRatingCounts(productId: string): Promise<Record<number, number>> {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from('reviews')
      .select('rating')
      .eq('product_id', productId);

    if (error) throw new Error(`Get rating counts failed: ${error.message}`);

    const counts: Record<number, number> = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
    data?.forEach(review => {
      counts[review.rating]++;
    });
    return counts;
  }
}
