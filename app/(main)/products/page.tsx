'use client';

import { useState, useEffect, useTransition, Suspense, useRef } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { listProductsAction } from '@/lib/actions/product';
import { listCategoriesAction } from '@/lib/actions/category';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { ProductCard } from '@/components/products/ProductCard';
import { ProductCardSkeleton } from '@/components/ui/Skeleton';
import { BenefitsComponents } from '@/app/components/Component';

interface Product {
  id: string;
  name: string;
  price: number;
  sale_price: number | null;
  slug: string;
  images: string[];
  stock_quantity: number;
  rating?: number;
  reviewCount?: number;
}

interface Category {
  id: string;
  name: string;
  slug: string;
}

function ProductsContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [isPending,startTransition] = useTransition();
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [sortBy, setSortBy] = useState('newest');
  const [currentPage, setCurrentPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [activeSearchTerm, setActiveSearchTerm] = useState('');

  const itemsPerPage = 12;
  const hasInitialized = useRef(false);
  const lastFetchKey = useRef<string>('');
  const categoriesLoaded = useRef(false);

  // Load categories ONLY once on mount
  useEffect(() => {
    if (categoriesLoaded.current) return;
    categoriesLoaded.current = true;

    const loadCategories = async () => {
      try {
        const catResult = await listCategoriesAction({});
        if (catResult.success && catResult.data) {
          setCategories(catResult.data.categories);
          
          // Nếu URL có category query param (slug), tìm ID tương ứng
          const slug = searchParams.get('category');
          if (slug && catResult.data.categories.length > 0) {
            const foundCategory = catResult.data.categories.find(
              (cat: Category) => cat.slug === slug
            );
            if (foundCategory) {
              setSelectedCategory(foundCategory.id);
              // Nếu có category từ URL, skip load products (category effect sẽ handle)
              return;
            }
          }
          // URL không có category, reset về all và trigger load products
          setSelectedCategory('');
        }
      } catch (error) {
        console.error('Failed to load categories:', error);
      }
    };

    loadCategories();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // Only run once on mount

  // Load products ONLY when filters change (not on category state change)
  useEffect(() => {
    // Nếu URL có category param, skip load products (vì category effect đã set selectedCategory)
    const hasUrlCategory = searchParams.get('category');
    if (hasUrlCategory && !selectedCategory) {
      // Category vừa được set từ URL, chờ cho selectedCategory update
      return;
    }

    // Create a key to track if this combination has been fetched
    const fetchKey = `${activeSearchTerm}|${selectedCategory}|${currentPage}|${sortBy}`;
    
    // Skip if same fetch key (meaning nothing changed)
    if (lastFetchKey.current === fetchKey && hasInitialized.current) {
      return;
    }
    
    lastFetchKey.current = fetchKey;

    const loadProducts = async () => {
      setLoading(true);
      try {
        const result = await listProductsAction({
          search: activeSearchTerm || undefined,
          category_id: selectedCategory || undefined,
          page: currentPage,
          limit: itemsPerPage,
        });

        if (result.success && result.data) {
          const productsData = result.data.products as Product[];
          const sorted = [...productsData];

          // Apply sorting
          if (sortBy === 'price-low') {
            sorted.sort((a: Product, b: Product) => (a.sale_price || a.price) - (b.sale_price || b.price));
          } else if (sortBy === 'price-high') {
            sorted.sort((a: Product, b: Product) => (b.sale_price || b.price) - (a.sale_price || a.price));
          }

          setProducts(sorted);
          setTotal(result.data.total);
        }
      } catch (error) {
        console.error('Failed to load products:', error);
      } finally {
        setLoading(false);
        hasInitialized.current = true;
      }
    };

    loadProducts();
  }, [activeSearchTerm, selectedCategory, currentPage, sortBy, searchParams]);

  const totalPages = Math.ceil(total / itemsPerPage);
  const categoryOptions = categories.map((cat: Category) => ({
    value: cat.id,
    label: cat.name,
  }));

  return (
    <div className="min-h-screen bg-bg-secondary py-8 bg-[linear-gradient(135deg,#FAF7F2_0%,#EEF2E8_55%,#F5F0E8_100%)]">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-5xl md:text-6xl font-bold text-(--forest-green) mb-3">Sản Phẩm</h1>
          <p className="text-lg text-(--sage-green)">
            Khám phá {total} sản phẩm từ thiên nhiên
          </p>
          <div className="w-24 h-1 bg-(--forest-green) rounded-full mt-4"></div>
        </div>

        {/* Filters */}
        <div className="bg-white border border-(--input-border) rounded-2xl p-8 mb-12 hover:shadow-lg transition-all duration-300">
          <div className="flex items-center justify-center gap-3 mb-6">
            <span className="text-2xl">🔍</span>
            <h2 className="text-xl font-bold text-(--forest-green)">Bộ Lọc & Tìm Kiếm</h2>
          </div>
          
          <div className="flex justify-center">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 w-full max-w-5xl">
            <div className="flex gap-2 lg:col-span-2">
              <Input
                placeholder="Tìm kiếm sản phẩm..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    setActiveSearchTerm(searchTerm);
                    setCurrentPage(1);
                  }
                }}
                className="rounded-lg border-2 border-(--input-border) focus:border-(--forest-green) transition-colors flex-1"
              />
              <button
                onClick={() => {
                  setActiveSearchTerm(searchTerm);
                  setCurrentPage(1);
                }}
                className="px-4 py-2 bg-(--forest-green) text-white font-semibold rounded-lg hover:bg-(--sage-green) transition-all duration-300 hover:shadow-lg border border-(--forest-green)"
              >
                🔎
              </button>
            </div>

            <Select
              options={[{ value: '', label: '📂 Tất cả danh mục' }, ...categoryOptions]}
              value={selectedCategory}
              onChange={(e) => {
                startTransition(() => {
                  setSelectedCategory(e.target.value);
                  setCurrentPage(1);
                  router.push('/products');
                });
              }}
              className="rounded-lg border-2 border-(--input-border) focus:border-(--forest-green)"
            />

            <Select
              options={[
                { value: 'newest', label: '✨ Mới nhất' },
                { value: 'price-low', label: '💰 Giá thấp tới cao' },
                { value: 'price-high', label: '💎 Giá cao tới thấp' },
              ]}
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="rounded-lg border-2 border-(--input-border) focus:border-(--forest-green)"
            />

            <button
              onClick={() => {
                setSearchTerm('');
                setActiveSearchTerm('');
                setSelectedCategory('');
                setSortBy('newest');
                setCurrentPage(1);
              }}
              className="px-6 py-2 bg-(--soft-pale-moss) text-(--forest-green) font-semibold rounded-lg hover:bg-(--sage-green)/10 transition-all duration-300 border border-(--input-border) hover:border-(--sage-green)"
            >
              ↻ Xóa bộ lọc
            </button>
            </div>
          </div>
        </div>

        {/* Products Grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[...Array(12)].map((_, i) => (
              <ProductCardSkeleton key={i} />
            ))}
          </div>
        ) : products.length > 0 ? (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {products.map((product: Product) => (
                <ProductCard
                  key={product.id}
                  productId={product.id}
                  name={product.name}
                  price={product.price}
                  salePrice={product.sale_price ?? undefined}
                  image={Array.isArray(product.images) && product.images.length > 0 
                    ? product.images[0] 
                    : 'https://via.placeholder.com/300x300'}
                  rating={product.rating || 0}
                  reviewCount={product.reviewCount || 0}
                  stockQuantity={Number(product.stock_quantity)}
                  slug={String(product.slug)}
                />
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex flex-col items-center gap-8 mt-16">
                <div className="w-24 h-1 bg-(--forest-green) rounded-full opacity-30"></div>
                
                <div className="flex items-center justify-center gap-3 flex-wrap">
                  <button
                    onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                    disabled={currentPage === 1}
                    className="w-12 h-12 rounded-full bg-(--soft-pale-moss) text-(--forest-green) font-bold text-lg hover:bg-(--sage-green) disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 hover:shadow-lg border border-(--input-border) hover:border-(--forest-green)"
                  >
                    ←
                  </button>

                  <div className="flex items-center gap-2">
                    {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                      const page = i + 1;
                      return (
                        <button
                          key={page}
                          onClick={() => setCurrentPage(page)}
                          className={`w-10 h-10 rounded-full font-semibold text-sm transition-all duration-300 border-2 ${
                            currentPage === page
                              ? 'bg-(--forest-green) text-white border-(--forest-green) shadow-lg'
                              : 'bg-white text-(--forest-green) border-(--input-border) hover:border-(--forest-green) hover:shadow-md'
                          }`}
                        >
                          {page}
                        </button>
                      );
                    })}
                  </div>

                  <button
                    onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                    disabled={currentPage === totalPages}
                    className="w-12 h-12 rounded-full bg-(--soft-pale-moss) text-(--forest-green) font-bold text-lg hover:bg-(--sage-green) disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 hover:shadow-lg border border-(--input-border) hover:border-(--forest-green)"
                  >
                    →
                  </button>
                </div>

                <p className="text-sm text-(--sage-green) font-medium">
                  Trang {currentPage} trong {totalPages} • {total} sản phẩm
                </p>
              </div>
            )}
          </>
        ) : (
          <div className="bg-white border border-(--input-border) rounded-2xl p-16 text-center hover:shadow-lg transition-all duration-300">
            <p className="text-6xl mb-4">🌿</p>
            <p className="text-2xl font-bold text-(--forest-green) mb-2">Không tìm thấy sản phẩm</p>
            <p className="text-(--sage-green) mb-8">Hãy thử thay đổi tiêu chí tìm kiếm hoặc xóa bộ lọc</p>
            <button
              onClick={() => {
                setSearchTerm('');
                setSelectedCategory('');
                setSortBy('newest');
              }}
              className="px-8 py-3 bg-(--forest-green) text-white font-bold rounded-lg hover:bg-(--sage-green) transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              ↻ Xóa tất cả bộ lọc
            </button>
          </div>
        )}
      </div>
      <BenefitsComponents/>
    </div>
  );
}

export default function ProductsPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center">Đang tải...</div>}>
      <ProductsContent />
    </Suspense>
  );
}
