'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { addToCartAction } from '@/lib/actions/cart';
import Link from 'next/link';

interface ProductCardProps {
  name: string;
  price: number;
  salePrice?: number;
  image: string;
  rating?: number;
  reviewCount?: number;
  stockQuantity: number;
  badge?: string;
  slug: string;
  onAddToCart?: () => void;
  onViewDetails?: () => void;
  onStockUpdated?: (newStock: number) => void;
  category?: string;
  benefits?: string[];
  productId?: string;
}

export function ProductCard({
  name,
  price,
  salePrice,
  image,
  rating = 0,
  reviewCount = 0,
  stockQuantity,
  category,
  benefits = [],
  slug,
  onAddToCart,
  onStockUpdated,
  productId,
}: ProductCardProps) {
  const [isAddingToCart, setIsAddingToCart] = useState(false);
  const [localStock, setLocalStock] = useState(stockQuantity);
  const router = useRouter();

  const handleAddToCart = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (!productId) {
      console.error('Product ID not provided');
      return;
    }

    const previousStock = localStock;
    
    try {
      setIsAddingToCart(true);
      // Optimistic update
      setLocalStock(Math.max(0, localStock - 1));
      
      const result = await addToCartAction({
        product_id: productId,
        quantity: 1,
      });
      
      if (result.success) {
        onAddToCart?.();
        onStockUpdated?.(localStock - 1);
      } else if (result.error === 'Vui lòng đăng nhập') {
        // Not logged in - redirect to login with redirect parameter
        const currentPath = window.location.pathname;
        router.push(`/login?redirect=${encodeURIComponent(currentPath)}`);
        // Revert stock since add to cart failed
        setLocalStock(previousStock);
      } else {
        // Revert on other failure
        setLocalStock(previousStock);
        console.error('Failed to add to cart:', result.error);
      }
    } catch (error) {
      // Revert on error
      setLocalStock(previousStock);
      console.error('Error adding to cart:', error);
    } finally {
      setIsAddingToCart(false);
    }
  };
  const discount =
    salePrice && price > salePrice ? Math.round(((price - salePrice) / price) * 100) : 0;
  const isOutOfStock = localStock === 0;

  return (
    <div className="bg-white border border-(--input-border) rounded-2xl overflow-hidden hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
      {/* Product Image Container */}
      <div className="w-full h-48 relative overflow-hidden bg-linear-to-br from-(--soft-pale-moss) to-(--cream-white) flex items-center justify-center group">
        {image && image !== 'https://via.placeholder.com/300x300' ? (
          <Image
            src={image}
            alt={name}
            fill
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="text-center">
            <div className="text-4xl mb-2">🌿</div>
            <p className="text-xs text-(--sage-green) font-medium">{category || 'Sản phẩm'}</p>
          </div>
        )}

        {/* Category Badge */}
        {category && (
          <div className="absolute right-4 top-4 rounded-full bg-white/80 px-3 py-1 text-xs font-semibold text-[--sage-green]">
            {category}
          </div>
        )}

        {/* Discount Badge */}
        {discount > 0 && (
          <div className="absolute top-4 left-4 bg-red-500 text-white px-2 py-1 rounded-full text-xs font-semibold">
            -{discount}%
          </div>
        )}

        {/* Out of Stock Overlay */}
        {isOutOfStock && (
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
            <span className="text-white font-semibold">Hết hàng</span>
          </div>
        )}
      </div>

      {/* Product Info */}
      <div className="p-5">
        {/* Name */}
        <h3 className="font-bold text-lg text-(--forest-green) mb-2 line-clamp-2">
          {name}
        </h3>

        {/* Rating */}
        <div className="flex items-center gap-2 mb-3">
          <div className="flex text-(--sage-green)">
            {[...Array(5)].map((_, i) => (
              <span key={i} className="text-sm">
                {i < Math.floor(rating) ? '★' : '☆'}
              </span>
            ))}
          </div>
          <span className="text-xs text-gray-500">({reviewCount})</span>
        </div>

        {/* Benefits Tags */}
        {benefits.length > 0 && (
          <div className="flex flex-wrap gap-1 mb-4">
            {benefits.slice(0, 2).map((benefit, idx) => (
              <span
                key={idx}
                className="text-xs bg-(--soft-pale-moss) text-(--forest-green) px-2 py-1 rounded-full"
              >
                {benefit}
              </span>
            ))}
          </div>
        )}

        {/* Price and Stock */}
        <div className="flex justify-between items-center pt-3 border-t border-(--input-border) mb-4">
          <div>
            {salePrice ? (
              <>
                <span className="text-2xl font-bold text-(--forest-green)">
                  {(salePrice / 1000).toFixed(0)}k
                </span>
                <span className="text-xs text-gray-500 ml-1 line-through">
                  {(price / 1000).toFixed(0)}k
                </span>
              </>
            ) : (
              <>
                <span className="text-2xl font-bold text-(--forest-green)">
                  {(price / 1000).toFixed(0)}k
                </span>
                <span className="text-xs text-gray-500 ml-1">VND</span>
              </>
            )}
          </div>
          <span
            className={`text-xs font-semibold px-3 py-1 rounded-full ${
              isOutOfStock
                ? 'bg-red-100 text-red-700'
                : 'bg-green-100 text-green-700'
            }`}
          >
            {isOutOfStock ? `Hết (0)` : `Có sẵn (${localStock})`}
          </span>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3">
          <button
            onClick={handleAddToCart}
            disabled={isOutOfStock || isAddingToCart}
            className="flex-1 bg-(--forest-green) hover:bg-[#1E3D1A] disabled:bg-gray-400 text-white font-semibold py-3 rounded-lg transition-all duration-200 transform hover:scale-105 disabled:hover:scale-100 disabled:cursor-not-allowed shadow-md hover:shadow-lg"
          >
            {isAddingToCart ? '⏳' : '🛒'}
            <span className="ml-1">
              {isAddingToCart ? 'Đang thêm...' : 'Thêm giỏ'}
            </span>
          </button>
          <Link
            key={String(productId)}
            href={`/products/${String(slug)}`}
            className="flex-1"
          >
            <button
              className="w-full bg-(--soft-pale-moss) hover:bg-(--sage-green)/30 text-(--forest-green) font-semibold py-3 rounded-lg transition-all duration-200 border-2 border-(--forest-green) transform hover:scale-105 hover:shadow-md"
            >
              Xem chi tiết
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}
