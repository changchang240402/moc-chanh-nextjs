"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { RegisterSchema, LoginSchema } from "@/lib/validations/auth";

// ─── Types ───────────────────────────────────────────────────────────────────

export type ActionResult =
  | { success: true; message?: string }
  | { success: false; error: string };

// ─── Actions ─────────────────────────────────────────────────────────────────

export async function login(formData: FormData): Promise<ActionResult> {
  const raw = {
    email: formData.get("email"),
    password: formData.get("password"),
  };
  const redirect_url = formData.get("redirect") as string | null;

  const parsed = LoginSchema.safeParse(raw);
  if (!parsed.success) {
    return { success: false, error: parsed.error.issues[0].message };
  }

  const supabase = await createClient();
  const { error, data } = await supabase.auth.signInWithPassword(parsed.data);

  if (error) {
    return { success: false, error: "Email hoặc mật khẩu không đúng" };
  }

  revalidatePath("/", "layout");

  // If redirect URL provided, use it (for redirect from add to cart flow)
  if (redirect_url) {
    redirect(redirect_url);
  }

  // Otherwise always redirect to home
  redirect("/home");
}

export async function register(formData: FormData): Promise<ActionResult> {
  const raw = {
    email: formData.get("email"),
    password: formData.get("password"),
    full_name: formData.get("fullName"),
    confirmPassword: formData.get("confirmPassword"),
  };

  const parsed = RegisterSchema.safeParse(raw);
  if (!parsed.success) {
    return { success: false, error: parsed.error.issues[0].message };
  }

  const supabase = await createClient();
  
  // Sign up user
  const { error, data } = await supabase.auth.signUp({
    email: parsed.data.email,
    password: parsed.data.password,
    options: {
      data: { full_name: parsed.data.full_name },
      emailRedirectTo: `${process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"}/auth/callback`,
    },
  });

  if (error) {
    return { success: false, error: error.message };
  }

  // After successful signup, verify the email automatically
  if (data.user) {
    try {
      // Update user to mark email as confirmed
      const { error: updateError } = await supabase.auth.admin.updateUserById(data.user.id, {
        email_confirm: true,
      });
      
      if (updateError) {
        console.error("Error confirming email:", updateError);
      }
    } catch (err) {
      console.error("Email confirmation attempt failed:", err);
    }
  }

  // Return success - let the client handle redirect
  revalidatePath("/", "layout");
  return { success: true, message: "Đăng ký thành công!" };
}

export async function logout() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  revalidatePath("/", "layout");
  redirect("/login");
}
