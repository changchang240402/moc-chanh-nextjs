import { createClient } from '@/lib/supabase/server';
import { Database } from '@/lib/database.types';

type Category = Database['public']['Tables']['categories']['Row'];
type InsertCategory = Database['public']['Tables']['categories']['Insert'];
type UpdateCategory = Database['public']['Tables']['categories']['Update'];

export class CategoryRepository {
  /**
   * Tạo danh mục mới
   */
  static async create(data: InsertCategory): Promise<Category> {
    const supabase = await createClient();
    const { data: category, error } = await supabase
      .from('categories')
      .insert([data])
      .select()
      .single();

    if (error) throw new Error(`Create category failed: ${error.message}`);
    return category;
  }

  /**
   * Lấy danh mục theo ID
   */
  static async findById(id: string): Promise<Category | null> {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from('categories')
      .select('*')
      .eq('id', id)
      .single();

    if (error && error.code !== 'PGRST116') throw new Error(`Find category failed: ${error.message}`);
    return data || null;
  }

  /**
   * Lấy danh mục theo slug
   */
  static async findBySlug(slug: string): Promise<Category | null> {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from('categories')
      .select('*')
      .eq('slug', slug)
      .eq('is_active', true)
      .single();

    if (error && error.code !== 'PGRST116') throw new Error(`Find category by slug failed: ${error.message}`);
    return data || null;
  }

  /**
   * Lấy danh sách danh mục
   */
  static async findMany(params?: {
    parent_id?: string | null;
    page?: number;
    limit?: number;
    is_active?: boolean;
  }): Promise<{ data: Category[]; total: number }> {
    const supabase = await createClient();
    const page = params?.page || 1;
    const limit = params?.limit || 20;
    const offset = (page - 1) * limit;

    let query = supabase
      .from('categories')
      .select('*', { count: 'exact' });

    if (params?.is_active !== undefined) {
      query = query.eq('is_active', params.is_active);
    }

    if (params?.parent_id !== undefined) {
      if (params.parent_id === null) {
        query = query.is('parent_id', null);
      } else {
        query = query.eq('parent_id', params.parent_id);
      }
    }

    const { data, error, count } = await query
      .order('sort_order', { ascending: true })
      .range(offset, offset + limit - 1);

    if (error) throw new Error(`Find many categories failed: ${error.message}`);
    return { data: data || [], total: count || 0 };
  }

  /**
   * Cập nhật danh mục
   */
  static async update(id: string, data: UpdateCategory): Promise<Category> {
    const supabase = await createClient();
    const { data: category, error } = await supabase
      .from('categories')
      .update(data)
      .eq('id', id)
      .select()
      .single();

    if (error) throw new Error(`Update category failed: ${error.message}`);
    return category;
  }

  /**
   * Xóa danh mục (soft delete)
   */
  static async delete(id: string): Promise<void> {
    const supabase = await createClient();
    const { error } = await supabase
      .from('categories')
      .update({ is_active: false })
      .eq('id', id);

    if (error) throw new Error(`Delete category failed: ${error.message}`);
  }

  /**
   * Kiểm tra slug đã tồn tại
   */
  static async slugExists(slug: string, excludeId?: string): Promise<boolean> {
    const supabase = await createClient();
    let query = supabase
      .from('categories')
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
   * Lấy danh mục cha của một danh mục
   */
  static async findParent(id: string): Promise<Category | null> {
    const category = await this.findById(id);
    if (!category || !category.parent_id) return null;
    return this.findById(category.parent_id);
  }
}
