import { mockProducts, type Product } from '@/lib/mockData';
import { ProductGrid } from './ProductGrid';

interface ServerProductListByCategoryProps {
  category?: string;
}

export async function ServerProductListByCategory({
  category,
}: ServerProductListByCategoryProps) {
  // Simulate server-side data fetching
  await new Promise((resolve) => setTimeout(resolve, 500));

  const filteredProducts = category
    ? mockProducts.filter((product) => product.category === category)
    : mockProducts;

  return (
    <div>
      <p className="text-sm text-gray-500 mb-6 italic">
        📊 Dữ liệu được tải từ server (Async Component, được tối ưu hóa cho SEO)
      </p>
      <ProductGrid products={filteredProducts} />
    </div>
  );
}
