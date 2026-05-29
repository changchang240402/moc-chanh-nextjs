'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';

export function AdminSidebar() {
  const pathname = usePathname();

  const menuItems = [
    {
      label: 'Dashboard',
      href: '/admin',
      icon: '📊',
    },
    {
      label: 'Sản Phẩm',
      href: '/admin/products',
      icon: '📦',
    },
    {
      label: 'Danh Mục',
      href: '/admin/categories',
      icon: '🏷️',
    },
    {
      label: 'Đơn Hàng',
      href: '/admin/orders',
      icon: '🛒',
    },
    {
      label: 'Đánh Giá',
      href: '/admin/reviews',
      icon: '⭐',
    },
    {
      label: 'Người Dùng',
      href: '/admin/users',
      icon: '👥',
    },
  ];

  return (
    <aside className="w-64 bg-bg-primary border-r border-border h-screen fixed left-0 top-0 pt-6 overflow-y-auto">
      {/* Logo */}
      <Link href="/admin" className="px-6 py-4 flex items-center gap-2 mb-8 hover:opacity-80 transition-opacity">
        <div className="w-8 h-8 bg-action rounded-12 flex items-center justify-center text-white text-lg">
          🌿
        </div>
        <span className="font-bold text-text-primary">Mộc Chanh Admin</span>
      </Link>

      {/* Menu */}
      <nav className="space-y-2 px-3">
        {menuItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              'flex items-center gap-3 px-4 py-3 rounded-12 transition-colors',
              pathname === item.href || pathname.startsWith(item.href + '/')
                ? 'bg-action text-white'
                : 'text-text-primary hover:bg-bg-secondary'
            )}
          >
            <span className="text-lg">{item.icon}</span>
            <span className="font-medium">{item.label}</span>
          </Link>
        ))}
      </nav>

      {/* Settings */}
      <div className="border-t border-border mt-8 pt-6 px-3">
        <a
          href="#"
          className="flex items-center gap-3 px-4 py-3 rounded-12 text-text-primary hover:bg-bg-secondary transition-colors"
        >
          <span className="text-lg">⚙️</span>
          <span className="font-medium">Cài Đặt</span>
        </a>
        <a
          href="/auth/logout"
          className="flex items-center gap-3 px-4 py-3 rounded-12 text-red-600 hover:bg-red-50 transition-colors"
        >
          <span className="text-lg">🚪</span>
          <span className="font-medium">Đăng Xuất</span>
        </a>
      </div>
    </aside>
  );
}
