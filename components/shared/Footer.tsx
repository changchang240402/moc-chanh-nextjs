import React from 'react';
import Link from 'next/link';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-bg-primary border-t border-border mt-16">
      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* About */}
          <div>
            <h3 className="font-semibold text-text-primary mb-4">Mộc Chanh</h3>
            <p className="text-sm text-text-muted">
              Cửa hàng thực phẩm dinh dưỡng & thức uống chức năng từ thiên nhiên
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-text-primary mb-4">Liên kết nhanh</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="text-text-muted hover:text-action transition-colors">
                  Trang chủ
                </Link>
              </li>
              <li>
                <Link href="/products" className="text-text-muted hover:text-action transition-colors">
                  Sản phẩm
                </Link>
              </li>
              <li>
                <Link href="/categories" className="text-text-muted hover:text-action transition-colors">
                  Danh mục
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-text-muted hover:text-action transition-colors">
                  Về chúng tôi
                </Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-semibold text-text-primary mb-4">Hỗ trợ</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="text-text-muted hover:text-action transition-colors">
                  Liên hệ
                </a>
              </li>
              <li>
                <a href="#" className="text-text-muted hover:text-action transition-colors">
                  Chính sách
                </a>
              </li>
              <li>
                <a href="#" className="text-text-muted hover:text-action transition-colors">
                  Điều khoản
                </a>
              </li>
              <li>
                <a href="#" className="text-text-muted hover:text-action transition-colors">
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-text-primary mb-4">Liên hệ</h4>
            <ul className="space-y-2 text-sm text-text-muted">
              <li>📧 hello@mochаnh.com</li>
              <li>📱 0123 456 789</li>
              <li>📍 Hà Nội, Việt Nam</li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-border pt-8 flex items-center justify-between">
          <p className="text-sm text-text-muted">
            &copy; {currentYear} Mộc Chanh. Tất cả các quyền được bảo lưu.
          </p>
          <div className="flex gap-4 text-text-muted">
            <a href="#" className="hover:text-action transition-colors">
              Facebook
            </a>
            <a href="#" className="hover:text-action transition-colors">
              Instagram
            </a>
            <a href="#" className="hover:text-action transition-colors">
              Twitter
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
