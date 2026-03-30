import { PageLayout } from "@/components/layout/PageLayout";
import { AnimatedSection } from "@/components/AnimatedSection";
import { Link } from "wouter";
import { MessageCircle } from "lucide-react";

const services = [
  {
    title: "Chụp Ảnh Ngày Cưới",
    description: "Lưu giữ trọn vẹn mọi khoảnh khắc trong ngày lễ chính thức của bạn. Từ khâu chuẩn bị buổi sáng trong trẻo đến không khí sôi động của lễ thành hôn, chúng tôi kết hợp phong cách chân dung điện ảnh và nhiếp ảnh phóng sự tự nhiên.",
    includes: [
      "Thời gian chụp lên đến 4 tiếng",
      "Nhiếp ảnh gia chuyên nghiệp với trang thiết bị hiện đại",
      "Giao toàn bộ file ảnh gốc & chỉnh sửa",
      "Thư viện ảnh trực tuyến riêng tư",
      "Tư vấn lịch trình ngày cưới"
    ],
    image: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?q=80&w=2070&auto=format&fit=crop",
    reverse: false
  },
  {
    title: "Ảnh Đính Hôn",
    description: "Kỷ niệm cột mốc yêu thương trước thềm hôn nhân. Buổi chụp ảnh đính hôn của chúng tôi diễn ra tự nhiên, không gò bó, giúp ghi lại sự kết nối chân thực nhất của hai bạn tại địa điểm mang ý nghĩa riêng.",
    includes: [
      "Buổi chụp trọn vẹn mọi khoảnh khắc từ chuẩn bị tới nghi lễ chính thức.",
      "Hướng dẫn cô dâu chú rể và gia đình tạo dáng tự nhiên, đảm bảo ai cũng có ảnh đẹp.",
      "Quan sát nhanh và chụp linh hoạt để không bỏ lỡ những khoảnh khắc cảm xúc trong buổi lễ.",
      "File ảnh độ phân giải cao, dễ dàng in album hoặc chia sẻ",
      "Lựa chọn những ảnh đẹp nhất để retouch chỉnh sửa kỹ lưỡng"
    ],
    image: "https://images.unsplash.com/photo-1522034873336-db12b187f54c?q=80&w=1969&auto=format&fit=crop",
    reverse: true
  },
  {
    title: "Ảnh Concept Studio",
    description: "Sáng tạo không giới hạn với ánh sáng nghệ thuật và bối cảnh được dàn dựng tỉ mỉ. Đem lại những khung hình thật đẹp và độc đáo không dập khuôn- để mỗi bộ ảnh đều là câu chuyện riêng của mỗi cặp đôi .",
    includes: [
      "Sử dụng không gian studio hiện đại",
      "Hỗ trợ lên ý tưởng concept độc quyền",
      "Đa dạng phông nền và đạo cụ",
      "Chỉnh sửa ảnh kỹ lưỡng, retouch cao cấp",
      "Trang phục thiết kế riêng biệt"
    ],
    image: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?q=80&w=2070&auto=format&fit=crop",
    reverse: false
  }
];

export default function Services() {
  return (
    <PageLayout>
      <div className="pt-32 pb-16 bg-background min-h-screen">
        <AnimatedSection className="text-center max-w-3xl mx-auto mb-24 px-6">
          <h1 className="text-4xl md:text-5xl font-serif mb-6 text-foreground">Dịch Vụ</h1>
          <p className="text-muted-foreground font-light text-lg">
            Gói trọn mọi khoảnh khắc trọng đại với dịch vụ chụp ảnh đẳng cấp và tận tâm.
          </p>
        </AnimatedSection>

        <div className="max-w-7xl mx-auto">
          {services.map((service, idx) => (
            <AnimatedSection key={service.title} delay={0.2}>
              <div className={`flex flex-col ${service.reverse ? 'md:flex-row-reverse' : 'md:flex-row'} items-center gap-12 lg:gap-24 px-6 lg:px-8 mb-32`}>
                
                {/* Image Half */}
                <div className="w-full md:w-1/2">
                  <div className="relative aspect-[4/5] overflow-hidden bg-secondary rounded-sm group">
                    <img 
                      src={service.image} 
                      alt={service.title}
                      className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/20 transition-colors duration-500 mix-blend-overlay" />
                  </div>
                </div>

                {/* Text Half */}
                <div className="w-full md:w-1/2">
                  <h2 className="text-3xl font-serif mb-6 text-foreground">{service.title}</h2>
                  <div className="w-12 h-[2px] bg-primary mb-6" />
                  <p className="text-muted-foreground font-light leading-relaxed mb-8 text-lg">
                    {service.description}
                  </p>
                  
                  <h3 className="uppercase tracking-widest text-xs font-semibold mb-6 text-foreground">Bao Gồm</h3>
                  <ul className="space-y-4 mb-10">
                    {service.includes.map(item => (
                      <li key={item} className="flex items-start text-base text-muted-foreground font-light">
                        <span className="text-secondary mr-3 mt-1">✦</span>
                        {item}
                      </li>
                    ))}
                  </ul>

                  <Link 
                    href="/contact" 
                    className="inline-block uppercase tracking-widest text-xs font-semibold text-white bg-foreground px-8 py-4 hover:bg-primary transition-colors"
                  >
                    Nhận Tư Vấn Ngay
                  </Link>
                </div>

              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
      
      <a 
        href="#" 
        className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-[#0068FF] text-white rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform"
      >
        <MessageCircle className="w-7 h-7" />
      </a>
    </PageLayout>
  );
}
