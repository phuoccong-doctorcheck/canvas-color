import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Phone, ArrowRight } from "lucide-react";

const CTASection = () => {
  return (
    <section className="section-padding bg-gradient-soft relative overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 right-0 w-96 h-96 bg-accent rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-primary rounded-full blur-3xl" />
      </div>

      <div className="container-custom relative">
        <div className="bg-card rounded-3xl p-8 md:p-12 lg:p-16 shadow-xl">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
                Bạn cần tư vấn về sơn?
              </h2>
              <p className="text-muted-foreground text-lg mb-6">
                Đội ngũ chuyên gia của chúng tôi sẵn sàng hỗ trợ bạn chọn loại sơn phù hợp nhất 
                cho công trình. Liên hệ ngay để được tư vấn miễn phí!
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button asChild size="lg" className="bg-gradient-hero hover:opacity-90">
                  <Link to="/lien-he">
                    Liên hệ ngay
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <a href="tel:1900xxxx">
                    <Phone className="mr-2 h-5 w-5" />
                    1900 XXXX
                  </a>
                </Button>
              </div>
            </div>
            <div className="hidden lg:block">
              <img
                src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=600&h=400&fit=crop"
                alt="Tư vấn sơn chuyên nghiệp"
                className="rounded-2xl shadow-lg"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
