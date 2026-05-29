import Link from 'next/link';
export function BenefitsComponents() {
  return (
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
            <div key={idx} className="rounded-[28px] bg-(--cream-white) p-8 text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-(--milk-white) text-4xl">
                {benefit.icon}
              </div>
              <h3 className="mt-6 text-xl font-bold text-(--forest-green)">{benefit.title}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">{benefit.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
export function CTAComponents() {
  return (
      <section className="py-20 px-4 md:px-8 lg:px-16 bg-(--forest-green) text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-4">
            Bắt Đầu Hành Trình Sức Khỏe Của Bạn Ngay Hôm Nay
          </h2>
          <p className="text-lg mb-8 opacity-90">
            Hãy khám phá các sản phẩm chất lượng cao từ thiên nhiên để nâng cao sức khỏe và sức sống.
          </p>
          <Link href="/products" className="inline-block px-10 py-4 bg-white text-(--forest-green) font-bold text-lg rounded-lg hover:bg-(--cream-white) transition-colors">
            Mua Sắm Ngay
          </Link>
        </div>
      </section>
  );
}