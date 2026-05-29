'use server';

import { createClient } from '@/lib/supabase/server';
import { Database } from '@/lib/database.types';

type UserRow = Database['public']['Tables']['users']['Row'];

export interface CurrentUser {
  id: string;
  email: string;
  fullName: string | null;
  phone: string | null;
  avatarUrl: string | null;
  role: number;
}

/**
 * Lấy thông tin user hiện tại
 */
export async function getCurrentUserAction(): Promise<{
  success: boolean;
  data?: CurrentUser;
  error?: string;
}> {
  try {
    const supabase = await createClient();
    const { data: { user: authUser } } = await supabase.auth.getUser();

    if (!authUser) {
      return { success: false, error: 'Chưa đăng nhập' };
    }

    const { data: userData, error } = await supabase
      .from('users')
      .select('id, email, full_name, phone, avatar_url, role')
      .eq('id', authUser.id)
      .single();

    if (error) {
      console.error('Query users table error:', error);
      // If user not found in users table, create one
      if (error.code === 'PGRST116') {
        const { data: newUser, error: insertError } = await supabase
          .from('users')
          .insert({
            id: authUser.id,
            email: authUser.email,
            full_name: authUser.user_metadata?.full_name || '',
            phone: null,
            avatar_url: null,
            role: 0, // Default to customer
          })
          .select('id, email, full_name, phone, avatar_url, role')
          .single();

        if (insertError || !newUser) {
          return { success: false, error: 'Không tạo được user record: ' + insertError?.message };
        }

        return {
          success: true,
          data: {
            id: newUser.id,
            email: newUser.email,
            fullName: newUser.full_name,
            phone: newUser.phone,
            avatarUrl: newUser.avatar_url,
            role: newUser.role,
          },
        };
      }
      return { success: false, error: 'Lỗi truy vấn database: ' + error.message };
    }

    if (!userData) {
      return { success: false, error: 'Không tìm thấy thông tin user' };
    }

    return {
      success: true,
      data: {
        id: userData.id,
        email: userData.email,
        fullName: userData.full_name,
        phone: userData.phone,
        avatarUrl: userData.avatar_url,
        role: userData.role,
      },
    };
  } catch (err) {
    const errorMessage = err instanceof Error ? err.message : 'Lỗi khi lấy thông tin user';
    console.error('getCurrentUserAction error:', err);
    return { success: false, error: errorMessage };
  }
}

/**
 * Cập nhật profile user
 */
export async function updateProfileAction(input: {
  fullName?: string;
  phone?: string;
  avatarUrl?: string;
}): Promise<{
  success: boolean;
  data?: CurrentUser;
  error?: string;
}> {
  try {
    const supabase = await createClient();
    const { data: { user: authUser } } = await supabase.auth.getUser();

    if (!authUser) {
      return { success: false, error: 'Chưa đăng nhập' };
    }

    const updateData: Partial<UserRow> = {};
    if (input.fullName !== undefined) updateData.full_name = input.fullName;
    if (input.phone !== undefined) updateData.phone = input.phone;
    if (input.avatarUrl !== undefined) updateData.avatar_url = input.avatarUrl;

    const { data: userData, error } = await supabase
      .from('users')
      .update(updateData)
      .eq('id', authUser.id)
      .select('id, email, full_name, phone, avatar_url, role')
      .single();

    if (error || !userData) {
      return { success: false, error: 'Cập nhật thông tin thất bại' };
    }

    return {
      success: true,
      data: {
        id: userData.id,
        email: userData.email,
        fullName: userData.full_name,
        phone: userData.phone,
        avatarUrl: userData.avatar_url,
        role: userData.role,
      },
    };
  } catch (err) {
    const errorMessage = err instanceof Error ? err.message : 'Lỗi khi cập nhật profile';
    return { success: false, error: errorMessage };
  }
}
