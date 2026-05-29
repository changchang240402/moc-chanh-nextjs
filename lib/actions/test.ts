'use server';

import { createClient } from '@/lib/supabase/server';

export async function testConnectionAction() {
  try {
    const supabase = await createClient();
    
    // Test 1: Get auth user
    const { data: { user } } = await supabase.auth.getUser();
    console.log('✅ Auth user:', user?.email);
    
    if (!user) {
      return { success: false, error: 'No authenticated user' };
    }

    // Test 2: Query users table
    const { data, error } = await supabase
      .from('users')
      .select('*')
      .eq('id', user.id)
      .single();
    
    console.log('✅ User data:', data);
    console.log('❌ User query error:', error);
    
    return { 
      success: !error && !!data, 
      data: { user, userRecord: data },
      error: error?.message 
    };
  } catch (err) {
    console.error('Test error:', err);
    return { 
      success: false, 
      error: err instanceof Error ? err.message : 'Unknown error' 
    };
  }
}
