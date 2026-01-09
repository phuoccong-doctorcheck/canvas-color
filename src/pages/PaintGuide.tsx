import { Helmet } from "react-helmet-async";
import Layout from "@/components/layout/Layout";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { ArrowRight, Paintbrush, Droplets, Sun, Shield } from "lucide-react";

const guides = [
  {
    icon: Paintbrush,
    title: "Chuẩn bị bề mặt",
    description: "Hướng dẫn làm sạch và chuẩn bị bề mặt trước khi sơn",
    steps: [
      "Làm sạch bụi bẩn, dầu mỡ bằng nước và xà phòng",
      "Loại bỏ lớp sơn cũ bong tróc bằng giấy nhám",
      "Trám các vết nứt, lỗ hổng bằng bột trét",
      "Đợi bề mặt khô hoàn toàn (28 ngày với tường mới)",
    ],
  },
  {
    icon: Droplets,
    title: "Chọn loại sơn phù hợp",
    description: "Cách chọn loại sơn đúng cho từng không gian",
    steps: [
      "Sơn nội thất cho phòng khách, phòng ngủ",
      "Sơn chống ẩm cho phòng tắm, nhà bếp",
      "Sơn ngoại thất chống thấm cho mặt ngoài",
      "Sơn chuyên dụng cho gỗ, kim loại",
    ],
  },
  {
    icon: Sun,
    title: "Điều kiện thi công",
    description: "Thời điểm và điều kiện lý tưởng để sơn",
    steps: [
      "Nhiệt độ từ 15-35°C",
      "Độ ẩm không quá 80%",
      "Tránh sơn khi trời mưa hoặc sắp mưa",
      "Đảm bảo thông gió tốt khi sơn nội thất",
    ],
  },
  {
    icon: Shield,
    title: "Bảo dưỡng sau khi sơn",
    description: "Cách bảo dưỡng để sơn bền đẹp lâu dài",
    steps: [
      "Đợi 7-14 ngày trước khi lau chùi",
      "Sử dụng khăn mềm và nước ấm để vệ sinh",
      "Tránh sử dụng hóa chất mạnh",
      "Kiểm tra định kỳ và sửa chữa kịp thời",
    ],
  },
];

const faqs = [
  {
    question: "Cần bao nhiêu lít sơn cho 1m² tường?",
    answer:
      "Thông thường, 1 lít sơn có thể phủ được 10-14m² tường cho một lớp sơn. Tuy nhiên, độ phủ thực tế phụ thuộc vào bề mặt tường và loại sơn sử dụng.",
  },
  {
    question: "Nên sơn bao nhiêu lớp?",
    answer:
      "Để đạt kết quả tốt nhất, nên sơn 1 lớp lót và 2 lớp sơn phủ. Với màu đậm hoặc che phủ màu cũ, có thể cần 3 lớp sơn phủ.",
  },
  {
    question: "Thời gian khô giữa các lớp sơn là bao lâu?",
    answer:
      "Thời gian khô bề mặt thường là 2-4 giờ. Nên đợi ít nhất 4 giờ trước khi sơn lớp tiếp theo. Thời gian khô hoàn toàn là 7-14 ngày.",
  },
  {
    question: "Có thể sơn chồng lên sơn cũ không?",
    answer:
      "Có thể, nhưng cần đảm bảo lớp sơn cũ còn bám tốt, không bong tróc. Nên làm sạch và tạo nhám nhẹ trước khi sơn lớp mới.",
  },
  {
    question: "Sơn trong nhà bao lâu thì hết mùi?",
    answer:
      "Với sơn cao cấp ít VOC, mùi sẽ giảm đáng kể sau 24-48 giờ. Nên mở cửa thông thoáng trong 3-7 ngày đầu.",
  },
];

const PaintGuide = () => {
  return (
    <>
      <Helmet>
        <title>Hướng dẫn sơn nhà | SơnViệt</title>
        <meta
          name="description"
          content="Hướng dẫn chi tiết cách sơn nhà đẹp như chuyên gia: chuẩn bị bề mặt, chọn sơn, thi công và bảo dưỡng."
        />
      </Helmet>
      <Layout>
        {/* Hero */}
        <section className="relative h-80 overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1589939705384-5185137a7f0f?w=1600&h=400&fit=crop"
            alt="Hướng dẫn sơn nhà"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-foreground/60" />
          <div className="absolute inset-0 flex items-center">
            <div className="container-custom">
              <h1 className="text-4xl md:text-5xl font-display font-bold text-secondary mb-4">
                Hướng dẫn sơn nhà
              </h1>
              <p className="text-xl text-secondary/80 max-w-2xl">
                Bí quyết để có được bức tường hoàn hảo như ý muốn
              </p>
            </div>
          </div>
        </section>

        {/* Guide Steps */}
        <section className="section-padding">
          <div className="container-custom">
            <div className="grid md:grid-cols-2 gap-8">
              {guides.map((guide, index) => (
                <div key={index} className="bg-card p-8 rounded-2xl shadow-card">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center">
                      <guide.icon className="h-7 w-7 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-display text-xl font-semibold">{guide.title}</h3>
                      <p className="text-muted-foreground text-sm">{guide.description}</p>
                    </div>
                  </div>
                  <ol className="space-y-3">
                    {guide.steps.map((step, stepIndex) => (
                      <li key={stepIndex} className="flex gap-3">
                        <span className="w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-medium flex-shrink-0">
                          {stepIndex + 1}
                        </span>
                        <span className="text-muted-foreground">{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Video Guide */}
        <section className="section-padding bg-gradient-soft">
          <div className="container-custom">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
                Video hướng dẫn
              </h2>
              <p className="text-muted-foreground">
                Xem video để nắm rõ từng bước thi công
              </p>
            </div>
            <div className="max-w-4xl mx-auto">
              <div className="aspect-video bg-muted rounded-2xl flex items-center justify-center">
                <p className="text-muted-foreground">Video hướng dẫn sẽ được cập nhật</p>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="section-padding">
          <div className="container-custom max-w-3xl">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
                Câu hỏi thường gặp
              </h2>
            </div>
            <Accordion type="single" collapsible className="space-y-4">
              {faqs.map((faq, index) => (
                <AccordionItem
                  key={index}
                  value={`faq-${index}`}
                  className="bg-card rounded-xl px-6 border"
                >
                  <AccordionTrigger className="text-left font-medium">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>

        {/* CTA */}
        <section className="section-padding bg-primary text-primary-foreground">
          <div className="container-custom text-center">
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
              Cần hỗ trợ thêm?
            </h2>
            <p className="text-primary-foreground/80 mb-8 max-w-xl mx-auto">
              Đội ngũ chuyên gia của SơnViệt sẵn sàng tư vấn miễn phí cho bạn
            </p>
            <Button
              asChild
              size="lg"
              variant="secondary"
              className="bg-secondary text-secondary-foreground hover:bg-secondary/90"
            >
              <Link to="/lien-he">
                Liên hệ tư vấn
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </section>
      </Layout>
    </>
  );
};

export default PaintGuide;
