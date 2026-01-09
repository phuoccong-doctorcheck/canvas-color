import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Nguyễn Văn Hùng",
    role: "Chủ nhà tại Quận 7",
    content: "Tôi rất hài lòng với chất lượng sơn SơnViệt. Sau 3 năm, tường nhà vẫn đẹp như mới, không bong tróc hay phai màu.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
  },
  {
    name: "Trần Thị Mai",
    role: "Kiến trúc sư",
    content: "Là KTS, tôi luôn tìm kiếm sản phẩm chất lượng cho khách hàng. SơnViệt là lựa chọn số 1 của tôi về cả chất lượng và màu sắc.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=face",
  },
  {
    name: "Lê Minh Tuấn",
    role: "Nhà thầu xây dựng",
    content: "Đã hợp tác với SơnViệt hơn 5 năm. Chất lượng ổn định, giá cả hợp lý và dịch vụ chăm sóc khách hàng tuyệt vời.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
  },
];

const TestimonialsSection = () => {
  return (
    <section className="section-padding bg-primary text-primary-foreground">
      <div className="container-custom">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
            Khách hàng nói gì về chúng tôi
          </h2>
          <p className="text-primary-foreground/80 max-w-2xl mx-auto">
            Hàng ngàn khách hàng đã tin tưởng và sử dụng sản phẩm của SơnViệt
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-primary-foreground/10 backdrop-blur-sm rounded-2xl p-6 hover:bg-primary-foreground/15 transition-colors"
            >
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-warning text-warning" />
                ))}
              </div>
              <p className="text-primary-foreground/90 mb-6 leading-relaxed">
                "{testimonial.content}"
              </p>
              <div className="flex items-center gap-4">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <p className="font-semibold">{testimonial.name}</p>
                  <p className="text-sm text-primary-foreground/70">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
