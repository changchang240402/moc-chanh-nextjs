import { createClient } from '@/lib/supabase/server';
import { Database } from '@/lib/database.types';

type OrderItem = Database['public']['Tables']['order_items']['Row'];
type InsertOrderItem = Database['public']['Tables']['order_items']['Insert'];
type UpdateOrderItem = Database['public']['Tables']['order_items']['Update'];
type Product = Database['public']['Tables']['products']['Row'];

export class OrderItemRepository {
  /**
   * Tạo chi tiết đơn hàng
   */
  static async create(data: InsertOrderItem): Promise<OrderItem> {
    const supabase = await createClient();
    const { data: orderItem, error } = await supabase
      .from('order_items')
      .insert([data])
      .select()
      .single();

    if (error) throw new Error(`Create order item failed: ${error.message}`);
    return orderItem;
  }

  /**
   * Tạo nhiều chi tiết đơn hàng
   */
  static async createBatch(items: InsertOrderItem[]): Promise<OrderItem[]> {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from('order_items')
      .insert(items)
      .select();

    if (error) throw new Error(`Create batch order items failed: ${error.message}`);
    return data || [];
  }

  /**
   * Lấy chi tiết đơn hàng theo ID
   */
  static async findById(id: string): Promise<OrderItem | null> {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from('order_items')
      .select('*')
      .eq('id', id)
      .single();

    if (error && error.code !== 'PGRST116') {
      throw new Error(`Find order item failed: ${error.message}`);
    }
    return data || null;
  }

  /**
   * Lấy tất cả chi tiết của một đơn hàng
   */
  static async findByOrderId(orderId: string): Promise<OrderItem[]> {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from('order_items')
      .select('*')
      .eq('order_id', orderId)
      .order('created_at', { ascending: true });

    if (error) throw new Error(`Find order items by order failed: ${error.message}`);
    return data || [];
  }

  /**
   * Lấy chi tiết đơn hàng với thông tin sản phẩm
   */
  static async findByOrderIdWithProduct(orderId: string): Promise<(OrderItem & { products: Product })[]> {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from('order_items')
      .select(`
        *,
        products (
          id,
          name,
          slug,
          price,
          sale_price,
          images,
          benefits,
          stock_quantity
        )
      `)
      .eq('order_id', orderId)
      .order('created_at', { ascending: true });

    if (error) throw new Error(`Find order items with product failed: ${error.message}`);
    return data || [];
  }

  /**
   * Cập nhật chi tiết đơn hàng
   */
  static async update(id: string, data: UpdateOrderItem): Promise<OrderItem> {
    const supabase = await createClient();
    const { data: orderItem, error } = await supabase
      .from('order_items')
      .update(data)
      .eq('id', id)
      .select()
      .single();

    if (error) throw new Error(`Update order item failed: ${error.message}`);
    return orderItem;
  }

  /**
   * Xóa chi tiết đơn hàng
   */
  static async delete(id: string): Promise<void> {
    const supabase = await createClient();
    const { error } = await supabase
      .from('order_items')
      .delete()
      .eq('id', id);

    if (error) throw new Error(`Delete order item failed: ${error.message}`);
  }

  /**
   * Xóa tất cả chi tiết của một đơn hàng
   */
  static async deleteByOrderId(orderId: string): Promise<void> {
    const supabase = await createClient();
    const { error } = await supabase
      .from('order_items')
      .delete()
      .eq('order_id', orderId);

    if (error) throw new Error(`Delete order items by order failed: ${error.message}`);
  }

  /**
   * Đếm số lượng chi tiết trong một đơn hàng
   */
  static async countByOrderId(orderId: string): Promise<number> {
    const supabase = await createClient();
    const { count, error } = await supabase
      .from('order_items')
      .select('*', { count: 'exact', head: true })
      .eq('order_id', orderId);

    if (error) throw new Error(`Count order items failed: ${error.message}`);
    return count || 0;
  }

  /**
   * Lấy tất cả chi tiết cho nhiều đơn hàng
   */
  static async findByOrderIds(orderIds: string[]): Promise<OrderItem[]> {
    if (orderIds.length === 0) return [];
    
    const supabase = await createClient();
    const { data, error } = await supabase
      .from('order_items')
      .select('*')
      .in('order_id', orderIds)
      .order('created_at', { ascending: true });

    if (error) throw new Error(`Find order items by orders failed: ${error.message}`);
    return data || [];
  }
}
