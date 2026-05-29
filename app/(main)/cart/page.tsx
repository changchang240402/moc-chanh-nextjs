'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { getCartAction, updateCartItemAction, removeFromCartAction } from '@/lib/actions/cart';

interface CartItem {
  id: string;
  product_id: string;
  user_id: string;
  quantity: number;
  products: {
    id: string;
    name: string;
    price: number;
    sale_price: number | null;
    category_name: string;
    images: string[] | null;
    is_active: boolean;
  } | null;
}

export default function CartPage() {
  const router = useRouter();
  const [items, setItems] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState<string | null>(null);

  const loadCart = async () => {
    try {
      const result = await getCartAction();
      if (result.success && result.data) {
        setItems(result.data.items as CartItem[]);
      } else if (result.error === 'Vui lòng đăng nhập') {
        // User not logged in, redirect to login
        router.push(`/login?redirect=/cart`);
      }
    } catch (error) {
      console.error('Failed to load cart:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    (async () => {
      await loadCart();
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleUpdateQuantity = async (productId: string, newQuantity: number) => {
    if (newQuantity < 1) return;

    setUpdating(productId);
    try {
      await updateCartItemAction({
        product_id: productId,
        quantity: newQuantity,
      });
      await loadCart();
    } catch (error) {
      console.error('Failed to update cart:', error);
    } finally {
      setUpdating(null);
    }
  };

  const handleDelete = async (productId: string) => {
    setUpdating(productId);
    try {
      await removeFromCartAction({
        product_id: productId,
      });
      await loadCart();
    } catch (error) {
      console.error('Failed to remove item:', error);
    } finally {
      setUpdating(null);
    }
  };

  const subtotal = items.reduce((sum, item) => sum + ((item.products?.sale_price || item.products?.price || 0) * item.quantity), 0);
  const shipping = 30000;
  const total = subtotal + shipping;

  if (loading) {
    return (
      <div className="min-h-screen bg-[linear-gradient(135deg,#FAF7F2_0%,#EEF2E8_55%,#F5F0E8_100%)] py-8">
        <div className="max-w-7xl mx-auto px-4">
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-32 bg-gray-200 rounded-2xl animate-pulse border-2 border-(--input-border)"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[linear-gradient(135deg,#FAF7F2_0%,#EEF2E8_55%,#F5F0E8_100%)] py-8">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-5xl md:text-6xl font-bold text-(--forest-green) mb-3">🛒 Giỏ hàng</h1>
          <p className="text-lg text-(--sage-green)">
            Quản lý sản phẩm của bạn
          </p>
          <div className="w-24 h-1 bg-(--forest-green) rounded-full mt-4"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart items */}
          <div className="lg:col-span-2">
            {items.length === 0 ? (
              <div className="text-center py-16 bg-white border-2 border-(--input-border) rounded-2xl">
                <p className="text-6xl mb-4">🛒</p>
                <p className="text-2xl font-bold text-(--forest-green) mb-2">Giỏ hàng trống</p>
                <p className="text-(--sage-green) text-lg mb-6">Hãy thêm sản phẩm để bắt đầu</p>
                <Link
                  href="/products"
                  className="inline-block px-6 py-2 bg-(--forest-green) text-white font-bold rounded-lg hover:bg-(--sage-green) transition-colors"
                >
                  ← Quay lại mua sắm
                </Link>
              </div>
            ) : (
              <div className="space-y-4">
                {items.map((item) => (
                  <div key={item.id} className="bg-white p-6 rounded-2xl border-2 border-(--input-border) hover:shadow-lg transition-all">
                    <div className="flex gap-6">
                      {/* Product Image */}
                      <div className="w-24 h-24 shrink-0 bg-gray-200 rounded-lg overflow-hidden">
                        {item.products?.images?.[0] && (
                          <Image
                            src={item.products.images[0]}
                            alt={item.products?.name}
                            width={96}
                            height={96}
                            className="w-full h-full object-cover"
                          />
                        )}
                      </div>

                      {/* Product Info */}
                      <div className="flex-1 flex flex-col justify-between">
                        <div>
                          <h3 className="text-lg font-bold text-(--forest-green)">{item.products?.name}</h3>
                          <p className="text-(--sage-green) text-sm">{item.products?.category_name}</p>
                        </div>
                        <p className="font-semibold text-(--forest-green)">
                          {(item.products?.sale_price || item.products?.price || 0).toLocaleString('vi-VN')} ₫
                        </p>
                      </div>

                      {/* Quantity & Actions */}
                      <div className="flex flex-col items-end justify-between">
                        <div className="flex items-center border-2 border-(--input-border) rounded-lg">
                          <button
                            onClick={() => handleUpdateQuantity(item.product_id, item.quantity - 1)}
                            disabled={item.quantity <= 1 || updating === item.product_id}
                            className="px-2 py-1 text-(--forest-green) disabled:opacity-50 hover:bg-(--soft-pale-moss)"
                          >
                            −
                          </button>
                          <span className="px-3 py-1 font-bold">{item.quantity}</span>
                          <button
                            onClick={() => handleUpdateQuantity(item.product_id, item.quantity + 1)}
                            disabled={updating === item.product_id}
                            className="px-2 py-1 text-(--forest-green) hover:bg-(--soft-pale-moss)"
                          >
                            +
                          </button>
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-(--forest-green)">
                            {((item.products?.sale_price || item.products?.price || 0) * item.quantity).toLocaleString('vi-VN')} ₫
                          </p>
                          <button
                            onClick={() => handleDelete(item.product_id)}
                            disabled={updating === item.product_id}
                            className="text-red-600 hover:text-red-700 text-lg mt-2 disabled:opacity-50"
                          >
                            {updating === item.product_id ? '⏳' : '🗑️'}
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Cart summary */}
          <div className="lg:col-span-1">
            <div className="bg-white p-8 rounded-2xl border-2 border-(--input-border) shadow-lg sticky top-20">
              <h2 className="text-2xl font-bold mb-6 text-(--forest-green) flex items-center gap-2">
                <span>📋</span> Tổng cộng
              </h2>
              <div className="space-y-4 mb-6">
                <div className="flex justify-between">
                  <span className="text-(--sage-green)">Tạm tính:</span>
                  <span className="font-semibold text-(--forest-green)">{subtotal.toLocaleString('vi-VN')} ₫</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-(--sage-green)">Vận chuyển:</span>
                  <span className="font-semibold text-(--forest-green)">{shipping.toLocaleString('vi-VN')} ₫</span>
                </div>
                <hr className="border-(--input-border)" />
                <div className="flex justify-between text-lg">
                  <span className="font-bold text-(--forest-green)">Tổng:</span>
                  <span className="font-bold text-(--forest-green)">{total.toLocaleString('vi-VN')} ₫</span>
                </div>
              </div>
              <button 
                onClick={() => router.push('/checkout')}
                disabled={items.length === 0} 
                className="w-full bg-(--forest-green) text-white py-3 rounded-lg hover:bg-(--sage-green) disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-semibold hover:shadow-lg"
              >
                ✓ Tiến hành thanh toán
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
