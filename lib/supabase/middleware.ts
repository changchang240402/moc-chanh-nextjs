import { createServerClient } from "@supabase/ssr";
import { type NextRequest, NextResponse } from "next/server";

// Session timeout: 120 minutes (2 hours)
const SESSION_TIMEOUT_MS = 120 * 60 * 1000;

export async function updateSession(request: NextRequest) {
  let supabaseResponse = NextResponse.next({ request });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) =>
            request.cookies.set(name, value)
          );
          supabaseResponse = NextResponse.next({ request });
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options)
          );
        },
      },
    }
  );

  // Refresh session — QUAN TRỌNG: không xoá dòng này
  const {
    data: { user },
  } = await supabase.auth.getUser();

  // Get session to check timeout
  const {
    data: { session },
  } = await supabase.auth.getSession();

  // Check session timeout (120 minutes)
  if (user && session) {
    // Get last activity timestamp from cookie
    const lastActivityStr = request.cookies.get('last_activity')?.value;
    const lastActivity = lastActivityStr ? parseInt(lastActivityStr) : Date.now();
    const currentTime = Date.now();
    const inactivityTime = currentTime - lastActivity;

    if (inactivityTime > SESSION_TIMEOUT_MS) {
      // Session expired due to inactivity, logout
      await supabase.auth.signOut();
      
      // Redirect to login
      const url = request.nextUrl.clone();
      url.pathname = '/login';
      url.searchParams.set('message', 'Phiên đăng nhập hết hạn, vui lòng đăng nhập lại');
      const response = NextResponse.redirect(url);
      
      // Clear auth cookies
      response.cookies.delete('sb-access-token');
      response.cookies.delete('sb-refresh-token');
      response.cookies.delete('last_activity');
      
      return response;
    }

    // Update last activity timestamp in response
    supabaseResponse.cookies.set('last_activity', currentTime.toString(), {
      maxAge: SESSION_TIMEOUT_MS / 1000,
      path: '/',
      httpOnly: false,
      sameSite: 'lax',
    });
  }

  // Get user role từ database
  let userRole = -1; // -1 = unauthenticated, 0 = customer, 1 = staff, 2 = admin
  if (user) {
    const { data: userData } = await supabase
      .from('users')
      .select('role')
      .eq('id', user.id)
      .single();
    userRole = userData?.role ?? 0;
  }

  const pathname = request.nextUrl.pathname;

  // ─── Home page redirect: "/" luôn redirect về "/home" ───────────────────
  if (pathname === '/') {
    const url = request.nextUrl.clone();
    url.pathname = '/home';
    return NextResponse.redirect(url);
  }

  // ─── Public routes (không cần bảo vệ) ───────────────────────────────────
  const publicRoutes = ['/about', '/products', '/categories', '/login', '/register'];
  const isPublicRoute = publicRoutes.some(route => 
    pathname === route || pathname.startsWith(route + '/')
  );

  // ─── Auth routes (login, register) ───────────────────────────────────
  const isAuthPage = pathname.startsWith('/login') || pathname.startsWith('/register');

  // ─── Protected routes (customer) ───────────────────────────────────
  const isCustomerRoute = 
    pathname.startsWith('/cart') ||
    pathname.startsWith('/checkout') ||
    pathname.startsWith('/orders') ||
    pathname.startsWith('/profile');

  // ─── Protected routes (admin) ───────────────────────────────────
  const isAdminRoute = pathname.startsWith('/admin');

  // ─── Redirect logic ───────────────────────────────────────────────────────

  // 1. Public routes: cho phép tất cả
  if (isPublicRoute) {
    // Nếu đang logged in ở trang login/register, redirect tới home
    if (isAuthPage && user) {
      const url = request.nextUrl.clone();
      url.pathname = '/home';
      return NextResponse.redirect(url);
    }
    return supabaseResponse;
  }

  // 2. Auth pages: chỉ cho unauthenticated users
  if (isAuthPage) {
    if (user) {
      const url = request.nextUrl.clone();
      url.pathname = '/home';
      return NextResponse.redirect(url);
    }
    return supabaseResponse;
  }

  // 3. Customer routes: cần logged in (role >= 0)
  if (isCustomerRoute) {
    if (!user || userRole < 0) {
      const url = request.nextUrl.clone();
      url.pathname = '/login';
      url.searchParams.set('redirect', pathname);
      return NextResponse.redirect(url);
    }
    return supabaseResponse;
  }

  // 4. Admin routes: cần role >= 1 (staff/admin)
  if (isAdminRoute) {
    if (!user || userRole < 1) {
      const url = request.nextUrl.clone();
      url.pathname = '/';
      return NextResponse.redirect(url);
    }
    return supabaseResponse;
  }

  // 5. Dashboard (legacy): redirect tới admin hoặc home
  if (pathname.startsWith('/dashboard')) {
    if (!user) {
      const url = request.nextUrl.clone();
      url.pathname = '/login';
      return NextResponse.redirect(url);
    }
    
    if (userRole >= 1) {
      const url = request.nextUrl.clone();
      url.pathname = '/admin';
      return NextResponse.redirect(url);
    }
    
    const url = request.nextUrl.clone();
    url.pathname = '/';
    return NextResponse.redirect(url);
  }

  return supabaseResponse;
}

