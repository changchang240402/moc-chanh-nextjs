import { createClient } from '@/lib/supabase/server';
import { Database } from '@/lib/database.types';

type Address = Database['public']['Tables']['addresses']['Row'];
type InsertAddress = Database['public']['Tables']['addresses']['Insert'];
type UpdateAddress = Database['public']['Tables']['addresses']['Update'];

export class AddressRepository {
  /**
   * Tạo địa chỉ mới
   */
  static async create(data: InsertAddress): Promise<Address> {
    const supabase = await createClient();
    const { data: address, error } = await supabase
      .from('addresses')
      .insert([data])
      .select()
      .single();

    if (error) throw new Error(`Create address failed: ${error.message}`);
    return address;
  }

  /**
   * Lấy địa chỉ theo ID
   */
  static async findById(id: string): Promise<Address | null> {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from('addresses')
      .select('*')
      .eq('id', id)
      .single();

    if (error && error.code !== 'PGRST116') throw new Error(`Find address failed: ${error.message}`);
    return data || null;
  }

  /**
   * Lấy danh sách địa chỉ của user
   */
  static async findByUserId(userId: string): Promise<Address[]> {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from('addresses')
      .select('*')
      .eq('user_id', userId)
      .order('is_default', { ascending: false })
      .order('created_at', { ascending: false });

    if (error) throw new Error(`Find addresses by user failed: ${error.message}`);
    return data || [];
  }

  /**
   * Lấy địa chỉ mặc định của user
   */
  static async findDefaultByUserId(userId: string): Promise<Address | null> {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from('addresses')
      .select('*')
      .eq('user_id', userId)
      .eq('is_default', true)
      .single();

    if (error && error.code !== 'PGRST116') throw new Error(`Find default address failed: ${error.message}`);
    return data || null;
  }

  /**
   * Cập nhật địa chỉ
   */
  static async update(id: string, data: UpdateAddress): Promise<Address> {
    const supabase = await createClient();
    const { data: address, error } = await supabase
      .from('addresses')
      .update(data)
      .eq('id', id)
      .select()
      .single();

    if (error) throw new Error(`Update address failed: ${error.message}`);
    return address;
  }

  /**
   * Xóa địa chỉ
   */
  static async delete(id: string): Promise<void> {
    const supabase = await createClient();
    const { error } = await supabase
      .from('addresses')
      .delete()
      .eq('id', id);

    if (error) throw new Error(`Delete address failed: ${error.message}`);
  }

  /**
   * Đặt địa chỉ làm mặc định
   */
  static async setDefault(userId: string, addressId: string): Promise<Address> {
    const supabase = await createClient();

    // Bỏ mặc định từ tất cả địa chỉ khác
    await supabase
      .from('addresses')
      .update({ is_default: false })
      .eq('user_id', userId);

    // Đặt mặc định cho địa chỉ này
    const { data: address, error } = await supabase
      .from('addresses')
      .update({ is_default: true })
      .eq('id', addressId)
      .eq('user_id', userId)
      .select()
      .single();

    if (error) throw new Error(`Set default address failed: ${error.message}`);
    return address;
  }

  /**
   * Kiểm tra địa chỉ có thuộc user không
   */
  static async belongsToUser(addressId: string, userId: string): Promise<boolean> {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from('addresses')
      .select('id')
      .eq('id', addressId)
      .eq('user_id', userId)
      .limit(1);

    if (error) throw new Error(`Check address ownership failed: ${error.message}`);
    return (data?.length || 0) > 0;
  }
}
