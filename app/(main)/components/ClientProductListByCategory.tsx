'use client';

import { useEffect, useState } from 'react';
import { mockProducts, type Product } from '@/lib/mockData';
import { ProductGrid } from './ProductGrid';

interface ClientProductListByCategoryProps {
  category?: string;
}

export function ClientProductListByCategory({
  category,
}: ClientProductListByCategoryProps) {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate client-side data fetching
    const timer = setTimeout(() => {
      const filteredProducts = category
        ? mockProducts.filter((product) => product.category === category)
        : mockProducts;
      setProducts(filteredProducts);
      setLoading(false);
    }, 800);

    return () => clearTimeout(timer);
  }, [category]);

  if (loading) {
    return (
      <div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[...Array(8)].map((_, i) => (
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
      </div>
    );
  }

  return (
    <div>
      <p className="text-sm text-gray-500 mb-6 italic">
        ⚡ Dữ liệu được tải từ client (Client Component, cho phép tương tác ngay lập tức)
      </p>
      <ProductGrid products={products} />
    </div>
  );
}
