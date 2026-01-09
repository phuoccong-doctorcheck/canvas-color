import { Helmet } from "react-helmet-async";
import Layout from "@/components/layout/Layout";
import HeroSection from "@/components/home/HeroSection";
import CategoriesSection from "@/components/home/CategoriesSection";
import FeaturedProducts from "@/components/home/FeaturedProducts";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import CTASection from "@/components/home/CTASection";

const Index = () => {
  return (
    <>
      <Helmet>
        <title>SơnViệt - Thương hiệu sơn cao cấp hàng đầu Việt Nam</title>
        <meta
          name="description"
          content="SơnViệt cung cấp các loại sơn nội thất, ngoại thất, chống thấm, công nghiệp chất lượng cao. Bảo hành 10 năm, giao hàng toàn quốc."
        />
        <meta
          name="keywords"
          content="sơn, sơn nội thất, sơn ngoại thất, sơn chống thấm, sơn công nghiệp, sơn Việt Nam"
        />
        <link rel="canonical" href="https://sonviet.com" />
      </Helmet>
      <Layout>
        <HeroSection />
        <CategoriesSection />
        <FeaturedProducts />
        <WhyChooseUs />
        <TestimonialsSection />
        <CTASection />
      </Layout>
    </>
  );
};

export default Index;
