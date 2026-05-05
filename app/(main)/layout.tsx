'use client'

import Link from "next/link";
import { useState } from "react";
import "../themes/botanical.css";
import Image from "next/image";

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-(--cream-white) flex flex-col">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white shadow-sm border-b border-(--input-border)">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
          <Link href="/home" className="flex items-center gap-2">
            <Image src="/image/auth/logo.png" alt="Môc Chanh" width={160} height={200} priority={true} />
          </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-8">
              <Link
                href="/home"
                className="text-sm font-medium text-(--sage-green) hover:text-(--forest-green) transition-colors"
              >
                Trang Chủ
              </Link>
              <Link
                href="/home/products"
                className="text-sm font-medium text-(--sage-green) hover:text-(--forest-green) transition-colors"
              >
                Sản Phẩm
              </Link>
              <Link
                href="/home/about"
                className="text-sm font-medium text-(--sage-green) hover:text-(--forest-green) transition-colors"
              >
                Về Chúng Tôi
              </Link>
              <Link
                href="/login"
                className="text-sm font-medium text-(--sage-green) hover:text-(--forest-green) transition-colors"
              >
                Đăng Nhập
              </Link>
              <Link
                href="/register"
                className="text-sm font-medium px-4 py-2 bg-(--forest-green) text-white rounded-lg hover:bg-(--sage-green) transition-colors"
              >
                Đăng Ký
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <svg
                className="w-6 h-6 text-(--forest-green)"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </button>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <div className="md:hidden pb-4 space-y-2">
              <Link
                href="/home"
                className="block px-4 py-2 text-sm font-medium text-(--sage-green) hover:bg-(--soft-pale-moss) rounded-lg transition-colors"
              >
                Trang Chủ
              </Link>
              <Link
                href="/home/products"
                className="block px-4 py-2 text-sm font-medium text-(--sage-green) hover:bg-(--soft-pale-moss) rounded-lg transition-colors"
              >
                Sản Phẩm
              </Link>
              <Link
                href="/home/about"
                className="block px-4 py-2 text-sm font-medium text-(--sage-green) hover:bg-(--soft-pale-moss) rounded-lg transition-colors"
              >
                Về Chúng Tôi
              </Link>
              <Link
                href="/login"
                className="block px-4 py-2 text-sm font-medium text-(--sage-green) hover:bg-(--soft-pale-moss) rounded-lg transition-colors"
              >
                Đăng Nhập
              </Link>
              <Link
                href="/register"
                className="block px-4 py-2 text-sm font-medium text-white bg-(--forest-green) hover:bg-(--sage-green) rounded-lg transition-colors"
              >
                Đăng Ký
              </Link>
            </div>
          )}
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-1">{children}</main>

      {/* Footer */}
      <footer className="bg-(--forest-green) text-white mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                <span className="text-2xl">🌿</span>
                Mộc Chanh
              </h3>
              <p className="text-sm opacity-80">
                Cung cấp sản phẩm dinh dưỡng tự nhiên chất lượng cao từ thiên nhiên.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-bold mb-4">Danh Mục</h3>
              <ul className="space-y-2 text-sm opacity-80">
                <li><a href="#" className="hover:opacity-100 transition-opacity">Thực Phẩm Bổ Sung</a></li>
                <li><a href="#" className="hover:opacity-100 transition-opacity">Thức Uống Chức Năng</a></li>
                <li><a href="#" className="hover:opacity-100 transition-opacity">Bột Dinh Dưỡng</a></li>
                <li><a href="#" className="hover:opacity-100 transition-opacity">Trà Thảo Dược</a></li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-bold mb-4">Công Ty</h3>
              <ul className="space-y-2 text-sm opacity-80">
                <li><Link href="/home" className="hover:opacity-100 transition-opacity">Trang Chủ</Link></li>
                <li><Link href="/home/products" className="hover:opacity-100 transition-opacity">Sản Phẩm</Link></li>
                <li><Link href="/home/about" className="hover:opacity-100 transition-opacity">Về Chúng Tôi</Link></li>
                <li><a href="#" className="hover:opacity-100 transition-opacity">Liên Hệ</a></li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-bold mb-4">Hỗ Trợ</h3>
              <ul className="space-y-2 text-sm opacity-80">
                <li><a href="#" className="hover:opacity-100 transition-opacity">FAQ</a></li>
                <li><a href="#" className="hover:opacity-100 transition-opacity">Chính Sách Bảo Mật</a></li>
                <li><a href="#" className="hover:opacity-100 transition-opacity">Điều Khoản Dịch Vụ</a></li>
                <li><a href="#" className="hover:opacity-100 transition-opacity">Hoàn Trả & Đổi</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-white/20 pt-8 text-center text-sm opacity-80">
            <p>&copy; 2024 Mộc Chanh. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
