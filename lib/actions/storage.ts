'use server';

import { createClient } from '@/lib/supabase/server';

export async function setupStorageBucketAction() {
  try {
    const supabase = await createClient();

    // List existing buckets
    const { data: buckets, error: listError } = await supabase.storage.listBuckets();
    
    if (listError) {
      return { success: false, error: 'Lỗi liệt kê buckets: ' + listError.message };
    }

    const avatarsBucketExists = buckets?.some(b => b.name === 'avatars');

    if (!avatarsBucketExists) {
      // Create avatars bucket
      const { data, error: createError } = await supabase.storage.createBucket('avatars', {
        public: true,
        allowedMimeTypes: ['image/jpeg', 'image/png', 'image/gif', 'image/webp'],
      });

      if (createError) {
        return { success: false, error: 'Lỗi tạo bucket: ' + createError.message };
      }

      return { success: true, message: 'Tạo avatars bucket thành công', data };
    }

    return { success: true, message: 'avatars bucket đã tồn tại' };
  } catch (err) {
    const errorMessage = err instanceof Error ? err.message : 'Lỗi khi setup storage';
    return { success: false, error: errorMessage };
  }
}
