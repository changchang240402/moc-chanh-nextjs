import { createClient } from '@/lib/supabase/server';
import { Database } from '@/lib/database.types';

type CartItem = Database['public']['Tables']['cart_items']['Row'];
type InsertCartItem = Database['public']['Tables']['cart_items']['Insert'];

export class CartRepository {
  /**
   * Thêm sản phẩm vào giỏ hàng
   */
  static async addItem(data: InsertCartItem): Promise<CartItem> {
    const supabase = await createClient();
    const { data: item, error } = await supabase
      .from('cart_items')
      .insert([data])
      .select()
      .single();

    if (error) throw new Error(`Add cart item failed: ${error.message}`);
    return item;
  }

  /**
   * Lấy giỏ hàng của user
   */
  static async findByUserId(userId: string): Promise<CartItem[]> {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from('cart_items')
      .select('*')
      .eq('user_id', userId);

    if (error) throw new Error(`Get cart items failed: ${error.message}`);
    return data || [];
  }

  /**
   * Lấy chi tiết sản phẩm trong giỏ
   */
  static async findByUserIdWithProduct(userId: string) {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from('cart_items')
      .select(`
        *,
        products (*)
      `)
      .eq('user_id', userId);

    if (error) throw new Error(`Get cart items with product failed: ${error.message}`);
    return data || [];
  }

  /**
   * Cập nhật số lượng
   */
  static async updateQuantity(userId: string, productId: string, quantity: number): Promise<CartItem> {
    const supabase = await createClient();
    const { data: item, error } = await supabase
      .from('cart_items')
      .update({ quantity })
      .eq('user_id', userId)
      .eq('product_id', productId)
      .select()
      .single();

    if (error) throw new Error(`Update cart item quantity failed: ${error.message}`);
    return item;
  }

  /**
   * Xóa sản phẩm khỏi giỏ
   */
  static async removeItem(userId: string, productId: string): Promise<void> {
    const supabase = await createClient();
    const { error } = await supabase
      .from('cart_items')
      .delete()
      .eq('user_id', userId)
      .eq('product_id', productId);

    if (error) throw new Error(`Remove cart item failed: ${error.message}`);
  }

  /**
   * Xóa toàn bộ giỏ hàng
   */
  static async clearCart(userId: string): Promise<void> {
    const supabase = await createClient();
    const { error } = await supabase
      .from('cart_items')
      .delete()
      .eq('user_id', userId);

    if (error) throw new Error(`Clear cart failed: ${error.message}`);
  }

  /**
   * Lấy cart item theo product ID
   */
  static async findByProductId(userId: string, productId: string): Promise<CartItem | null> {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from('cart_items')
      .select('*')
      .eq('user_id', userId)
      .eq('product_id', productId)
      .single();

    if (error && error.code !== 'PGRST116') throw new Error(`Get cart item failed: ${error.message}`);
    return data || null;
  }

  /**
   * Kiểm tra sản phẩm có trong giỏ không
   */
  static async hasProduct(userId: string, productId: string): Promise<boolean> {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from('cart_items')
      .select('id')
      .eq('user_id', userId)
      .eq('product_id', productId)
      .limit(1);

    if (error) throw new Error(`Check cart item failed: ${error.message}`);
    return (data?.length || 0) > 0;
  }

  /**
   * Lấy số lượng sản phẩm trong giỏ
   */
  static async getCartCount(userId: string): Promise<number> {
    const supabase = await createClient();
    const { error, count } = await supabase
      .from('cart_items')
      .select('*', { count: 'exact' })
      .eq('user_id', userId);

    if (error) throw new Error(`Get cart count failed: ${error.message}`);
    return count || 0;
  }

  /**
   * Lấy tổng số sản phẩm
   */
  static async getCartTotal(userId: string): Promise<number> {
    const items = await this.findByUserIdWithProduct(userId);
    return items.reduce((total, item) => {
      const product = item.products as { sale_price?: number; price?: number } | null;
      const price = product?.sale_price || product?.price || 0;
      return total + price * item.quantity;
    }, 0);
  }
}
