'use client';

import { useEffect, useState } from 'react';
import { listProductsAction } from '@/lib/actions/product';
import { listCategoriesAction } from '@/lib/actions/category';
import { Button } from '@/components/ui/Button';
import { Card, CardContent } from '@/components/ui';
import { ProductCard } from '@/components/products/ProductCard';
import { ProductCardSkeleton } from '@/components/ui/Skeleton';
import Link from 'next/link';

interface Category {
  id: string;
  name: string;
  slug: string;
  description?: string;
}

interface Product {
  id: string;
  name: string;
  price: number;
  sale_price: number | null;
  slug: string;
  images: string[];
  stock_quantity: number;
}

export default function CategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [categoryProducts, setCategoryProducts] = useState<Record<string, number>>({});

  useEffect(() => {
    const loadData = async () => {
      try {
        // Load all categories
        const catResult = await listCategoriesAction({});
        if (catResult.success && catResult.data) {
          const cats = catResult.data.categories as unknown as Category[];
          setCategories(cats);

          // Load product counts for each category
          const counts: Record<string, number> = {};
          for (const cat of cats) {
            const prodResult = await listProductsAction({
              category_id: cat.id,
              limit: 100,
            });
            if (prodResult.success && prodResult.data) {
              counts[cat.id] = prodResult.data.total;
            }
          }
          setCategoryProducts(counts);

          // Load products for first category by default
          if (cats.length > 0) {
            const firstCatProducts = await listProductsAction({
              category_id: cats[0].id,
              limit: 12,
            });
            if (firstCatProducts.success && firstCatProducts.data) {
              setProducts(firstCatProducts.data.products as unknown as Product[]);
              setSelectedCategory(cats[0].id);
            }
          }
        }
      } catch (error) {
        console.error('Failed to load categories:', error);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  const handleCategoryClick = async (categoryId: string) => {
    setSelectedCategory(categoryId);
    setLoading(true);

    try {
      const result = await listProductsAction({
        category_id: categoryId,
        limit: 12,
      });
      if (result.success && result.data) {
        setProducts(result.data.products as unknown as Product[]);
      }
    } catch (error) {
      console.error('Failed to load products:', error);
    } finally {
      setLoading(false);
    }
  };

  if (!loading && categories.length === 0) {
    return (
      <div className="min-h-screen bg-bg-secondary py-8">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center py-16">
            <h1 className="text-2xl font-bold text-text-primary mb-4">Không tìm thấy danh mục</h1>
            <p className="text-text-muted mb-6">Hiện tại chúng tôi chưa có danh mục sản phẩm nào.</p>
            <Link href="/home">
              <Button variant="primary">← Quay lại trang chủ</Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-bg-secondary py-8">
      <div className="max-w-6xl mx-auto px-4">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-action mb-2 font-general-sans">Danh mục sản phẩm</h1>
          <p className="text-text-muted">
            Khám phá {categories.length} danh mục sản phẩm từ thiên nhiên
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mb-12">
          {/* All Categories Button */}
          <button
            onClick={() => setSelectedCategory(null)}
            className={`p-6 rounded-lg text-center transition-all ${
              selectedCategory === null
                ? 'bg-action text-white shadow-lg'
                : 'bg-white border-2 border-border text-text-primary hover:border-action'
            }`}
          >
            <div className="text-4xl mb-3">📦</div>
            <h3 className="font-semibold mb-1">Tất cả</h3>
            <p className={`text-sm ${selectedCategory === null ? 'text-white' : 'text-text-muted'}`}>
              {categories.reduce((sum, cat) => sum + (categoryProducts[cat.id] || 0), 0)} sản phẩm
            </p>
          </button>

          {/* Category Buttons */}
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => handleCategoryClick(category.id)}
              className={`p-6 rounded-lg text-center transition-all ${
                selectedCategory === category.id
                  ? 'bg-action text-white shadow-lg'
                  : 'bg-white border-2 border-border text-text-primary hover:border-action'
              }`}
            >
              <div className="text-4xl mb-3">🌿</div>
              <h3 className="font-semibold mb-1 line-clamp-2">{category.name}</h3>
              <p className={`text-sm ${selectedCategory === category.id ? 'text-white' : 'text-text-muted'}`}>
                {categoryProducts[category.id] || 0} sản phẩm
              </p>
            </button>
          ))}
        </div>

        {/* Products Section */}
        <div>
          <h2 className="text-2xl font-bold text-text-primary mb-6 font-general-sans">
            {selectedCategory
              ? categories.find((c) => c.id === selectedCategory)?.name || 'Sản phẩm'
              : 'Tất cả sản phẩm'}
          </h2>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[...Array(12)].map((_, i) => (
                <ProductCardSkeleton key={i} />
              ))}
            </div>
          ) : products.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {products.map((product: Product) => (
                <Link key={product.id} href={`/products/${product.slug}`}>
                  <ProductCard
                    name={product.name}
                    price={product.price}
                    salePrice={product.sale_price ?? undefined}
                    image={Array.isArray(product.images) && product.images.length > 0
                      ? product.images[0]
                      : 'https://via.placeholder.com/300x300'}
                    rating={4.5}
                    reviewCount={0}
                    stockQuantity={product.stock_quantity}
                    onAddToCart={() => console.log('Add to cart')}
                  />
                </Link>
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <p className="text-lg text-text-muted mb-6">Không có sản phẩm nào trong danh mục này</p>
              <Link href="/products">
                <Button variant="secondary">Xem tất cả sản phẩm</Button>
              </Link>
            </div>
          )}
        </div>

        {/* Info Section */}
        <section className="mt-16 pt-8 border-t border-border">
          <h2 className="text-2xl font-bold text-text-primary mb-8 font-general-sans">Tìm hiểu thêm</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: '✓',
                title: 'Chất lượng đảm bảo',
                description: 'Mỗi sản phẩm đều được kiểm tra chất lượng nghiêm ngặt',
              },
              {
                icon: '🌱',
                title: '100% Thiên nhiên',
                description: 'Tất cả sản phẩm của chúng tôi hoàn toàn từ thiên nhiên',
              },
              {
                icon: '🚚',
                title: 'Giao hàng nhanh',
                description: 'Giao hàng toàn quốc trong 24-48 giờ',
              },
            ].map((info, idx) => (
              <Card key={idx}>
                <CardContent className="p-6 text-center">
                  <p className="text-4xl mb-4">{info.icon}</p>
                  <h3 className="font-bold text-text-primary mb-2">{info.title}</h3>
                  <p className="text-text-muted">{info.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
