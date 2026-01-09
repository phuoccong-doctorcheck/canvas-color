import { useState } from "react";
import { Helmet } from "react-helmet-async";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Phone, Mail, MapPin, Clock, Send } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Contact = () => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1000));

    toast({
      title: "Gửi thành công!",
      description: "Chúng tôi sẽ liên hệ với bạn trong thời gian sớm nhất.",
    });

    setIsSubmitting(false);
    (e.target as HTMLFormElement).reset();
  };

  return (
    <>
      <Helmet>
        <title>Liên hệ | SơnViệt</title>
        <meta
          name="description"
          content="Liên hệ với SơnViệt để được tư vấn miễn phí về sản phẩm sơn. Hotline: 1900 XXXX. Email: info@sonviet.com"
        />
      </Helmet>
      <Layout>
        {/* Hero */}
        <section className="bg-gradient-soft py-12 md:py-16">
          <div className="container-custom">
            <h1 className="text-3xl md:text-4xl font-display font-bold mb-4">
              Liên hệ với chúng tôi
            </h1>
            <p className="text-muted-foreground max-w-2xl">
              Đội ngũ chuyên gia sẵn sàng hỗ trợ bạn 24/7. Hãy liên hệ ngay để được tư vấn miễn phí!
            </p>
          </div>
        </section>

        <section className="section-padding">
          <div className="container-custom">
            <div className="grid lg:grid-cols-3 gap-12">
              {/* Contact Info */}
              <div className="space-y-8">
                <div>
                  <h2 className="text-2xl font-display font-bold mb-6">Thông tin liên hệ</h2>
                  <div className="space-y-6">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                        <Phone className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <p className="font-medium">Hotline</p>
                        <a href="tel:1900xxxx" className="text-muted-foreground hover:text-primary">
                          1900 XXXX
                        </a>
                      </div>
                    </div>
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                        <Mail className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <p className="font-medium">Email</p>
                        <a
                          href="mailto:info@sonviet.com"
                          className="text-muted-foreground hover:text-primary"
                        >
                          info@sonviet.com
                        </a>
                      </div>
                    </div>
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                        <MapPin className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <p className="font-medium">Địa chỉ</p>
                        <p className="text-muted-foreground">
                          123 Nguyễn Văn Linh, Quận 7, TP. Hồ Chí Minh
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                        <Clock className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <p className="font-medium">Giờ làm việc</p>
                        <p className="text-muted-foreground">
                          Thứ 2 - Thứ 7: 8:00 - 17:30
                          <br />
                          Chủ nhật: 8:00 - 12:00
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Map */}
                <div className="rounded-2xl overflow-hidden h-64 bg-muted">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3920.0413458827566!2d106.6928!3d10.7292!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTDCsDQzJzQ1LjEiTiAxMDbCsDQxJzM0LjEiRQ!5e0!3m2!1svi!2svn!4v1234567890"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Bản đồ SơnViệt"
                  />
                </div>
              </div>

              {/* Contact Form */}
              <div className="lg:col-span-2">
                <div className="bg-card p-8 rounded-2xl shadow-card">
                  <h2 className="text-2xl font-display font-bold mb-6">Gửi yêu cầu tư vấn</h2>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="name">Họ và tên *</Label>
                        <Input id="name" placeholder="Nhập họ và tên" required />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="phone">Số điện thoại *</Label>
                        <Input id="phone" type="tel" placeholder="Nhập số điện thoại" required />
                      </div>
                    </div>
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="email">Email</Label>
                        <Input id="email" type="email" placeholder="Nhập email" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="subject">Chủ đề</Label>
                        <Select>
                          <SelectTrigger>
                            <SelectValue placeholder="Chọn chủ đề" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="product">Tư vấn sản phẩm</SelectItem>
                            <SelectItem value="price">Báo giá</SelectItem>
                            <SelectItem value="technical">Hỗ trợ kỹ thuật</SelectItem>
                            <SelectItem value="complaint">Khiếu nại</SelectItem>
                            <SelectItem value="other">Khác</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="message">Nội dung *</Label>
                      <Textarea
                        id="message"
                        placeholder="Nhập nội dung tin nhắn..."
                        rows={5}
                        required
                      />
                    </div>
                    <Button
                      type="submit"
                      size="lg"
                      className="w-full md:w-auto bg-gradient-hero hover:opacity-90"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? (
                        "Đang gửi..."
                      ) : (
                        <>
                          <Send className="mr-2 h-5 w-5" />
                          Gửi yêu cầu
                        </>
                      )}
                    </Button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Showrooms */}
        <section className="section-padding bg-gradient-soft">
          <div className="container-custom">
            <h2 className="text-2xl md:text-3xl font-display font-bold mb-8 text-center">
              Hệ thống showroom
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              {[
                {
                  name: "Showroom Quận 7",
                  address: "123 Nguyễn Văn Linh, Quận 7, TP.HCM",
                  phone: "028 1234 5678",
                },
                {
                  name: "Showroom Quận 1",
                  address: "456 Lê Lợi, Quận 1, TP.HCM",
                  phone: "028 2345 6789",
                },
                {
                  name: "Showroom Hà Nội",
                  address: "789 Kim Mã, Ba Đình, Hà Nội",
                  phone: "024 3456 7890",
                },
              ].map((showroom, index) => (
                <div key={index} className="bg-card p-6 rounded-xl shadow-card">
                  <h3 className="font-display font-semibold mb-3">{showroom.name}</h3>
                  <p className="text-muted-foreground text-sm mb-2">{showroom.address}</p>
                  <a
                    href={`tel:${showroom.phone.replace(/\s/g, "")}`}
                    className="text-primary font-medium"
                  >
                    {showroom.phone}
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>
      </Layout>
    </>
  );
};

export default Contact;
