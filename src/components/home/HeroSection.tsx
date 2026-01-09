import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Palette, Shield, Award } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-soft">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent rounded-full blur-3xl" />
      </div>

      <div className="container-custom section-padding relative">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-8 animate-fade-in">
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium">
              <Award className="h-4 w-4" />
              Thương hiệu sơn hàng đầu Việt Nam
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold leading-tight">
              Tô điểm không gian <br />
              <span className="text-gradient-hero">Thăng hoa cuộc sống</span>
            </h1>
            
            <p className="text-lg text-muted-foreground max-w-xl">
              Khám phá bộ sưu tập sơn cao cấp với công nghệ tiên tiến, màu sắc đa dạng 
              và khả năng bảo vệ vượt trội cho mọi công trình của bạn.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button asChild size="lg" className="bg-gradient-hero hover:opacity-90 text-primary-foreground">
                <Link to="/san-pham">
                  Khám phá sản phẩm
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link to="/lien-he">Tư vấn miễn phí</Link>
              </Button>
            </div>

            {/* Features */}
            <div className="flex flex-wrap gap-6 pt-4">
              <div className="flex items-center gap-2 text-sm">
                <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                  <Palette className="h-5 w-5 text-primary" />
                </div>
                <span className="font-medium">1000+ Màu sắc</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <div className="w-10 h-10 bg-success/10 rounded-full flex items-center justify-center">
                  <Shield className="h-5 w-5 text-success" />
                </div>
                <span className="font-medium">Bảo hành 10 năm</span>
              </div>
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative animate-float">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1562259949-e8e7689d7828?w=800&h=600&fit=crop"
                alt="Không gian nội thất đẹp với sơn cao cấp"
                className="w-full h-auto object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/20 to-transparent" />
            </div>
            
            {/* Color Swatches */}
            <div className="absolute -bottom-6 -left-6 bg-card p-4 rounded-xl shadow-xl">
              <p className="text-xs text-muted-foreground mb-2">Bảng màu phổ biến</p>
              <div className="flex gap-2">
                <div className="paint-swatch" style={{ backgroundColor: "#E8D5B7" }} />
                <div className="paint-swatch" style={{ backgroundColor: "#B8C5D6" }} />
                <div className="paint-swatch" style={{ backgroundColor: "#D4E5D7" }} />
                <div className="paint-swatch" style={{ backgroundColor: "#F5E6E0" }} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
