'use server';

import { createClient } from '@/lib/supabase/server';

export async function uploadAvatarAction(
  file: Blob,
  fileName: string
): Promise<{
  success: boolean;
  url?: string;
  error?: string;
}> {
  try {
    const supabase = await createClient();
    const { data: { user: authUser } } = await supabase.auth.getUser();

    if (!authUser) {
      return { success: false, error: 'Chưa đăng nhập' };
    }

    // Convert Blob to Buffer
    const buffer = await file.arrayBuffer();
    const fileExtension = fileName.split('.').pop() || 'jpg';
    const timestamp = Date.now();
    const uniqueFileName = `${authUser.id}-${timestamp}.${fileExtension}`;
    const filePath = `avatars/${uniqueFileName}`;

    // Upload to Supabase Storage
    const { error } = await supabase.storage
      .from('avatars')
      .upload(filePath, buffer, {
        contentType: file.type,
        upsert: false,
      });

    if (error) {
      console.error('Upload error:', error);
      return { success: false, error: 'Lỗi upload ảnh: ' + error.message };
    }

    // Get public URL
    const { data: { publicUrl } } = supabase.storage
      .from('avatars')
      .getPublicUrl(filePath);

    return { success: true, url: publicUrl };
  } catch (err) {
    const errorMessage = err instanceof Error ? err.message : 'Lỗi khi upload avatar';
    console.error('uploadAvatarAction error:', err);
    return { success: false, error: errorMessage };
  }
}
