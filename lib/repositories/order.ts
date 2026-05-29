import { createClient } from '@/lib/supabase/server';
import { Database } from '@/lib/database.types';

type Order = Database['public']['Tables']['orders']['Row'];
type OrderItem = Database['public']['Tables']['order_items']['Row'];
type InsertOrder = Database['public']['Tables']['orders']['Insert'];
type InsertOrderItem = Database['public']['Tables']['order_items']['Insert'];
type UpdateOrder = Database['public']['Tables']['orders']['Update'];

export class OrderRepository {
  /**
   * Tạo đơn hàng mới
   */
  static async createOrder(data: InsertOrder): Promise<Order> {
    const supabase = await createClient();
    const { data: order, error } = await supabase
      .from('orders')
      .insert([data])
      .select()
      .single();

    if (error) throw new Error(`Create order failed: ${error.message}`);
    return order;
  }

  /**
   * Tạo chi tiết đơn hàng
   */
  static async createOrderItems(items: InsertOrderItem[]): Promise<OrderItem[]> {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from('order_items')
      .insert(items)
      .select();

    if (error) throw new Error(`Create order items failed: ${error.message}`);
    return data || [];
  }

  /**
   * Lấy đơn hàng theo ID
   */
  static async findById(id: string): Promise<Order | null> {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from('orders')
      .select('*')
      .eq('id', id)
      .single();

    if (error && error.code !== 'PGRST116') throw new Error(`Find order failed: ${error.message}`);
    return data || null;
  }

  /**
   * Lấy đơn hàng với chi tiết
   */
  static async findByIdWithItems(id: string) {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from('orders')
      .select(`
        *,
        order_items (
          *,
          products (*)
        ),
        addresses (*)
      `)
      .eq('id', id)
      .single();

    if (error && error.code !== 'PGRST116') throw new Error(`Find order with items failed: ${error.message}`);
    return data || null;
  }

  /**
   * Lấy đơn hàng theo mã order
   */
  static async findByOrderCode(code: string): Promise<Order | null> {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from('orders')
      .select('*')
      .eq('order_code', code)
      .single();

    if (error && error.code !== 'PGRST116') throw new Error(`Find order by code failed: ${error.message}`);
    return data || null;
  }

  /**
   * Lấy danh sách đơn hàng của user
   */
  static async findByUserId(userId: string, params?: {
    page?: number;
    limit?: number;
    status?: string;
  }): Promise<{ data: Order[]; total: number }> {
    const supabase = await createClient();
    const page = params?.page || 1;
    const limit = params?.limit || 10;
    const offset = (page - 1) * limit;

    let query = supabase
      .from('orders')
      .select('*', { count: 'exact' })
      .eq('user_id', userId);

    if (params?.status) {
      query = query.eq('status', params.status);
    }

    const { data, error, count } = await query
      .order('created_at', { ascending: false })
      .range(offset, offset + limit - 1);

    if (error) throw new Error(`Find orders by user failed: ${error.message}`);
    return { data: data || [], total: count || 0 };
  }

  /**
   * Lấy danh sách tất cả đơn hàng (admin)
   */
  static async findAll(params?: {
    page?: number;
    limit?: number;
    status?: string;
  }): Promise<{ data: Order[]; total: number }> {
    const supabase = await createClient();
    const page = params?.page || 1;
    const limit = params?.limit || 10;
    const offset = (page - 1) * limit;

    let query = supabase
      .from('orders')
      .select('*', { count: 'exact' });

    if (params?.status) {
      query = query.eq('status', params.status);
    }

    const { data, error, count } = await query
      .order('created_at', { ascending: false })
      .range(offset, offset + limit - 1);

    if (error) throw new Error(`Find all orders failed: ${error.message}`);
    return { data: data || [], total: count || 0 };
  }

  /**
   * Cập nhật đơn hàng
   */
  static async update(id: string, data: UpdateOrder): Promise<Order> {
    const supabase = await createClient();
    const { data: order, error } = await supabase
      .from('orders')
      .update(data)
      .eq('id', id)
      .select()
      .single();

    if (error) throw new Error(`Update order failed: ${error.message}`);
    return order;
  }

  /**
   * Cập nhật trạng thái thanh toán
   */
  static async updatePaymentStatus(id: string, status: 'pending' | 'paid' | 'failed'): Promise<Order> {
    return this.update(id, { payment_status: status });
  }

  /**
   * Cập nhật trạng thái đơn hàng
   */
  static async updateStatus(id: string, status: 'pending' | 'confirmed' | 'preparing' | 'shipping' | 'delivered' | 'cancelled'): Promise<Order> {
    return this.update(id, { status });
  }

  /**
   * Lấy danh sách đơn hàng của user theo status với phân trang
   */
  static async findByUserIdAndStatus(userId: string, status: string, page: number = 1, limit: number = 5): Promise<{ data: any[]; total: number }> {
    const supabase = await createClient();
    const offset = (page - 1) * limit;

    const { data, error, count } = await supabase
      .from('orders')
      .select(`
        *,
        order_items (
          id,
          quantity,
          unit_price,
          total_price,
          products (
            id,
            name,
            slug,
            images
          )
        )
      `, { count: 'exact' })
      .eq('user_id', userId)
      .eq('status', status)
      .order('created_at', { ascending: false })
      .range(offset, offset + limit - 1);

    if (error) throw new Error(`Find orders by user and status failed: ${error.message}`);
    return { data: data || [], total: count || 0 };
  }

  /**
   * Lấy tất cả đơn hàng của user với chi tiết, grouped by status
   */
  static async findByUserIdGroupedByStatus(userId: string): Promise<Record<string, any[]>> {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from('orders')
      .select(`
        *,
        order_items (
          id,
          quantity,
          unit_price,
          total_price,
          products (
            id,
            name,
            slug,
            images
          )
        )
      `)
      .eq('user_id', userId)
      .order('created_at', { ascending: false });

    if (error) throw new Error(`Find orders grouped by status failed: ${error.message}`);
    
    const grouped: Record<string, any[]> = {
      pending: [],
      confirmed: [],
      processing: [],
      shipped: [],
      delivered: [],
      cancelled: [],
    };

    (data || []).forEach(order => {
      if (grouped[order.status]) {
        grouped[order.status].push(order);
      }
    });

    return grouped;
  }

  /**
   * Sinh mã đơn hàng
   */
  static generateOrderCode(): string {
    const date = new Date();
    const datePart = date.toISOString().slice(0, 10).replace(/-/g, '');
    const timePart = Date.now().toString().slice(-6);
    return `ORD-${datePart}-${timePart}`;
  }
}
