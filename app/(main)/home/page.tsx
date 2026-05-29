import { Suspense } from 'react';
import Link from 'next/link';
import { listProductsAction } from '@/lib/actions/product';
import { listCategoriesAction } from '@/lib/actions/category';
import { Skeleton, ProductCardSkeleton } from '@/components/ui/Skeleton';
import { ProductCard } from '@/components/products/ProductCard';
import { ImageCarousel } from '../components/ImageCarousel';
import { BenefitsComponents, CTAComponents} from '../../components/Component';
import { CategoriesCarousel } from '../components/CategoriesCarousel';

async function FeaturedProducts() {
  const result = await listProductsAction({ limit: 8 });
  
  if (!result.success || !result.data) {
    return <div className="text-center text-red-600">Lỗi tải sản phẩm</div>;
  }

  const { products } = result.data;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {products.map((product: Record<string, unknown>) => (
        <Link
          key={String(product.id)}
          href={`/products/${String(product.slug)}`}
        >
          <ProductCard
            productId={String(product.id)}
            name={String(product.name)}
            price={Number(product.price)}
            salePrice={product.sale_price ? Number(product.sale_price) : undefined}
            image={Array.isArray(product.images) && product.images.length > 0 
              ? String(product.images[0]) 
              : 'https://via.placeholder.com/300x300'}
            rating={Number(product.rating) || 0}
            reviewCount={Number(product.reviewCount) || 0}
            stockQuantity={Number(product.stock_quantity)}
            category={String(product.category_name)}
          />
        </Link>
      ))}
    </div>
  );
}

async function CategoriesSection() {
  const result = await listCategoriesAction({});
  
  if (!result.success || !result.data) {
    return null;
  }

  const { categories } = result.data;

  return (
    <CategoriesCarousel 
      categories={categories.map((cat: Record<string, unknown>) => ({
        id: String(cat.id),
        name: String(cat.name),
        slug: String(cat.slug),
        image_url: cat.image_url ? String(cat.image_url) : undefined,
        description: cat.description ? String(cat.description) : undefined,
      }))} 
    />
  );
}

export default function HomePage() {
  return (
    <div className="min-h-screen bg-(--cream-white)">
      
      {/* Hero Section */}
      <section className="relative min-h-160 overflow-hidden bg-[linear-gradient(135deg,#FAF7F2_0%,#EEF2E8_55%,#F5F0E8_100%)]">
        <div className="absolute inset-0 dot-pattern opacity-40"></div>
        <div className="absolute -left-24 top-24 h-72 w-72 rounded-full bg-(--sage-green)/10 blur-3xl"></div>
        <div className="absolute -right-24 bottom-10 h-80 w-80 rounded-full bg-(--earthy-tan)/14 blur-3xl"></div>

        <div className="relative mx-auto grid min-h-160 max-w-7xl grid-cols-1 items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-20">
          <div className="max-w-2xl text-center lg:text-left">
            <div className="reveal inline-flex items-center gap-2 rounded-full border border-(--line-moss) bg-(--cream-white) px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-(--sage-green)">
              🌿
              Organic nutrition
            </div>

            <h1 className="reveal reveal-delay-1 mt-7 font-bold text-5xl tracking-tight text-(--forest-green) sm:text-6xl lg:text-[72px] lg:leading-[0.95]">
              Dinh Dưỡng
              <br className="hidden lg:block" /> Từ Thiên Nhiên
            </h1>

            <p className="reveal reveal-delay-2 mx-auto mt-6 max-w-xl text-base leading-8 text-(--sage-green) sm:text-lg lg:mx-0">
              Khám phá các sản phẩm bột dinh dưỡng, trà thảo mộc, hạt ngũ cốc và thức uống chăm sóc sức khỏe được tuyển chọn từ nguồn nguyên liệu sạch, lành và thuần tự nhiên.
            </p>

            <div className="reveal reveal-delay-3 mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row lg:justify-start">
              <Link href="/products" className="inline-flex h-12 w-full items-center justify-center rounded-xl bg-(--forest-green) px-7 text-sm font-bold text-white shadow-xl shadow-[#2D5A27]/20 transition-all hover:-translate-y-0.5 hover:bg-[#1E3D1A] sm:w-auto">
                Khám Phá Ngay
                →
              </Link>
              <a href="/about" className="inline-flex h-12 w-full items-center justify-center rounded-xl border border-(--sage-green) bg-(--cream-white) px-7 text-sm font-bold text-(--forest-green) transition-all hover:-translate-y-0.5 hover:bg-white sm:w-auto">Tìm Hiểu Thêm</a>
            </div>

            <div className="mt-10 grid grid-cols-3 gap-3 rounded-[28px] bg-(--milk-white) p-3">
              <div className="rounded-2xl bg-white/70 p-4 text-center">
                <p className="font-bold text-2xl text-(--forest-green)">100%</p>
                <p className="mt-1 text-xs font-medium text-(--sage-green)">Tự nhiên</p>
              </div>
              <div className="rounded-2xl bg-white/70 p-4 text-center">
                <p className="font-bold text-2xl text-(--forest-green)">24h</p>
                <p className="mt-1 text-xs font-medium text-(--sage-green)">Giao nhanh</p>
              </div>
              <div className="rounded-2xl bg-white/70 p-4 text-center">
                <p className="font-bold text-2xl text-(--forest-green)">4.9</p>
                <p className="mt-1 text-xs font-medium text-(--sage-green)">Đánh giá</p>
              </div>
            </div>
          </div>

          <div className="relative hidden min-h-130 items-center justify-center lg:flex">
            <ImageCarousel />
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 px-4 bg-bg-secondary">
        <div className="max-w-6xl mx-auto">
          <div className="mb-12">
            <h2 className="text-4xl font-bold text-action mb-2 font-general-sans">Sản Phẩm Nổi Bật</h2>
            <p className="text-text-muted">Những sản phẩm bán chạy được yêu thích nhất</p>
          </div>

          <Suspense fallback={
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[...Array(8)].map((_, i) => (
                <ProductCardSkeleton key={i} />
              ))}
            </div>
          }>
            <FeaturedProducts />
          </Suspense>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16 px-4 bg-bg-primary">
        <div className="max-w-6xl mx-auto">
          <div className="mb-12">
            <h2 className="text-4xl font-bold text-action mb-2 font-general-sans">Danh Mục Sản Phẩm</h2>
            <p className="text-text-muted">Tìm những loại sản phẩm phù hợp với bạn</p>
          </div>

          <Suspense fallback={
            <div className="grid grid-cols-4 gap-6">
              {[...Array(4)].map((_, i) => (
                <Skeleton key={i} className="h-64" />
              ))}
            </div>
          }>
            <CategoriesSection />
          </Suspense>
        </div>
      </section>

      {/* CTA Section */}
      <CTAComponents />

      {/* Benefits Section */}
      <BenefitsComponents />
    </div>
  );
}
