export default function AboutPage() {
  return (
    <div className="min-h-screen bg-(--cream-white)">
      {/* Hero Section */}
      <section className="px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl sm:text-5xl font-bold text-(--forest-green) mb-6">
            Về Mộc Chanh
          </h1>
          <p className="text-xl text-(--sage-green) leading-relaxed">
            Mộc Chanh là một dự án khởi nghiệp tập trung vào việc cung cấp các sản phẩm hữu cơ tự nhiên 
            được sản xuất bền vững, nhằm nâng cao chất lượng cuộc sống của mọi người.
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="px-4 sm:px-6 lg:px-8 py-20 bg-white border-y border-(--input-border)">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Mission */}
            <div className="space-y-4">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-4xl">🎯</span>
                <h2 className="text-2xl font-bold text-(--forest-green)">Sứ mệnh</h2>
              </div>
              <p className="text-(--sage-green) leading-relaxed">
                Cung cấp những sản phẩm hữu cơ chất lượng cao, được sản xuất một cách bền vững, 
                giúp mọi người sống khỏe mạnh và hạnh phúc hơn.
              </p>
              <ul className="space-y-3 mt-6">
                <li className="flex items-center gap-3">
                  <span className="text-(--forest-green) font-bold">✓</span>
                  <span className="text-(--sage-green)">Sản phẩm 100% tự nhiên</span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="text-(--forest-green) font-bold">✓</span>
                  <span className="text-(--sage-green)">Chất lượng được kiểm chứng</span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="text-(--forest-green) font-bold">✓</span>
                  <span className="text-(--sage-green)">Bảo vệ môi trường</span>
                </li>
              </ul>
            </div>

            {/* Vision */}
            <div className="space-y-4">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-4xl">👁️</span>
                <h2 className="text-2xl font-bold text-(--forest-green)">Tầm nhìn</h2>
              </div>
              <p className="text-(--sage-green) leading-relaxed">
                Trở thành thương hiệu hàng đầu cung cấp các sản phẩm hữu cơ tự nhiên tại Việt Nam 
                và mở rộng sang các thị trường quốc tế.
              </p>
              <ul className="space-y-3 mt-6">
                <li className="flex items-center gap-3">
                  <span className="text-(--forest-green) font-bold">★</span>
                  <span className="text-(--sage-green)">Được tin tưởng bởi hàng triệu khách hàng</span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="text-(--forest-green) font-bold">★</span>
                  <span className="text-(--sage-green)">Phát triển bền vững</span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="text-(--forest-green) font-bold">★</span>
                  <span className="text-(--sage-green)">Đổi mới công nghệ</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-(--forest-green) mb-4 text-center">
            Đội ngũ của chúng tôi
          </h2>
          <p className="text-(--sage-green) text-center mb-12 max-w-2xl mx-auto">
            Một nhóm những người đam mê thiên nhiên, cam kết phục vụ cộng đồng và bảo vệ môi trường.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: "Nguyễn Văn A",
                role: "CEO & Founder",
                icon: "👨‍💼",
              },
              {
                name: "Trần Thị B",
                role: "CTO",
                icon: "👩‍💻",
              },
              {
                name: "Lê Văn C",
                role: "Head of Operations",
                icon: "👨‍🔧",
              },
            ].map((member, idx) => (
              <div
                key={idx}
                className="p-6 bg-(--soft-pale-moss) rounded-2xl border border-(--input-border) text-center hover:shadow-lg transition-all"
              >
                <div className="text-5xl mb-4 text-center">{member.icon}</div>
                <h3 className="text-xl font-bold text-(--forest-green) mb-1">
                  {member.name}
                </h3>
                <p className="text-(--sage-green) text-sm">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="px-4 sm:px-6 lg:px-8 py-20 bg-white border-y border-(--input-border)">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-(--forest-green) mb-12 text-center">
            Giá trị cốt lõi
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                title: "Tính chân thực",
                description: "Mọi thứ từ chúng tôi đều là 100% thật, không có gian lận hay pha trộn.",
                icon: "✨",
              },
              {
                title: "Bền vững",
                description: "Cam kết với môi trường và tương lai của thế hệ tiếp theo.",
                icon: "🌍",
              },
              {
                title: "Đổi mới",
                description: "Luôn tìm tòi những cách mới để phục vụ khách hàng tốt hơn.",
                icon: "💡",
              },
              {
                title: "Tôn trọng",
                description: "Tôn trọng khách hàng, nhân viên và môi trường xung quanh.",
                icon: "🤝",
              },
            ].map((value, idx) => (
              <div key={idx} className="p-6 rounded-2xl border border-(--input-border) hover:bg-(--soft-pale-moss) transition-all">
                <div className="text-4xl mb-4">{value.icon}</div>
                <h3 className="text-xl font-bold text-(--forest-green) mb-2">
                  {value.title}
                </h3>
                <p className="text-(--sage-green)">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-(--forest-green) mb-4">
            Liên hệ chúng tôi
          </h2>
          <p className="text-(--sage-green) mb-8 leading-relaxed">
            Có câu hỏi hoặc muốn biết thêm chi tiết? Hãy liên hệ với chúng tôi ngay.
          </p>
          <div className="space-y-4 text-(--sage-green)">
            <p>📧 Email: hello@mocchanh.com</p>
            <p>📱 Phone: +84 123 456 789</p>
            <p>📍 Address: Vietnam</p>
          </div>
        </div>
      </section>
    </div>
  );
}
