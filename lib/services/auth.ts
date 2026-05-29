import { RegisterSchema, LoginSchema, RegisterInput, LoginInput } from '@/lib/validations/auth';
import { createClient as createAuthClient } from '@supabase/supabase-js';

export class AuthService {
  /**
   * Đăng ký tài khoản mới
   */
  static async register(input: RegisterInput): Promise<{ user: any; error: string | null }> {
    try {
      // Validate input
      const validated = RegisterSchema.parse(input);

      // Create Supabase client
      const supabase = createAuthClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL || '',
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ''
      );

      // Sign up with Supabase Auth
      const { data, error } = await supabase.auth.signUp({
        email: validated.email,
        password: validated.password,
        options: {
          data: {
            full_name: validated.full_name,
          },
        },
      });

      if (error) {
        return { user: null, error: error.message };
      }

      return { user: data.user, error: null };
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Đăng ký thất bại';
      return { user: null, error: errorMessage };
    }
  }

  /**
   * Đăng nhập
   */
  static async login(input: LoginInput): Promise<{ user: any; session: any; error: string | null }> {
    try {
      // Validate input
      const validated = LoginSchema.parse(input);

      // Create Supabase client
      const supabase = createAuthClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL || '',
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ''
      );

      // Sign in with Supabase Auth
      const { data, error } = await supabase.auth.signInWithPassword({
        email: validated.email,
        password: validated.password,
      });

      if (error) {
        return { user: null, session: null, error: error.message };
      }

      return { user: data.user, session: data.session, error: null };
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Đăng nhập thất bại';
      return { user: null, session: null, error: errorMessage };
    }
  }

  /**
   * Đăng xuất
   */
  static async logout(accessToken: string): Promise<{ error: string | null }> {
    try {
      const supabase = createAuthClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL || '',
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '',
        {
          global: {
            headers: {
              Authorization: `Bearer ${accessToken}`,
            },
          },
        }
      );

      const { error } = await supabase.auth.signOut();

      if (error) {
        return { error: error.message };
      }

      return { error: null };
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Đăng xuất thất bại';
      return { error: errorMessage };
    }
  }

  /**
   * Gửi email đặt lại mật khẩu
   */
  static async sendPasswordResetEmail(email: string): Promise<{ error: string | null }> {
    try {
      const supabase = createAuthClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL || '',
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ''
      );

      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${process.env.NEXT_PUBLIC_APP_URL}/auth/reset-password`,
      });

      if (error) {
        return { error: error.message };
      }

      return { error: null };
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Gửi email thất bại';
      return { error: errorMessage };
    }
  }
}
