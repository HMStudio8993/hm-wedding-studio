import { Link } from "wouter";
import { Instagram, Facebook, Phone, MapPin, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[#1C1618] text-white py-20 px-6 lg:px-8 mt-auto relative overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 relative z-10">
        
        {/* Brand */}
        <div className="md:col-span-4">
          <h3 className="font-serif text-3xl tracking-widest mb-2 text-secondary italic">HM Studio</h3>
          <p className="text-secondary/80 font-serif italic text-lg mb-6">Ghi Lại Khoảnh Khắc Yêu Thương</p>
          <p className="text-white/60 font-light max-w-sm leading-relaxed mb-8 text-sm">
            Tự hào là một trong những studio ảnh cưới hàng đầu mang phong cách điện ảnh và tinh tế. Mỗi bức ảnh là một tác phẩm nghệ thuật vượt thời gian.
          </p>
          <div className="flex gap-4">
            <a href="#" className="w-10 h-10 rounded-full border border-secondary/30 flex items-center justify-center hover:bg-secondary hover:text-[#1C1618] transition-all text-secondary">
              <Instagram className="w-4 h-4" />
            </a>
            <a href="#" className="w-10 h-10 rounded-full border border-secondary/30 flex items-center justify-center hover:bg-secondary hover:text-[#1C1618] transition-all text-secondary">
              <Facebook className="w-4 h-4" />
            </a>
          </div>
        </div>
        
        {/* Links */}
        <div className="md:col-span-2 md:col-start-6">
          <h4 className="text-sm font-semibold tracking-widest uppercase mb-6 text-secondary">Khám Phá</h4>
          <ul className="space-y-4 font-light text-white/70 text-sm">
            <li><Link href="/" className="hover:text-secondary transition-colors block">Trang Chủ</Link></li>
            <li><Link href="/gallery" className="hover:text-secondary transition-colors block">Thư Viện Ảnh</Link></li>
            <li><Link href="/services" className="hover:text-secondary transition-colors block">Dịch Vụ</Link></li>
            <li><Link href="/pricing" className="hover:text-secondary transition-colors block">Bảng Giá</Link></li>
          </ul>
        </div>

        {/* Services */}
        <div className="md:col-span-3">
          <h4 className="text-sm font-semibold tracking-widest uppercase mb-6 text-secondary">Dịch Vụ</h4>
          <ul className="space-y-4 font-light text-white/70 text-sm">
            <li>Chụp Ảnh Prewedding ,ăn hỏi , lễ thành hôn</li>
            <li>Chụp Ảnh gia đình, em bé</li>
            <li>Chụp Ảnh Concept Studio</li>
            <li>Makeup cô dâu, makeup đi tiệc...</li>
          </ul>
        </div>

        {/* Contact */}
        <div className="md:col-span-3">
          <h4 className="text-sm font-semibold tracking-widest uppercase mb-6 text-secondary">Liên Hệ</h4>
          <ul className="space-y-4 font-light text-white/70 text-sm">
            <li className="flex items-start gap-3">
              <MapPin className="w-4 h-4 text-secondary shrink-0 mt-1" />
              <span>Bến xe cũ - An Thái - Triệu Việt Vương <br/>Hưng Yên</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone className="w-4 h-4 text-secondary shrink-0" />
              <span>098 55 99 316 - 0869 599 503</span>
            </li>
            <li className="flex items-center gap-3">
              <Mail className="w-4 h-4 text-secondary shrink-0" />
              <span>hmstudiovippro@gmail.com</span>
            </li>
          </ul>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-secondary/20 flex flex-col md:flex-row justify-between items-center text-[11px] text-white/50 font-light tracking-wider uppercase">
        <p>&copy; {new Date().getFullYear()} HM Studio. All rights reserved.</p>
        <div className="flex gap-6 mt-4 md:mt-0">
          <a href="#" className="hover:text-secondary transition-colors">Bảo Mật</a>
          <a href="#" className="hover:text-secondary transition-colors">Điều Khoản</a>
        </div>
      </div>
    </footer>
  );
}
