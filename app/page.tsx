'use client';

import { Navbar, Footer } from '@/components/shared';
import { ProductCard } from '@/components/products';
import { Button } from '@/components/ui';

export default function Home() {
  const featuredProducts = [
    {
      name: 'Trà Tâm Bình Dâu Dẻo',
      price: 45000,
      salePrice: 35000,
      image: 'https://via.placeholder.com/300x300?text=Product+1',
      rating: 5,
      reviewCount: 120,
      stockQuantity: 50,
      badge: 'Bán chạy',
    },
    {
      name: 'Nước Ép Dưa Leo Tươi',
      price: 60000,
      salePrice: 45000,
      image: 'https://via.placeholder.com/300x300?text=Product+2',
      rating: 4,
      reviewCount: 85,
      stockQuantity: 30,
    },
    {
      name: 'Mật Ong Nguyên Chất',
      price: 150000,
      image: 'https://via.placeholder.com/300x300?text=Product+3',
      rating: 5,
      reviewCount: 200,
      stockQuantity: 25,
    },
    {
      name: 'Bột Cacao Hữu Cơ',
      price: 80000,
      salePrice: 65000,
      image: 'https://via.placeholder.com/300x300?text=Product+4',
      rating: 4,
      reviewCount: 95,
      stockQuantity: 40,
      badge: 'Mới',
    },
  ];

  return (
    <>
      <Navbar />
      
      <main>
        {/* Hero Section */}
        <section className="bg-linear-to-br from-bg-primary to-bg-secondary py-20">
          <div className="max-w-7xl mx-auto px-4 text-center">
            <h1 className="text-5xl font-bold text-text-primary mb-6">
              Thực Phẩm Dinh Dưỡng Từ Thiên Nhiên
            </h1>
            <p className="text-xl text-text-muted mb-8 max-w-2xl mx-auto">
              Tìm hiểu những lợi ích sức khỏe tuyệt vời từ những sản phẩm 100% tự nhiên, không chứa hóa chất
            </p>
            <Button variant="primary" size="lg">
              Khám Phá Sản Phẩm
            </Button>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4">
            <h2 className="text-4xl font-bold text-text-primary text-center mb-12">
              Tại Sao Chọn Mộc Chanh?
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { icon: '🌿', title: '100% Tự Nhiên', desc: 'Không hóa chất, không phụ gia' },
                { icon: '✓', title: 'Chất Lượng Cao', desc: 'Kiểm định kỹ càng, đảm bảo an toàn' },
                { icon: '🚚', title: 'Giao Hàng Nhanh', desc: 'Vận chuyển toàn quốc trong 1-2 ngày' },
              ].map((benefit, idx) => (
                <div key={idx} className="text-center">
                  <div className="text-5xl mb-4">{benefit.icon}</div>
                  <h3 className="text-xl font-semibold text-text-primary mb-2">{benefit.title}</h3>
                  <p className="text-text-muted">{benefit.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Products */}
        <section className="py-16 bg-bg-secondary">
          <div className="max-w-7xl mx-auto px-4">
            <h2 className="text-4xl font-bold text-text-primary mb-12">Sản Phẩm Nổi Bật</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredProducts.map((product, idx) => (
                <ProductCard
                  key={idx}
                  {...product}
                  onAddToCart={() => alert(`Đã thêm "${product.name}" vào giỏ hàng`)}
                />
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-action text-white">
          <div className="max-w-7xl mx-auto px-4 text-center">
            <h2 className="text-4xl font-bold mb-6">
              Bắt Đầu Hành Trình Sức Khỏe Của Bạn Ngay Hôm Nay
            </h2>
            <p className="text-lg mb-8 opacity-90">
              Nhận chiết khấu 10% cho đơn hàng đầu tiên của bạn
            </p>
            <Button variant="secondary" size="lg">
              Đăng Ký Ngay
            </Button>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}