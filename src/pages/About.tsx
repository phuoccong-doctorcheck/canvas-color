import { Helmet } from "react-helmet-async";
import Layout from "@/components/layout/Layout";
import { Award, Users, Factory, Globe, Target, Heart } from "lucide-react";

const stats = [
  { value: "20+", label: "Năm kinh nghiệm" },
  { value: "500+", label: "Đại lý toàn quốc" },
  { value: "1M+", label: "Khách hàng tin dùng" },
  { value: "50+", label: "Dòng sản phẩm" },
];

const values = [
  {
    icon: Target,
    title: "Chất lượng",
    description: "Cam kết mang đến những sản phẩm chất lượng cao nhất, đạt tiêu chuẩn quốc tế.",
  },
  {
    icon: Heart,
    title: "Tận tâm",
    description: "Đặt khách hàng làm trung tâm, lắng nghe và đáp ứng mọi nhu cầu.",
  },
  {
    icon: Globe,
    title: "Bền vững",
    description: "Phát triển sản phẩm thân thiện với môi trường và cộng đồng.",
  },
];

const milestones = [
  { year: "2004", event: "Thành lập công ty SơnViệt" },
  { year: "2008", event: "Đạt chứng nhận ISO 9001:2008" },
  { year: "2012", event: "Mở rộng nhà máy sản xuất thứ 2" },
  { year: "2016", event: "Ra mắt dòng sơn sinh thái đầu tiên" },
  { year: "2020", event: "Đạt mốc 1 triệu khách hàng" },
  { year: "2024", event: "Ra mắt công nghệ sơn lọc không khí" },
];

const About = () => {
  return (
    <>
      <Helmet>
        <title>Về chúng tôi | SơnViệt</title>
        <meta
          name="description"
          content="SơnViệt - Thương hiệu sơn hàng đầu Việt Nam với hơn 20 năm kinh nghiệm, cam kết mang đến sản phẩm chất lượng cao và dịch vụ tận tâm."
        />
      </Helmet>
      <Layout>
        {/* Hero */}
        <section className="relative h-96 md:h-[500px] overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1600&h=600&fit=crop"
            alt="Nhà máy SơnViệt"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-foreground/60" />
          <div className="absolute inset-0 flex items-center">
            <div className="container-custom">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-secondary mb-6">
                Về SơnViệt
              </h1>
              <p className="text-xl text-secondary/80 max-w-2xl">
                Hơn 20 năm đồng hành cùng mọi công trình, tô điểm không gian sống của hàng triệu gia
                đình Việt
              </p>
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="bg-primary text-primary-foreground py-12">
          <div className="container-custom">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              {stats.map((stat, index) => (
                <div key={index}>
                  <p className="text-4xl md:text-5xl font-display font-bold mb-2">{stat.value}</p>
                  <p className="text-primary-foreground/80">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Story */}
        <section className="section-padding">
          <div className="container-custom">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">
                  Câu chuyện của chúng tôi
                </h2>
                <div className="space-y-4 text-muted-foreground">
                  <p>
                    SơnViệt được thành lập vào năm 2004 với tầm nhìn trở thành thương hiệu sơn hàng
                    đầu Việt Nam. Bắt đầu từ một xưởng sản xuất nhỏ tại Bình Dương, chúng tôi đã không
                    ngừng nghiên cứu và phát triển để mang đến những sản phẩm chất lượng cao nhất.
                  </p>
                  <p>
                    Với đội ngũ kỹ sư và chuyên gia hàng đầu trong ngành, SơnViệt tự hào là đơn vị
                    tiên phong trong việc ứng dụng công nghệ sản xuất hiện đại, thân thiện với môi
                    trường tại Việt Nam.
                  </p>
                  <p>
                    Ngày nay, SơnViệt đã có mặt tại hơn 500 đại lý trên toàn quốc, phục vụ hàng triệu
                    khách hàng từ các hộ gia đình đến các công trình lớn nhất.
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <img
                  src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=400&h=300&fit=crop"
                  alt="Đội ngũ SơnViệt"
                  className="rounded-2xl object-cover w-full h-48"
                />
                <img
                  src="https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=400&h=300&fit=crop"
                  alt="Nhà máy sản xuất"
                  className="rounded-2xl object-cover w-full h-48 mt-8"
                />
                <img
                  src="https://images.unsplash.com/photo-1562259949-e8e7689d7828?w=400&h=300&fit=crop"
                  alt="Sản phẩm SơnViệt"
                  className="rounded-2xl object-cover w-full h-48"
                />
                <img
                  src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop"
                  alt="Công trình sử dụng SơnViệt"
                  className="rounded-2xl object-cover w-full h-48 mt-8"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="section-padding bg-gradient-soft">
          <div className="container-custom">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
                Giá trị cốt lõi
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Những nguyên tắc định hướng mọi hoạt động của SơnViệt
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {values.map((value, index) => (
                <div
                  key={index}
                  className="bg-card p-8 rounded-2xl shadow-card text-center"
                >
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                    <value.icon className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="font-display text-xl font-semibold mb-4">{value.title}</h3>
                  <p className="text-muted-foreground">{value.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Milestones */}
        <section className="section-padding">
          <div className="container-custom">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
                Chặng đường phát triển
              </h2>
            </div>

            <div className="max-w-3xl mx-auto">
              {milestones.map((milestone, index) => (
                <div key={index} className="flex gap-6 mb-8 last:mb-0">
                  <div className="flex flex-col items-center">
                    <div className="w-12 h-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold">
                      {milestone.year.slice(-2)}
                    </div>
                    {index < milestones.length - 1 && (
                      <div className="w-0.5 h-full bg-border mt-2" />
                    )}
                  </div>
                  <div className="pb-8">
                    <p className="text-sm text-muted-foreground mb-1">{milestone.year}</p>
                    <p className="font-semibold">{milestone.event}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Certifications */}
        <section className="section-padding bg-muted">
          <div className="container-custom">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
                Chứng nhận & Giải thưởng
              </h2>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {[
                { icon: Award, title: "ISO 9001:2015" },
                { icon: Award, title: "ISO 14001:2015" },
                { icon: Award, title: "Hàng Việt Nam chất lượng cao" },
                { icon: Award, title: "Thương hiệu quốc gia" },
              ].map((cert, index) => (
                <div
                  key={index}
                  className="bg-card p-6 rounded-xl text-center shadow-card"
                >
                  <cert.icon className="h-12 w-12 text-primary mx-auto mb-4" />
                  <p className="font-medium">{cert.title}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </Layout>
    </>
  );
};

export default About;
