import { createClient } from '@/lib/supabase/server';
import { Database } from '@/lib/database.types';

type Product = Database['public']['Tables']['products']['Row'];
type InsertProduct = Database['public']['Tables']['products']['Insert'];
type UpdateProduct = Database['public']['Tables']['products']['Update'];

type ProductWithReviews = Product & {
  category_name?: string;
  rating?: number;
  reviewCount?: number;
};

// Helper function to calculate rating stats
async function getProductReviewStats(
  supabase: any,
  productId: string
): Promise<{ rating: number; reviewCount: number }> {
  const { data: reviews, error } = await supabase
    .from('reviews')
    .select('rating')
    .eq('product_id', productId);

  if (error || !reviews || reviews.length === 0) {
    return { rating: 0, reviewCount: 0 };
  }

  const totalRating = reviews.reduce((sum: number, r: any) => sum + r.rating, 0);
  const averageRating = totalRating / reviews.length;

  return {
    rating: Math.round(averageRating * 10) / 10,
    reviewCount: reviews.length,
  };
}

export class ProductRepository {
  /**
   * Tạo sản phẩm mới
   */
  static async create(data: InsertProduct): Promise<Product> {
    const supabase = await createClient();
    const { data: product, error } = await supabase
      .from('products')
      .insert([data])
      .select()
      .single();

    if (error) throw new Error(`Create product failed: ${error.message}`);
    return product;
  }

  /**
   * Lấy sản phẩm theo ID
   */
  static async findById(id: string): Promise<ProductWithReviews | null> {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from('products')
      .select('*, categories(name)')
      .eq('id', id)
      .single();

    if (error && error.code !== 'PGRST116') throw new Error(`Find product failed: ${error.message}`);
    if (!data) return null;

    const { rating, reviewCount } = await getProductReviewStats(supabase, id);
    
    return {
      ...data,
      category_name: data.categories?.name || null,
      rating,
      reviewCount,
    };
  }

  /**
   * Lấy sản phẩm theo slug
   */
  static async findBySlug(slug: string): Promise<ProductWithReviews | null> {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from('products')
      .select('*, categories(name)')
      .eq('slug', slug)
      .eq('is_active', true)
      .single();

    if (error && error.code !== 'PGRST116') throw new Error(`Find product by slug failed: ${error.message}`);
    if (!data) return null;

    const { rating, reviewCount } = await getProductReviewStats(supabase, data.id);
    
    return {
      ...data,
      category_name: data.categories?.name || null,
      rating,
      reviewCount,
    };
  }

  /**
   * Lấy danh sách sản phẩm với filter
   */
  static async findMany(params: {
    category_id?: string;
    search?: string;
    page?: number;
    limit?: number;
    is_active?: boolean;
  }): Promise<{ data: ProductWithReviews[]; total: number }> {
    const supabase = await createClient();
    const page = params.page || 1;
    const limit = params.limit || 12;
    const offset = (page - 1) * limit;

    let query = supabase
      .from('products')
      .select('*, categories(name)', { count: 'exact' });

    if (params.is_active !== undefined) {
      query = query.eq('is_active', params.is_active);
    }

    if (params.category_id) {
      query = query.eq('category_id', params.category_id);
    }

    if (params.search) {
      query = query.or(`name.ilike.%${params.search}%,description.ilike.%${params.search}%`);
    }

    const { data, error, count } = await query
      .range(offset, offset + limit - 1)
      .order('created_at', { ascending: false });

    if (error) throw new Error(`Find many products failed: ${error.message}`);
    
    // Map the response to include category_name and review stats
    const mappedData = await Promise.all(
      (data || []).map(async (product: any) => {
        const { rating, reviewCount } = await getProductReviewStats(supabase, product.id);
        return {
          ...product,
          category_name: product.categories?.name || null,
          rating,
          reviewCount,
        };
      })
    );

    return { data: mappedData, total: count || 0 };
  }

  /**
   * Cập nhật sản phẩm
   */
  static async update(id: string, data: UpdateProduct): Promise<Product> {
    const supabase = await createClient();
    const { data: product, error } = await supabase
      .from('products')
      .update(data)
      .eq('id', id)
      .select()
      .single();

    if (error) throw new Error(`Update product failed: ${error.message}`);
    return product;
  }

  /**
   * Xóa sản phẩm (soft delete)
   */
  static async delete(id: string): Promise<void> {
    const supabase = await createClient();
    const { error } = await supabase
      .from('products')
      .update({ is_active: false })
      .eq('id', id);

    if (error) throw new Error(`Delete product failed: ${error.message}`);
  }

  /**
   * Kiểm tra slug đã tồn tại
   */
  static async slugExists(slug: string, excludeId?: string): Promise<boolean> {
    const supabase = await createClient();
    let query = supabase
      .from('products')
      .select('id')
      .eq('slug', slug);

    if (excludeId) {
      query = query.neq('id', excludeId);
    }

    const { data, error } = await query.limit(1);
    if (error) throw new Error(`Check slug failed: ${error.message}`);
    return (data?.length || 0) > 0;
  }

  /**
   * Giảm số lượng stock
   */
  static async decreaseStock(id: string, quantity: number): Promise<void> {
    const supabase = await createClient();
    
    // Get current stock
    const { data: product, error: getError } = await supabase
      .from('products')
      .select('stock_quantity')
      .eq('id', id)
      .single();

    if (getError) throw new Error(`Get product failed: ${getError.message}`);
    
    const newStock = Math.max(0, (product?.stock_quantity || 0) - quantity);
    
    const { error } = await supabase
      .from('products')
      .update({ stock_quantity: newStock })
      .eq('id', id);

    if (error) throw new Error(`Decrease stock failed: ${error.message}`);
  }

  /**
   * Tăng số lượng stock
   */
  static async increaseStock(id: string, quantity: number): Promise<void> {
    const supabase = await createClient();
    
    // Get current stock
    const { data: product, error: getError } = await supabase
      .from('products')
      .select('stock_quantity')
      .eq('id', id)
      .single();

    if (getError) throw new Error(`Get product failed: ${getError.message}`);
    
    const newStock = (product?.stock_quantity || 0) + quantity;
    
    const { error } = await supabase
      .from('products')
      .update({ stock_quantity: newStock })
      .eq('id', id);

    if (error) throw new Error(`Increase stock failed: ${error.message}`);
  }
}
