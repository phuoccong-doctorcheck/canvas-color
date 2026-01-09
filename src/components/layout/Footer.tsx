import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, Facebook, Youtube, Instagram } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-paint-charcoal text-secondary">
      <div className="container-custom section-padding">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Company Info */}
          <div>
            <Link to="/" className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 bg-gradient-hero rounded-lg flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-xl">S</span>
              </div>
              <span className="font-display text-2xl font-bold text-secondary">SơnViệt</span>
            </Link>
            <p className="text-muted-foreground mb-6">
              Thương hiệu sơn hàng đầu Việt Nam với hơn 20 năm kinh nghiệm, mang đến những sản phẩm chất lượng cao cho mọi công trình.
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                className="w-10 h-10 bg-secondary/10 rounded-full flex items-center justify-center hover:bg-primary transition-colors"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-secondary/10 rounded-full flex items-center justify-center hover:bg-primary transition-colors"
              >
                <Youtube className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-secondary/10 rounded-full flex items-center justify-center hover:bg-primary transition-colors"
              >
                <Instagram className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display text-lg font-semibold mb-6">Liên kết nhanh</h4>
            <ul className="space-y-3">
              <li>
                <Link to="/san-pham" className="text-muted-foreground hover:text-secondary transition-colors">
                  Sản phẩm
                </Link>
              </li>
              <li>
                <Link to="/danh-muc" className="text-muted-foreground hover:text-secondary transition-colors">
                  Danh mục
                </Link>
              </li>
              <li>
                <Link to="/tin-tuc" className="text-muted-foreground hover:text-secondary transition-colors">
                  Tin tức
                </Link>
              </li>
              <li>
                <Link to="/ve-chung-toi" className="text-muted-foreground hover:text-secondary transition-colors">
                  Về chúng tôi
                </Link>
              </li>
              <li>
                <Link to="/lien-he" className="text-muted-foreground hover:text-secondary transition-colors">
                  Liên hệ
                </Link>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="font-display text-lg font-semibold mb-6">Danh mục sản phẩm</h4>
            <ul className="space-y-3">
              <li>
                <Link to="/danh-muc/son-noi-that" className="text-muted-foreground hover:text-secondary transition-colors">
                  Sơn Nội Thất
                </Link>
              </li>
              <li>
                <Link to="/danh-muc/son-ngoai-that" className="text-muted-foreground hover:text-secondary transition-colors">
                  Sơn Ngoại Thất
                </Link>
              </li>
              <li>
                <Link to="/danh-muc/son-chong-tham" className="text-muted-foreground hover:text-secondary transition-colors">
                  Sơn Chống Thấm
                </Link>
              </li>
              <li>
                <Link to="/danh-muc/son-cong-nghiep" className="text-muted-foreground hover:text-secondary transition-colors">
                  Sơn Công Nghiệp
                </Link>
              </li>
              <li>
                <Link to="/danh-muc/son-go-kim-loai" className="text-muted-foreground hover:text-secondary transition-colors">
                  Sơn Gỗ & Kim Loại
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display text-lg font-semibold mb-6">Liên hệ</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                <span className="text-muted-foreground">
                  123 Nguyễn Văn Linh, Quận 7, TP. Hồ Chí Minh
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-primary flex-shrink-0" />
                <a href="tel:1900xxxx" className="text-muted-foreground hover:text-secondary transition-colors">
                  1900 XXXX
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-primary flex-shrink-0" />
                <a href="mailto:info@sonviet.com" className="text-muted-foreground hover:text-secondary transition-colors">
                  info@sonviet.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-secondary/10 mt-12 pt-8 text-center text-muted-foreground text-sm">
          <p>© 2024 SơnViệt. Tất cả quyền được bảo lưu.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
