import Link from 'next/link';
import {CTAComponents} from '../../components/Component';
import Image from 'next/image';

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-(--cream-white)">
      {/* Hero Section */}
      <section className="relative min-h-120 overflow-hidden bg-[linear-gradient(135deg,#FAF7F2_0%,#EEF2E8_55%,#F5F0E8_100%)]">
        <div className="absolute inset-0 dot-pattern opacity-40"></div>
        <div className="absolute -left-24 top-24 h-96 w-96 rounded-full bg-(--sage-green)/10 blur-3xl"></div>
        <div className="absolute -right-24 bottom-10 h-96 w-96 rounded-full bg-(--earthy-tan)/14 blur-3xl"></div>

        <div className="relative mx-auto max-w-6xl px-4 py-24 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-(--forest-green) mb-6">
            Về Chúng Tôi
          </h1>
          <p className="text-xl text-(--sage-green) mb-8 max-w-2xl mx-auto">
            Mang thiên nhiên vào cuộc sống hàng ngày của bạn với các sản phẩm chất lượng cao từ nguyên liệu sạch, lành
          </p>
          <div className="w-24 h-1 bg-(--forest-green) rounded-full mx-auto"></div>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 py-20">
        {/* Story Section */}
        <section className="mb-24">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div>
              <div className="inline-block px-4 py-2 bg-(--soft-pale-moss) text-(--forest-green) rounded-full text-sm font-semibold mb-6">
                🌱 Câu Chuyện Của Chúng Tôi
              </div>
              <h2 className="text-4xl font-bold text-(--forest-green) mb-6">
                Từ Tình Yêu Thiên Nhiên Đến Sản Phẩm Chất Lượng
              </h2>
              <div className="space-y-5 text-(--sage-green) leading-relaxed">
                <p>
                Mộc Chanh được thành lập vào năm 2023 với một sứ mệnh giản dị nhưng đầy tâm huyết: 
                mang tinh túy từ những sản phẩm thiên nhiên chất lượng cao, 
                an lành và thuần khiết nhất đến với mỗi gia đình Việt Nam.
                </p>
                <p>
                Câu chuyện của chúng tôi bắt đầu từ một xưởng chế biến nhỏ nép mình tại vùng đất Nghệ An trù phú. 
                Nơi đó, chúng tôi tự tay gieo trồng, chăm sóc và chắt lọc từng lá trà, từng hạt ngũ cốc và những loại thảo dược quý hiếm. 
                Trải qua hành trình không ngừng nỗ lực và phát triển, Mộc Chanh hôm nay tự hào vươn lên trở thành một trong những thương 
                hiệu đáng tin cậy hàng đầu về các sản phẩm chăm sóc sức khỏe thuần tự nhiên tại Việt Nam.
                </p>
                <p>
                  Với hơn 10,000 khách hàng hài lòng và 50+ sản phẩm khác nhau, chúng tôi cam kết tiếp tục 
                  đổi mới và nâng cao chất lượng sản phẩm để phục vụ bạn tốt hơn.
                </p>
              </div>
            </div>
            <div className="relative">
              <div className="absolute -inset-4 bg-(--sage-green)/5 rounded-3xl blur-2xl"></div>
              <div className="relative bg-linear-to-br from-(--soft-pale-moss) to-(--cream-white) rounded-3xl aspect-square overflow-hidden border border-(--input-border)">
                <Image src="/image/home/home1.png" alt="Môc Chanh" fill className="object-cover" priority={true} />
              </div>
              <div className="absolute -bottom-6 -right-6 bg-(--forest-green) rounded-2xl p-6 text-white shadow-xl">
                <p className="text-3xl font-bold">10K+</p>
                <p className="text-sm mt-1 text-(--sage-green) font-medium">Khách hàng</p>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-24">
          {[
            { number: '10K+', label: 'Khách hàng hài lòng' },
            { number: '50+', label: 'Sản phẩm' },
            { number: '100%', label: 'Thiên nhiên' },
            { number: '3+', label: 'Năm hoạt động' },
          ].map((stat, idx) => (
            <div key={idx} className="bg-white border border-(--input-border) rounded-2xl p-8 text-center hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
              <p className="text-4xl font-bold text-(--forest-green) mb-2">{stat.number}</p>
              <p className="text-sm text-(--sage-green) font-medium">{stat.label}</p>
            </div>
          ))}
        </section>

        {/* Values Section */}
        <section className="mb-24">
          <div className="text-center mb-16">
            <div className="inline-block px-4 py-2 bg-(--soft-pale-moss) text-(--forest-green) rounded-full text-sm font-semibold mb-6">
              ✨ Giá Trị Cốt Lõi
            </div>
            <h2 className="text-4xl font-bold text-(--forest-green)">
              Những Nguyên Tắc Hướng Dẫn Chúng Tôi
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: '♻️',
                title: 'Bền Vững',
                description: 'Chúng tôi cam kết sử dụng các phương pháp canh tác bền vững và thân thiện với môi trường.',
              },
              {
                icon: '✓',
                title: 'Chất Lượng',
                description: 'Mỗi sản phẩm đều được kiểm tra chất lượng nghiêm ngặt trước khi gửi đến tay bạn.',
              },
              {
                icon: '❤️',
                title: 'Chăm Sóc',
                description: 'Sức khỏe và hạnh phúc của khách hàng là ưu tiên hàng đầu của chúng tôi.',
              },
              {
                icon: '🤝',
                title: 'Cộng Đồng',
                description: 'Chúng tôi hỗ trợ các nông dân địa phương và xây dựng một cộng đồng mạnh mẽ.',
              },
              {
                icon: '🔬',
                title: 'Đổi Mới',
                description: 'Không ngừng nghiên cứu và phát triển các sản phẩm mới và tốt hơn.',
              },
              {
                icon: '🌍',
                title: 'Toàn Cầu',
                description: 'Mở rộng sang các thị trường quốc tế để chia sẻ sản phẩm với thế giới.',
              },
            ].map((value, idx) => (
              <div
                key={idx}
                className="bg-white border border-(--input-border) rounded-2xl p-8 text-center hover:shadow-lg transition-all duration-300 group hover:border-(--sage-green)"
              >
                <p className="text-5xl mb-4 group-hover:scale-110 transition-transform">{value.icon}</p>
                <h3 className="text-xl font-bold text-(--forest-green) mb-3">{value.title}</h3>
                <p className="text-(--sage-green) leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Team Section */}
        <section className="mb-24">
          <div className="text-center mb-16">
            <div className="inline-block px-4 py-2 bg-(--soft-pale-moss) text-(--forest-green) rounded-full text-sm font-semibold mb-6">
              👥 Đội Ngũ
            </div>
            <h2 className="text-4xl font-bold text-(--forest-green)">
              Những Người Tạo Nên COPILOT PROMPT
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { name: 'Đào Thuỷ Trang', position: 'CEO & Founder', emoji: '🎯' },
              { name: 'Đào Thuỷ Trang', position: 'CTO', emoji: '💻' },
              { name: 'Đào Thuỷ Trang', position: 'Head of Production', emoji: '🏭' },
              { name: 'Đào Thuỷ Trang', position: 'Head of Marketing', emoji: '📢' },
            ].map((member, idx) => (
              <div
                key={idx}
                className="bg-white border border-(--input-border) rounded-2xl p-8 text-center hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1"
              >
                <div className="w-20 h-20 bg-linear-to-br from-(--soft-pale-moss) to-(--cream-white) rounded-full mx-auto mb-4 flex items-center justify-center text-4xl">
                  {member.emoji}
                </div>
                <h3 className="font-bold text-(--forest-green) mb-1 text-lg">{member.name}</h3>
                <p className="text-sm text-(--sage-green) font-medium">{member.position}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Certification Section */}
        <section className="mb-24 bg-linear-to-br from-(--soft-pale-moss)/20 to-(--cream-white)/20 border border-(--input-border) rounded-3xl p-12">
          <div className="text-center mb-16">
            <div className="inline-block px-4 py-2 bg-(--forest-green) text-white rounded-full text-sm font-semibold mb-6">
              🏆 Chứng Chỉ & Giải Thưởng
            </div>
            <h2 className="text-4xl font-bold text-(--forest-green)">
              Những Công Nhân Được Công Khai
            </h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { icon: '🏆', name: 'Sản Phẩm Chất Lượng Cao 2023' },
              { icon: '✅', name: 'ISO 9001:2015' },
              { icon: '🌱', name: 'Chứng Chỉ Hữu Cơ' },
              { icon: '⭐', name: '4.9/5 Đánh Giá' },
            ].map((cert, idx) => (
              <div key={idx} className="text-center">
                <p className="text-5xl mb-3">{cert.icon}</p>
                <p className="text-sm font-medium text-(--forest-green)">{cert.name}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
        {/* CTA Section */}
      <CTAComponents />
      <div className="max-w-6xl mx-auto px-4 py-20">
        {/* Contact Section */}
        <section>
          <div className="text-center mb-16">
            <div className="inline-block px-4 py-2 bg-(--soft-pale-moss) text-(--forest-green) rounded-full text-sm font-semibold mb-6">
              📞 Liên Hệ Với Chúng Tôi
            </div>
            <h2 className="text-4xl font-bold text-(--forest-green)">
              Chúng Tôi Luôn Sẵn Sàng Lắng Nghe
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: '📍',
                title: 'Địa Chỉ',
                content: '15/15 Đường Mê Linh, Quận Liên Chiểu, Đà Nẵng',
              },
              {
                icon: '📞',
                title: 'Liên Hệ',
                content: '+84 28 3829 1234',
              },
              {
                icon: '✉️',
                title: 'Email',
                content: 'hello@copilotprompt.vn',
              },
            ].map((contact, idx) => (
              <div
                key={idx}
                className="bg-white border border-(--input-border) rounded-2xl p-10 text-center hover:shadow-lg transition-all duration-300"
              >
                <p className="text-5xl mb-4">{contact.icon}</p>
                <h3 className="font-bold text-(--forest-green) mb-2 text-lg">{contact.title}</h3>
                <p className="text-(--sage-green)">{contact.content}</p>
              </div>
            ))}
          </div>
        </section>
        {/* CTA Section */}
      </div>
    </div>
  );
}
