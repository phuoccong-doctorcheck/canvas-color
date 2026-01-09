import { Shield, Leaf, Award, Headphones, Truck, Palette } from "lucide-react";

const features = [
  {
    icon: Shield,
    title: "Bảo hành 10 năm",
    description: "Cam kết chất lượng với chính sách bảo hành dài hạn nhất thị trường",
  },
  {
    icon: Leaf,
    title: "Thân thiện môi trường",
    description: "Công thức không chứa chì, thủy ngân và các chất độc hại",
  },
  {
    icon: Award,
    title: "Chứng nhận quốc tế",
    description: "Đạt tiêu chuẩn ISO 9001, ISO 14001 và các chứng nhận an toàn",
  },
  {
    icon: Headphones,
    title: "Tư vấn 24/7",
    description: "Đội ngũ chuyên gia sẵn sàng hỗ trợ mọi thắc mắc của bạn",
  },
  {
    icon: Truck,
    title: "Giao hàng toàn quốc",
    description: "Miễn phí vận chuyển cho đơn hàng từ 2 triệu đồng",
  },
  {
    icon: Palette,
    title: "1000+ Màu sắc",
    description: "Bảng màu đa dạng với công nghệ pha màu chính xác",
  },
];

const WhyChooseUs = () => {
  return (
    <section className="section-padding bg-background">
      <div className="container-custom">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
            Tại sao chọn SơnViệt?
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Với hơn 20 năm kinh nghiệm, chúng tôi cam kết mang đến những sản phẩm và dịch vụ tốt nhất
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group p-6 rounded-2xl bg-card border border-border hover:border-primary/20 hover:shadow-card-hover transition-all duration-300"
            >
              <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                <feature.icon className="h-7 w-7 text-primary group-hover:text-primary-foreground transition-colors" />
              </div>
              <h3 className="font-display text-xl font-semibold mb-2">{feature.title}</h3>
              <p className="text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
