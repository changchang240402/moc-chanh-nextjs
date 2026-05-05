import { type Product } from '@/lib/mockData';

interface ProductGridProps {
  products: Product[];
}

export function ProductGrid({ products }: ProductGridProps) {
  if (products.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="text-5xl mb-4">🔍</div>
        <h3 className="text-2xl font-bold text-(--forest-green) mb-2">
          Không tìm thấy sản phẩm
        </h3>
        <p className="text-gray-600 mb-6">
          Hãy thử tìm kiếm hoặc lọc lại danh mục để xem các sản phẩm khác.
        </p>
        <a
          href="/home/products"
          className="inline-block px-6 py-2 bg-(--forest-green) text-white font-semibold rounded-lg hover:bg-(--sage-green) transition-colors"
        >
          Xem Tất Cả Sản Phẩm
        </a>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {products.map((product) => (
        <div
          key={product.id}
          className="bg-white border border-(--input-border) rounded-2xl overflow-hidden hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 group"
        >
          {/* Product Image */}
          <div className="w-full h-48 bg-linear-to-br from-(--soft-pale-moss) to-(--cream-white) flex items-center justify-center relative overflow-hidden group-hover:from-(--sage-green) group-hover:to-(--soft-pale-moss) transition-colors">
            <div className="text-center">
              <div className="text-5xl mb-2 group-hover:scale-110 transition-transform">
                {getCategoryIcon(product.category)}
              </div>
              <p className="text-xs text-(--forest-green) font-medium">
                {getCategoryName(product.category)}
              </p>
            </div>
          </div>

          {/* Product Info */}
          <div className="p-5">
            <h3 className="font-bold text-lg text-(--forest-green) mb-2 line-clamp-2 group-hover:text-(--sage-green) transition-colors">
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

            {/* Source */}
            <div className="mb-4 pb-3 border-t border-(--input-border) pt-3">
              <p className="text-xs text-gray-500">
                <span className="font-semibold">Nguồn: </span>
                {product.source}
              </p>
            </div>

            {/* Price and Stock */}
            <div className="flex justify-between items-center mb-4">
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
                {product.inStock ? 'Còn Hàng' : 'Hết Hàng'}
              </span>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-2">
              <button className="flex-1 bg-(--forest-green) text-white font-semibold py-2 rounded-lg hover:bg-(--sage-green) transition-colors">
                Mua Ngay
              </button>
              <button className="flex-1 border-2 border-(--sage-green) text-(--forest-green) font-semibold py-2 rounded-lg hover:bg-(--soft-pale-moss) transition-colors">
                Chi Tiết
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

function getCategoryIcon(category: string): string {
  const icons: Record<string, string> = {
    supplement: '💊',
    beverage: '🥤',
    powder: '🥄',
    tea: '🍵',
    other: '🌿',
  };
  return icons[category] || '🌿';
}

function getCategoryName(category: string): string {
  const names: Record<string, string> = {
    supplement: 'Thực Phẩm Bổ Sung',
    beverage: 'Thức Uống Chức Năng',
    powder: 'Bột Dinh Dưỡng',
    tea: 'Trà Thảo Dược',
    other: 'Sản Phẩm Khác',
  };
  return names[category] || 'Sản Phẩm';
}
