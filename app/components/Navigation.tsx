'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import Image from 'next/image';

export function Navigation() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isActive = (path: string) => {
    return pathname === path || pathname?.startsWith(path + '/');
  };

  return (
    <nav className="sticky top-0 z-50 bg-(--cream-white) border-b border-(--input-border) shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/home" className="flex items-center gap-2">
            <Image src="/image/auth/logo.png" alt="Môc Chanh" width={308} height={251} priority={true} />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <Link
              href="/home"
              className={`font-semibold transition-colors ${
                isActive('/home')
                  ? 'text-(--forest-green)'
                  : 'text-gray-600 hover:text-(--sage-green)'
              }`}
            >
              Trang Chủ
            </Link>
            <Link
              href="/home/about"
              className={`font-semibold transition-colors ${
                isActive('/home/about')
                  ? 'text-(--forest-green)'
                  : 'text-gray-600 hover:text-(--sage-green)'
              }`}
            >
              Về Chúng Tôi
            </Link>
            <Link
              href="/home/products"
              className={`font-semibold transition-colors ${
                isActive('/home/products')
                  ? 'text-(--forest-green)'
                  : 'text-gray-600 hover:text-(--sage-green)'
              }`}
            >
              Sản Phẩm
            </Link>
          </div>

          {/* Auth Buttons */}
          <div className="hidden md:flex items-center gap-4">
            <Link
              href="/login"
              className="px-6 py-2 text-(--forest-green) font-semibold hover:text-(--sage-green) transition-colors"
            >
              Đăng Nhập
            </Link>
            <Link
              href="/register"
              className="px-6 py-2 bg-(--forest-green) text-white font-semibold rounded-lg hover:bg-(--sage-green) transition-colors"
            >
              Đăng Ký
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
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
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-(--input-border) py-4 space-y-3">
            <Link
              href="/home"
              className="block px-4 py-2 text-(--forest-green) font-semibold hover:bg-(--soft-pale-moss) rounded-lg transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              Trang Chủ
            </Link>
            <Link
              href="/home/about"
              className="block px-4 py-2 text-(--forest-green) font-semibold hover:bg-(--soft-pale-moss) rounded-lg transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              Về Chúng Tôi
            </Link>
            <Link
              href="/home/products"
              className="block px-4 py-2 text-(--forest-green) font-semibold hover:bg-(--soft-pale-moss) rounded-lg transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              Sản Phẩm
            </Link>
            <div className="border-t border-(--input-border) pt-3 space-y-2">
              <Link
                href="/login"
                className="block px-4 py-2 text-(--forest-green) font-semibold hover:bg-(--soft-pale-moss) rounded-lg transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                Đăng Nhập
              </Link>
              <Link
                href="/register"
                className="block px-4 py-2 bg-(--forest-green) text-white font-semibold rounded-lg hover:bg-(--sage-green) transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                Đăng Ký
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
