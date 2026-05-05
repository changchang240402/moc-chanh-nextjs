import { Suspense } from 'react';
import { ServerProductList } from '../components/ServerProductList';
import { ClientProductList } from '../components/ClientProductList';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-(--cream-white)">
      {/* Hero Section */}
      <section className="relative py-16 px-4 md:px-8 lg:px-16 bg-linear-to-r from-(--soft-pale-moss) via-(--cream-white) to-(--soft-pale-moss)">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-(--forest-green) mb-4">
            Dinh Dưỡng Từ Thiên Nhiên
          </h1>
          <p className="text-lg text-gray-600 mb-8 max-w-3xl mx-auto">
            Khám phá những sản phẩm thực phẩm dinh dưỡng và thức uống chức năng cao cấp, được chiết xuất tự nhiên để nâng cao sức khỏe và sức sống của bạn.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <a href="/home/products" className="px-8 py-3 bg-(--forest-green) text-white font-semibold rounded-lg hover:bg-(--sage-green) transition-colors">
              Khám Phá Ngay
            </a>
            <button className="px-8 py-3 bg-white border-2 border-(--sage-green) text-(--forest-green) font-semibold rounded-lg hover:bg-(--soft-pale-moss) transition-colors">
              Tìm Hiểu Thêm
            </button>
          </div>
        </div>
      </section>

      {/* Featured Section - Server Side */}
      <section className="py-16 px-4 md:px-8 lg:px-16">
        <div className="max-w-6xl mx-auto">
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-(--forest-green) mb-2">
              Sản Phẩm Nổi Bật (Server-Side Rendering)
            </h2>
            <p className="text-gray-600">
              Những sản phẩm được tải từ server, cung cấp SEO tốt hơn và hiệu suất tối ưu.
            </p>
          </div>
          <Suspense
            fallback={
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[...Array(8)].map((_, i) => (
                  <div key={i} className="bg-white border border-(--input-border) rounded-2xl overflow-hidden animate-pulse">
                    <div className="w-full h-48 bg-(--soft-pale-moss)"></div>
                    <div className="p-5">
                      <div className="h-4 bg-(--input-border) rounded mb-3"></div>
                      <div className="h-4 bg-(--input-border) rounded mb-3"></div>
                      <div className="h-4 bg-(--input-border) rounded w-2/3"></div>
                    </div>
                  </div>
                ))}
              </div>
            }
          >
            <ServerProductList limit={8} />
          </Suspense>
        </div>
      </section>

      {/* Client-Side Section */}
      <section className="py-16 px-4 md:px-8 lg:px-16 bg-(--soft-pale-moss)/30">
        <div className="max-w-6xl mx-auto">
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-(--forest-green) mb-2">
              Sản Phẩm Được Tải Động (Client-Side Rendering)
            </h2>
            <p className="text-gray-600">
              Những sản phẩm được tải từ phía client, cho phép tương tác ngay lập tức và cập nhật động mà không cần tải lại trang.
            </p>
          </div>
          <ClientProductList limit={8} />
        </div>
      </section>

      {/* Category Highlights */}
      <section className="py-16 px-4 md:px-8 lg:px-16">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-(--forest-green) mb-12 text-center">
            Danh Mục Sản Phẩm
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            {[
              { name: 'Thực Phẩm Bổ Sung', icon: '💊', color: 'from-blue-50' },
              { name: 'Thức Uống Chức Năng', icon: '🥤', color: 'from-cyan-50' },
              { name: 'Bột Dinh Dưỡng', icon: '🥄', color: 'from-yellow-50' },
              { name: 'Trà Thảo Dược', icon: '🍵', color: 'from-green-50' },
              { name: 'Các Loại Khác', icon: '🌿', color: 'from-emerald-50' },
            ].map((category, idx) => (
              <button
                key={idx}
                className={`p-6 rounded-xl bg-linear-to-br ${category.color} to-white border-2 border-(--input-border) hover:border-(--sage-green) transition-all hover:shadow-md transform hover:-translate-y-1`}
              >
                <div className="text-4xl mb-3">{category.icon}</div>
                <p className="font-semibold text-(--forest-green) text-sm md:text-base">
                  {category.name}
                </p>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 px-4 md:px-8 lg:px-16 bg-linear-to-r from-(--soft-pale-moss) to-(--cream-white)">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-(--forest-green) mb-12 text-center">
            Tại Sao Chọn Chúng Tôi?
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: '100% Tự Nhiên',
                description: 'Tất cả sản phẩm được chiết xuất từ nguồn tự nhiên thuần chất, không hóa chất tổng hợp.',
                icon: '🌿',
              },
              {
                title: 'Chứng Nhận Chất Lượng',
                description: 'Sản phẩm được kiểm định và chứng nhận bởi các tổ chức quốc tế uy tín.',
                icon: '✓',
              },
              {
                title: 'Sức Khỏe & Sức Sống',
                description: 'Hỗ trợ toàn diện sức khỏe, miễn dịch, năng lượng và chất lượng cuộc sống.',
                icon: '💪',
              },
            ].map((benefit, idx) => (
              <div key={idx} className="text-center">
                <div className="text-5xl mb-4">{benefit.icon}</div>
                <h3 className="text-xl font-bold text-(--forest-green) mb-3">
                  {benefit.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 md:px-8 lg:px-16 bg-(--forest-green) text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-4">
            Bắt Đầu Hành Trình Sức Khỏe Của Bạn Ngay Hôm Nay
          </h2>
          <p className="text-lg mb-8 opacity-90">
            Hãy khám phá các sản phẩm chất lượng cao từ thiên nhiên để nâng cao sức khỏe và sức sống.
          </p>
          <a href="/home/products" className="inline-block px-10 py-4 bg-white text-(--forest-green) font-bold text-lg rounded-lg hover:bg-(--cream-white) transition-colors">
            Mua Sắm Ngay
          </a>
        </div>
      </section>
    </div>
  );
}
