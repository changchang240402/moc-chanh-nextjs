import { Suspense } from 'react';
import { ServerProductListByCategory } from '../../components/ServerProductListByCategory';
import { ClientProductListByCategory } from '../../components/ClientProductListByCategory';

interface ProductsPageProps {
  searchParams: Promise<{ category?: string }>;
}

export default async function ProductsPage({ searchParams }: ProductsPageProps) {
  const params = await searchParams;
  const { category } = params;

  return (
    <div className="min-h-screen bg-(--cream-white)">
      {/* Header */}
      <section className="py-12 px-4 md:px-8 lg:px-16 bg-linear-to-r from-(--soft-pale-moss) to-(--cream-white)">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold text-(--forest-green) mb-4">
            Sản Phẩm
          </h1>
          <p className="text-lg text-gray-600">
            Khám phá bộ sưu tập đầy đủ các sản phẩm dinh dưỡng tự nhiên và thức uống chức năng của chúng tôi.
          </p>
        </div>
      </section>

      {/* Filter Tabs */}
      <section className="py-8 px-4 md:px-8 lg:px-16 border-b border-(--input-border)">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-wrap gap-3">
            <a
              href="/home/products"
              className={`px-6 py-2 rounded-full font-semibold transition-colors ${
                !category
                  ? 'bg-(--forest-green) text-white'
                  : 'bg-(--soft-pale-moss) text-(--forest-green) hover:bg-(--input-border)'
              }`}
            >
              Tất Cả
            </a>
            {['supplement', 'beverage', 'powder', 'tea', 'other'].map((cat) => {
              const categoryNames: Record<string, string> = {
                supplement: '💊 Thực Phẩm Bổ Sung',
                beverage: '🥤 Thức Uống Chức Năng',
                powder: '🥄 Bột Dinh Dưỡng',
                tea: '🍵 Trà Thảo Dược',
                other: '🌿 Sản Phẩm Khác',
              };

              return (
                <a
                  key={cat}
                  href={`/home/products?category=${cat}`}
                  className={`px-6 py-2 rounded-full font-semibold transition-colors ${
                    category === cat
                      ? 'bg-(--forest-green) text-white'
                      : 'bg-(--soft-pale-moss) text-(--forest-green) hover:bg-(--input-border)'
                  }`}
                >
                  {categoryNames[cat]}
                </a>
              );
            })}
          </div>
        </div>
      </section>

      {/* Server-Side Products */}
      <section className="py-12 px-4 md:px-8 lg:px-16">
        <div className="max-w-6xl mx-auto">
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-(--forest-green) mb-2">
              Sản Phẩm Nổi Bật (Server-Side Rendering)
            </h2>
            <p className="text-gray-600">
              Danh sách sản phẩm được tải từ server, tối ưu hóa cho SEO.
            </p>
          </div>

          <Suspense
            fallback={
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
            }
          >
            <ServerProductListByCategory category={category} />
          </Suspense>
        </div>
      </section>

      {/* Client-Side Products */}
      <section className="py-12 px-4 md:px-8 lg:px-16 bg-(--soft-pale-moss)/30">
        <div className="max-w-6xl mx-auto">
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-(--forest-green) mb-2">
              Sản Phẩm Được Tải Động (Client-Side Rendering)
            </h2>
            <p className="text-gray-600">
              Sản phẩm được tải từ client, cho phép tương tác ngay lập tức.
            </p>
          </div>

          <ClientProductListByCategory category={category} />
        </div>
      </section>

      {/* Info Section */}
      <section className="py-16 px-4 md:px-8 lg:px-16">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl font-bold text-(--forest-green) mb-8 text-center">
            Về Các Sản Phẩm Của Chúng Tôi
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-5xl mb-4">🌿</div>
              <h3 className="text-xl font-bold text-(--forest-green) mb-3">
                100% Tự Nhiên
              </h3>
              <p className="text-gray-600">
                Tất cả sản phẩm được chiết xuất từ nguồn tự nhiên thuần chất, không có hóa chất tổng hợp.
              </p>
            </div>

            <div className="text-center">
              <div className="text-5xl mb-4">✓</div>
              <h3 className="text-xl font-bold text-(--forest-green) mb-3">
                Chứng Nhận Chất Lượng
              </h3>
              <p className="text-gray-600">
                Mỗi sản phẩm được kiểm định chặt chẽ và tuân thủ các tiêu chuẩn quốc tế.
              </p>
            </div>

            <div className="text-center">
              <div className="text-5xl mb-4">💪</div>
              <h3 className="text-xl font-bold text-(--forest-green) mb-3">
                Lợi Ích Sức Khỏe
              </h3>
              <p className="text-gray-600">
                Được thiết kế để hỗ trợ sức khỏe, miễn dịch, năng lượng và chất lượng cuộc sống.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
