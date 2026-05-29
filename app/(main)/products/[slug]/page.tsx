'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { getProductBySlugAction, listProductsAction } from '@/lib/actions/product';
import { listProductReviewsAction } from '@/lib/actions/review';
import { addToCartAction } from '@/lib/actions/cart';
import { ProductCard } from '@/components/products/ProductCard';

interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  sale_price: number | null;
  stock_quantity: number;
  images: string[];
  category_id: string;
  category_name?: string;
  rating?: number;
  reviewCount?: number;
  benefits?: string[];
  ingredients?: string[];
  source?: string;
  created_at: string;
  updated_at: string;
}

interface Review {
  id: string;
  user_id: string;
  product_id: string;
  rating: number;
  comment: string;
  created_at: string;
  user?: {
    username: string;
    avatar_url?: string;
  };
}

export default function ProductDetailPage() {
  const params = useParams();
  const router = useRouter();
  const slug = params.slug as string;

  const [product, setProduct] = useState<Product | null>(null);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  const [carouselPage, setCarouselPage] = useState(0);
  const [addingToCart, setAddingToCart] = useState(false);

  useEffect(() => {
    const loadProduct = async () => {
      try {
        const result = await getProductBySlugAction(slug);
        if (result.success && result.data) {
          const productData = result.data as unknown as Product;
          setProduct(productData);

          // Load reviews for this product
          const reviewResult = await listProductReviewsAction(productData.id, { limit: 10 });
          if (reviewResult.success && reviewResult.data) {
            setReviews(reviewResult.data.reviews);
          }

          // Load related products from same category
          if (productData.category_id) {
            const relatedResult = await listProductsAction({
              category_id: productData.category_id,
              limit: 20,
            });
            if (relatedResult.success && relatedResult.data) {
              // Filter out current product and get first 20
              const filtered = (relatedResult.data.products as Product[]).filter(
                (p) => p.id !== productData.id
              );
              setRelatedProducts(filtered);
            }
          }
        }
      } catch (error) {
        console.error('Failed to load product:', error);
      } finally {
        setLoading(false);
      }
    };

    if (slug) {
      loadProduct();
    }
  }, [slug]);

  const handleAddToCart = async () => {
    if (!product) return;
    setAddingToCart(true);
    try {
      const result = await addToCartAction({
        product_id: product.id,
        quantity: quantity,
      });
      if (result.success) {
        // Success - navigate to cart
        router.push('/cart');
      } else if (result.error === 'Vui lòng đăng nhập') {
        // Not logged in - redirect to login with redirect parameter
        const currentSlug = params.slug as string;
        router.push(`/login?redirect=/products/${currentSlug}`);
      } else {
        alert(result.error || 'Thêm vào giỏ thất bại');
      }
    } catch (error) {
      console.error('Error adding to cart:', error);
      alert('Lỗi khi thêm vào giỏ hàng');
    } finally {
      setAddingToCart(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[linear-gradient(135deg,#FAF7F2_0%,#EEF2E8_55%,#F5F0E8_100%)] py-8">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="h-96 bg-gray-200 rounded-2xl animate-pulse"></div>
            <div className="space-y-4">
              <div className="h-8 bg-gray-200 rounded animate-pulse w-3/4"></div>
              <div className="h-6 bg-gray-200 rounded animate-pulse w-1/2"></div>
              <div className="h-32 bg-gray-200 rounded animate-pulse"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-[linear-gradient(135deg,#FAF7F2_0%,#EEF2E8_55%,#F5F0E8_100%)] py-8">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center py-16">
            <p className="text-6xl mb-4">🌿</p>
            <h1 className="text-3xl font-bold text-(--forest-green) mb-4">Sản phẩm không tồn tại</h1>
            <p className="text-(--sage-green) mb-8 text-lg">Sản phẩm bạn tìm kiếm không được tìm thấy.</p>
            <Link href="/products" className="inline-block px-8 py-3 bg-(--forest-green) text-white font-bold rounded-lg hover:bg-(--sage-green) transition-all duration-300">
              ← Quay lại danh sách sản phẩm
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const displayPrice = product.sale_price || product.price;
  const discount = product.sale_price 
    ? Math.round(((product.price - product.sale_price) / product.price) * 100)
    : 0;

  const images = Array.isArray(product.images) && product.images.length > 0 
    ? product.images 
    : ['https://via.placeholder.com/500x500'];

  return (
    <div className="min-h-screen bg-[linear-gradient(135deg,#FAF7F2_0%,#EEF2E8_55%,#F5F0E8_100%)] py-8">
      <div className="max-w-6xl mx-auto px-4">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 mb-8 text-(--sage-green)">
          <Link href="/home" className="hover:text-(--forest-green)">🏠 Trang chủ</Link>
          <span>/</span>
          <Link href="/products" className="hover:text-(--forest-green)">🛍️ Sản phẩm</Link>
          <span>/</span>
          <span className="text-(--forest-green) font-semibold">{product.name}</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
          {/* Images Section */}
          <div className="space-y-4">
            <div className="relative w-full h-96 bg-white rounded-2xl overflow-hidden border-2 border-(--input-border) shadow-lg">
              {discount > 0 && (
                <div className="absolute top-4 right-4 z-10 bg-(--forest-green) text-white px-4 py-2 rounded-full font-bold text-sm shadow-lg">
                  -{discount}%
                </div>
              )}
              <Image
                src={images[selectedImage]}
                alt={product.name}
                fill
                className="object-cover"
                priority
              />
            </div>

            {/* Thumbnails */}
            {images.length > 1 && (
              <div className="flex gap-2">
                {images.map((img: string, idx: number) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImage(idx)}
                    className={`w-20 h-20 rounded-lg border-2 overflow-hidden transition-all ${
                      selectedImage === idx
                        ? 'border-(--forest-green) shadow-lg'
                        : 'border-(--input-border) hover:border-(--sage-green)'
                    }`}
                  >
                    <Image
                      src={img}
                      alt={`${product.name} ${idx}`}
                      width={80}
                      height={80}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Details Section */}
          <div className="space-y-6">
            {/* Category */}
            {product.category_name && (
              <div>
                <span className="inline-block px-4 py-2 bg-(--soft-pale-moss) text-(--forest-green) rounded-full text-sm font-semibold">
                  📂 {product.category_name}
                </span>
              </div>
            )}

            {/* Name */}
            <div>
              <h1 className="text-4xl font-bold text-(--forest-green) mb-3">
                {product.name}
              </h1>
              <div className="flex items-center gap-3">
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className={i < Math.round(product.rating || 0) ? '⭐' : '☆'}>
                    </span>
                  ))}
                </div>
                <span className="text-(--sage-green)">
                  {product.rating || 0}/5 ({product.reviewCount || 0} đánh giá)
                </span>
              </div>
            </div>

            {/* Price */}
            <div className="space-y-2 pb-6 border-b-2 border-(--input-border)">
              <div className="flex items-baseline gap-3">
                <span className="text-3xl font-bold text-(--forest-green)">
                  {displayPrice.toLocaleString('vi-VN')}₫
                </span>
                {product.sale_price && (
                  <span className="text-lg text-(--sage-green) line-through">
                    {product.price.toLocaleString('vi-VN')}₫
                  </span>
                )}
              </div>
            </div>

            {/* Stock Status */}
            <div>
              {product.stock_quantity > 0 ? (
                <div className="flex items-center gap-2 text-(--forest-green) font-semibold">
                  <span className="text-2xl">✓</span>
                  <span>Còn {product.stock_quantity} sản phẩm</span>
                </div>
              ) : (
                <div className="flex items-center gap-2 text-red-600 font-semibold">
                  <span className="text-2xl">✗</span>
                  <span>Hết hàng</span>
                </div>
              )}
            </div>

            {/* Benefits */}
            {product.benefits && Array.isArray(product.benefits) && product.benefits.length > 0 && (
              <div className="space-y-2">
                <p className="font-bold text-(--forest-green)">🌿 Lợi ích:</p>
                <div className="flex flex-wrap gap-2">
                  {product.benefits.map((benefit: string, idx: number) => (
                    <span key={idx} className="px-3 py-1 bg-(--soft-pale-moss) text-(--forest-green) rounded-full text-sm">
                      {benefit}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity & Buttons */}
            <div className="space-y-4 pt-6 border-t-2 border-(--input-border)">
              <div className="flex items-center gap-4">
                <label className="font-bold text-(--forest-green)">Số lượng:</label>
                <div className="flex items-center border-2 border-(--input-border) rounded-lg">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    disabled={quantity <= 1}
                    className="px-4 py-2 text-(--forest-green) disabled:opacity-50 hover:bg-(--soft-pale-moss) transition-colors font-bold text-lg"
                  >
                    −
                  </button>
                  <input
                    type="number"
                    value={quantity}
                    onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                    className="w-16 text-center border-none outline-none py-2 bg-transparent font-bold"
                    min="1"
                    max={product.stock_quantity}
                  />
                  <button
                    onClick={() => setQuantity(Math.min(product.stock_quantity, quantity + 1))}
                    disabled={quantity >= product.stock_quantity}
                    className="px-4 py-2 text-(--forest-green) disabled:opacity-50 hover:bg-(--soft-pale-moss) transition-colors font-bold text-lg"
                  >
                    +
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <button
                  disabled={product.stock_quantity === 0}
                  className="py-3 border-2 border-(--forest-green) text-(--forest-green) font-bold rounded-lg hover:bg-(--soft-pale-moss) disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300"
                >
                  ❤️ Yêu thích
                </button>
                <button
                  onClick={handleAddToCart}
                  disabled={product.stock_quantity === 0 || addingToCart}
                  className="py-3 bg-(--forest-green) text-white font-bold rounded-lg hover:bg-(--sage-green) disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 hover:shadow-lg"
                >
                  {addingToCart ? '⏳ Đang thêm...' : `🛒 Thêm giỏ (${quantity})`}
                </button>
              </div>
            </div>

            {/* Share */}
            <div className="pt-6 border-t-2 border-(--input-border)">
              <p className="font-bold text-(--forest-green) mb-3">📤 Chia sẻ:</p>
              <div className="flex gap-3">
                <button className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors font-semibold">
                  Facebook
                </button>
                <button className="px-4 py-2 bg-sky-400 text-white rounded-lg hover:bg-sky-500 transition-colors font-semibold">
                  Twitter
                </button>
                <button className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors font-semibold">
                  Zalo
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Description & Reviews Section */}
        <div className="bg-white border-2 border-(--input-border) rounded-2xl p-8 shadow-lg mb-16">
          <div className="space-y-8">
            {/* Description */}
            <div>
              <h2 className="text-2xl font-bold text-(--forest-green) mb-4 flex items-center gap-2">
                <span>📋</span> Mô tả sản phẩm
              </h2>
              <p className="text-(--sage-green) leading-relaxed whitespace-pre-wrap">
                {product.description}
              </p>
            </div>

            {/* Product Details */}
            <div className="border-t-2 border-(--input-border) pt-8">
              <h2 className="text-2xl font-bold text-(--forest-green) mb-6 flex items-center gap-2">
                <span>ℹ️</span> Thông tin chi tiết
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Left Column */}
                <div className="space-y-4">
                  {/* Category */}
                  <div className="bg-(--soft-pale-moss) p-4 rounded-lg">
                    <p className="text-sm text-(--sage-green) font-semibold mb-1">📂 Danh mục</p>
                    <p className="text-lg font-bold text-(--forest-green)">{product.category_name || 'N/A'}</p>
                  </div>

                  {/* Stock */}
                  <div className="bg-(--soft-pale-moss) p-4 rounded-lg">
                    <p className="text-sm text-(--sage-green) font-semibold mb-1">📦 Tồn kho</p>
                    <p className="text-lg font-bold text-(--forest-green)">{product.stock_quantity} sản phẩm</p>
                  </div>

                </div>

                {/* Right Column */}
                <div className="space-y-4">
                  {/* Price */}
                  <div className="bg-(--soft-pale-moss) p-4 rounded-lg">
                    <p className="text-sm text-(--sage-green) font-semibold mb-1">💰 Giá gốc</p>
                    <p className="text-lg font-bold text-(--forest-green)">
                      {product.price.toLocaleString('vi-VN')}₫
                    </p>
                  </div>

                  {/* Rating */}
                  <div className="bg-(--soft-pale-moss) p-4 rounded-lg">
                    <p className="text-sm text-(--sage-green) font-semibold mb-1">⭐ Đánh giá</p>
                    <div className="flex items-center gap-2">
                      <div className="flex gap-1">
                        {[...Array(5)].map((_, i) => (
                          <span key={i} className={i < Math.round(product.rating || 0) ? '⭐' : '☆'}>
                          </span>
                        ))}
                      </div>
                      <span className="font-bold text-(--forest-green)">
                        {product.rating || 0}/5
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Ingredients */}
            {product.ingredients && Array.isArray(product.ingredients) && product.ingredients.length > 0 && (
              <div className="border-t-2 border-(--input-border) pt-8">
                <h2 className="text-2xl font-bold text-(--forest-green) mb-4 flex items-center gap-2">
                  <span>🧪</span> Thành phần
                </h2>
                <div className="bg-(--cream-white) border-2 border-(--input-border) rounded-lg p-6">
                  <ul className="space-y-2">
                    {product.ingredients.map((ingredient: string | {name: string; amount?: string}, idx: number) => (
                      <li key={idx} className="flex items-start gap-3 text-(--sage-green)">
                        <span className="text-(--forest-green) font-bold mt-1">✓</span>
                        <span>
                          {typeof ingredient === 'string' 
                            ? ingredient 
                            : `${ingredient.name}${ingredient.amount ? ` - ${ingredient.amount}` : ''}`
                          }
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {/* Source */}
            {product.source && (
              <div className="border-t-2 border-(--input-border) pt-8">
                <h2 className="text-2xl font-bold text-(--forest-green) mb-4 flex items-center gap-2">
                  <span>🌍</span> Nguồn gốc
                </h2>
                <div className="bg-(--soft-pale-moss) p-6 rounded-lg border-2 border-(--input-border)">
                  <p className="text-lg text-(--forest-green) font-semibold">{product.source}</p>
                </div>
              </div>
            )}

            {/* Benefits Section */}
            {product.benefits && Array.isArray(product.benefits) && product.benefits.length > 0 && (
              <div className="border-t-2 border-(--input-border) pt-8">
                <h2 className="text-2xl font-bold text-(--forest-green) mb-4 flex items-center gap-2">
                  <span>✨</span> Lợi ích chính
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {product.benefits.map((benefit: string, idx: number) => (
                    <div key={idx} className="bg-(--soft-pale-moss) p-4 rounded-lg border-2 border-(--input-border) hover:shadow-lg transition-all">
                      <p className="text-(--forest-green) font-semibold">🌿 {benefit}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Reviews */}
            <div className="border-t-2 border-(--input-border) pt-8">
              <h2 className="text-2xl font-bold text-(--forest-green) mb-6 flex items-center gap-2">
                <span>⭐</span> Đánh giá từ khách hàng ({reviews.length})
              </h2>
              
              {reviews.length > 0 ? (
                <div className="space-y-6">
                  {reviews.map((review) => (
                    <div key={review.id} className="bg-(--cream-white) p-6 rounded-lg border-2 border-(--input-border) hover:shadow-lg transition-all">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <p className="font-semibold text-(--forest-green) text-lg">
                            {review.user?.username || 'Khách hàng ẩn danh'}
                          </p>
                          <div className="flex items-center gap-3 mt-2">
                            <div className="flex gap-1">
                              {[...Array(5)].map((_, i) => (
                                <span key={i} className={i < review.rating ? '⭐' : '☆'} title={`${review.rating}/5`}>
                                </span>
                              ))}
                            </div>
                            <span className="text-sm text-(--sage-green)">
                              {new Date(review.created_at).toLocaleDateString('vi-VN')}
                            </span>
                          </div>
                        </div>
                        <div className="bg-(--forest-green) text-white px-3 py-1 rounded-full font-bold text-sm">
                          {review.rating}/5
                        </div>
                      </div>
                      <p className="text-(--sage-green) leading-relaxed">{review.comment}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <p className="text-4xl mb-3">😊</p>
                  <p className="text-lg text-(--sage-green)">Chưa có đánh giá nào. Hãy là người đầu tiên đánh giá!</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Related Products */}
        <div className="mt-16 pt-12 border-t-2 border-(--input-border)">
          <h2 className="text-3xl font-bold text-(--forest-green) mb-8 flex items-center gap-2">
            <span>🌱</span> Sản phẩm liên quan
          </h2>
          
          {relatedProducts.length > 0 ? (
            <div className="relative">
              {/* Carousel */}
              <div className="overflow-hidden">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {relatedProducts.slice(carouselPage * 4, (carouselPage + 1) * 4).map((relProduct: Product) => (
                    <div key={relProduct.id}>
                      <ProductCard
                      productId={String(relProduct.id)}
                      name={String(relProduct.name)}
                      price={Number(relProduct.price)}
                      salePrice={relProduct.sale_price ? Number(relProduct.sale_price) : undefined}
                      image={Array.isArray(relProduct.images) && relProduct.images.length > 0 
                        ? String(relProduct.images[0]) 
                        : 'https://via.placeholder.com/300x300'}
                      rating={Number(relProduct.rating) || 0}
                      reviewCount={Number(relProduct.reviewCount) || 0}
                      stockQuantity={Number(relProduct.stock_quantity)}
                      category={String(relProduct.category_name)}
                      slug={String(relProduct.slug)}
                    />
                  </div>
                  ))}
                </div>
              </div>

              {/* Navigation */}
              {Math.ceil(relatedProducts.length / 4) > 1 && (
                <div className="flex items-center justify-center gap-4 mt-8">
                  <button
                    onClick={() => setCarouselPage(Math.max(0, carouselPage - 1))}
                    disabled={carouselPage === 0}
                    className="w-12 h-12 rounded-full bg-(--soft-pale-moss) text-(--forest-green) font-bold text-xl hover:bg-(--sage-green) disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 hover:shadow-lg border-2 border-(--input-border)"
                  >
                    ←
                  </button>

                  <div className="flex gap-2">
                    {Array.from({ length: Math.ceil(relatedProducts.length / 4) }, (_, i) => (
                      <button
                        key={i}
                        onClick={() => setCarouselPage(i)}
                        className={`w-3 h-3 rounded-full transition-all duration-300 ${
                          carouselPage === i
                            ? 'bg-(--forest-green) w-8'
                            : 'bg-(--input-border) hover:bg-(--sage-green)'
                        }`}
                      />
                    ))}
                  </div>

                  <button
                    onClick={() => setCarouselPage(Math.min(Math.ceil(relatedProducts.length / 4) - 1, carouselPage + 1))}
                    disabled={carouselPage >= Math.ceil(relatedProducts.length / 4) - 1}
                    className="w-12 h-12 rounded-full bg-(--soft-pale-moss) text-(--forest-green) font-bold text-xl hover:bg-(--sage-green) disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 hover:shadow-lg border-2 border-(--input-border)"
                  >
                    →
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-4xl mb-3">🌿</p>
              <p className="text-lg text-(--sage-green)">Không có sản phẩm liên quan</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
