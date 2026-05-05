'use client';

import { useEffect, useState } from 'react';
import { mockProducts, type Product } from '@/lib/mockData';

interface ClientProductListProps {
  limit?: number;
  category?: string;
}

export function ClientProductList({ limit = 8, category }: ClientProductListProps) {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Simulate client-side data fetching
    const fetchProducts = async () => {
      try {
        setLoading(true);
        // Simulate network delay
        await new Promise((resolve) => setTimeout(resolve, 800));

        let filteredProducts = mockProducts;

        if (category) {
          filteredProducts = filteredProducts.filter((p) => p.category === category);
        }

        setProducts(filteredProducts.slice(0, limit));
        setError(null);
      } catch (err) {
        setError('Failed to load products');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [limit, category]);

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[...Array(limit)].map((_, i) => (
          <div
            key={i}
            className="bg-white border border-(--input-border) rounded-2xl overflow-hidden animate-pulse"
          >
            <div className="w-full h-48 bg-(--soft-pale-moss)"></div>
            <div className="p-5">
              <div className="h-4 bg-(--input-border) rounded mb-3"></div>
              <div className="h-4 bg-(--input-border) rounded mb-3"></div>
              <div className="h-4 bg-(--input-border) rounded w-2/3"></div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-12">
        <p className="text-red-600 font-medium">{error}</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {products.map((product) => (
        <div
          key={product.id}
          className="bg-white border border-(--input-border) rounded-2xl overflow-hidden hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1"
        >
          {/* Product Image Placeholder */}
          <div className="w-full h-48 bg-linear-to-br from-(--soft-pale-moss) to-(--cream-white) flex items-center justify-center relative overflow-hidden">
            <div className="text-center">
              <div className="text-4xl mb-2">🌿</div>
              <p className="text-xs text-(--sage-green) font-medium">{product.category}</p>
            </div>
          </div>

          {/* Product Info */}
          <div className="p-5">
            <h3 className="font-bold text-lg text-(--forest-green) mb-2 line-clamp-2">
              {product.name}
            </h3>

            <p className="text-sm text-gray-600 mb-3 line-clamp-2 h-10">
              {product.description}
            </p>

            {/* Rating */}
            <div className="flex items-center gap-2 mb-3">
              <div className="flex text-(--sage-green)">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-sm">
                    {i < Math.floor(product.rating) ? '★' : '☆'}
                  </span>
                ))}
              </div>
              <span className="text-xs text-gray-500">({product.reviews})</span>
            </div>

            {/* Benefits Tags */}
            <div className="flex flex-wrap gap-1 mb-4">
              {product.benefits.slice(0, 2).map((benefit, idx) => (
                <span
                  key={idx}
                  className="text-xs bg-(--soft-pale-moss) text-(--forest-green) px-2 py-1 rounded-full"
                >
                  {benefit}
                </span>
              ))}
            </div>

            {/* Price and Stock */}
            <div className="flex justify-between items-center pt-3 border-t border-(--input-border)">
              <div>
                <span className="text-2xl font-bold text-(--forest-green)">
                  {(product.price / 1000).toFixed(0)}k
                </span>
                <span className="text-xs text-gray-500 ml-1">VND</span>
              </div>
              <span
                className={`text-xs font-semibold px-3 py-1 rounded-full ${
                  product.inStock
                    ? 'bg-green-100 text-green-700'
                    : 'bg-red-100 text-red-700'
                }`}
              >
                {product.inStock ? 'In Stock' : 'Out'}
              </span>
            </div>

            {/* Action Button */}
            <button className="w-full mt-4 bg-(--forest-green) text-white font-semibold py-2 rounded-lg hover:bg-(--sage-green) transition-colors duration-200">
              Xem Chi Tiết
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
