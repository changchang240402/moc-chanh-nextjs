"use client"

import { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { login } from "@/lib/actions/auth";
import "../../themes/botanical.css";
import { LeftIllustrationSide, SocialLoginButtons, TrustBadges} from "../components/IllustrationSide";

function LoginContent() {
  const searchParams = useSearchParams();
  const redirect = searchParams.get("redirect");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const formData = new FormData(e.currentTarget);
    if (redirect) {
      formData.append("redirect", redirect);
    }
    const result = await login(formData);

    if (!result.success) {
      setError(result.error);
      setLoading(false);
    }
    // Nếu success → redirect tự động từ server action
  }

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-(--milk-white)">
        
        {/* Left Illustration Side */}
        <LeftIllustrationSide />

        {/* Right Login Form Side */}
        <div className="flex-1 flex items-center justify-center p-8 lg:p-12 bg-(--milk-white)">
          <div className="w-full max-w-md">
            
            {/* Header */}
            <div className="mb-8 text-center lg:text-left">
              <h1 className="text-4xl font-bold text-(--forest-green) mb-2 tracking-tight">Chào mừng trở lại!</h1>
              <p className="text-(--sage-green) font-medium text-sm">Đăng nhập để khám phá sản phẩm từ thiên nhiên</p>
              
              {/* Botanical Divider */}
              <div className="mt-6 flex items-center gap-4 opacity-30">
                <div className="h-px flex-1 bg-(--sage-green)"></div>
                <span className="text-(--sage-green) text-xl">🌿</span>
                <div className="h-px flex-1 bg-(--sage-green)"></div>
              </div>
            </div>

            {/* Login Form */}
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Email */}
              <div className="space-y-2">
                <label htmlFor="email" className="block text-xs font-semibold text-(--forest-green) uppercase tracking-wider">Email của bạn</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-(--sage-green) text-lg">
                    ✉️
                  </span>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    placeholder="example@domain.com"
                    className="w-full h-12 pl-11 pr-4 bg-white border border-(--input-border) rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-(--sage-green) focus:border-transparent transition-all placeholder:text-gray-300"
                  />
                </div>
              </div>

              {/* Password */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label htmlFor="password" className="block text-xs font-semibold text-(--forest-green) uppercase tracking-wider">Mật khẩu</label>
                </div>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-(--sage-green) text-lg">
                    🔒
                  </span>
                  <input
                    type={showPassword ? "text" : "password"}
                    id="password"
                    name="password"
                    required
                    placeholder="••••••••"
                    className="w-full h-12 pl-11 pr-11 bg-white border border-(--input-border) rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-(--sage-green) focus:border-transparent transition-all placeholder:text-gray-300"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 pr-4 flex items-center text-[#9CA3AF] text-lg hover:text-(--sage-green) transition-colors"
                  >
                    {showPassword ? "👁️" : "🙈"}
                  </button>
                </div>
              </div>

              {/* Error Message */}
              {error && (
                <div className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-600 border border-red-200">
                  {error}
                </div>
              )}

              {/* Action Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full h-12 bg-(--forest-green) text-white font-semibold rounded-xl hover:bg-[#1E3D1A] disabled:opacity-50 disabled:cursor-not-allowed transition-all transform hover:-translate-y-0.5 active:translate-y-0 shadow-lg shadow-[#2D5A27]/20"
              >
                {loading ? "Đang đăng nhập..." : "Đăng nhập ngay"}
              </button>

              {/* Social Login Divider */}
              <div className="relative flex items-center gap-4 my-6">
                <div className="flex-1 h-px bg-(--input-border)"></div>
                <span className="text-xs text-gray-400 font-medium">HOẶC</span>
                <div className="flex-1 h-px bg-(--input-border)"></div>
              </div>

              {/* Social Login Buttons */}
                <SocialLoginButtons />
            </form>

            {/* Trust Badges */}
            <TrustBadges />

            {/* Footer Link */}
            <div className="mt-8 text-center">
              <p className="text-sm text-gray-500 font-medium">
                Chưa có tài khoản?{" "}
                <Link href="/register" className="text-(--forest-green) font-bold hover:underline decoration-2 underline-offset-4">
                  Đăng ký ngay
                </Link>
              </p>
            </div>
          </div>
        </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center">Đang tải...</div>}>
      <LoginContent />
    </Suspense>
  );
}
