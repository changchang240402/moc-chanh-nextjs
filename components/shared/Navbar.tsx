'use client';

import React from 'react';
import Link from 'next/link';

interface NavbarProps {
  cartCount?: number;
  onCartClick?: () => void;
}

export function Navbar({ cartCount = 0, onCartClick }: NavbarProps) {
  return (
    <header className="sticky top-0 z-50 bg-white border-b border-border">
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 bg-action rounded-12 flex items-center justify-center">
            <span className="text-white font-bold text-lg">🌿</span>
          </div>
          <span className="text-xl font-bold text-text-primary group-hover:text-action transition-colors">
            Mộc Chanh
          </span>
        </Link>

        {/* Nav Links */}
        <nav className="hidden md:flex items-center gap-8">
          <Link href="/products" className="text-text-primary hover:text-action transition-colors">
            Sản phẩm
          </Link>
          <Link href="/categories" className="text-text-primary hover:text-action transition-colors">
            Danh mục
          </Link>
          <Link href="/about" className="text-text-primary hover:text-action transition-colors">
            Về chúng tôi
          </Link>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-4">
          <button
            onClick={onCartClick}
            className="relative p-2 hover:bg-bg-secondary rounded-12 transition-colors"
          >
            <svg
              className="w-6 h-6 text-action"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
              />
            </svg>
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>

          <div className="flex gap-2">
            <Link
              href="/auth/login"
              className="px-4 py-2 text-action border border-action rounded-12 hover:bg-action/10 transition-colors"
            >
              Đăng nhập
            </Link>
            <Link
              href="/auth/register"
              className="px-4 py-2 bg-action text-white rounded-12 hover:bg-action-hover transition-colors"
            >
              Đăng ký
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
