import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import Layout from "@/components/layout/Layout";
import { categories } from "@/data/products";
import { ArrowRight } from "lucide-react";

const Categories = () => {
  return (
    <>
      <Helmet>
        <title>Danh mục sản phẩm | SơnViệt</title>
        <meta
          name="description"
          content="Khám phá các danh mục sơn đa dạng từ SơnViệt: Sơn nội thất, sơn ngoại thất, sơn chống thấm, sơn công nghiệp, sơn gỗ và kim loại."
        />
      </Helmet>
      <Layout>
        {/* Hero */}
        <section className="bg-gradient-soft py-12 md:py-16">
          <div className="container-custom">
            <h1 className="text-3xl md:text-4xl font-display font-bold mb-4">
              Danh mục sản phẩm
            </h1>
            <p className="text-muted-foreground max-w-2xl">
              Khám phá đầy đủ các dòng sơn chất lượng cao, đáp ứng mọi nhu cầu từ nội thất đến công nghiệp
            </p>
          </div>
        </section>

        {/* Categories Grid */}
        <section className="section-padding">
          <div className="container-custom">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {categories.map((category, index) => (
                <Link
                  key={category.id}
                  to={`/danh-muc/${category.slug}`}
                  className="group relative rounded-2xl overflow-hidden aspect-[16/9] shadow-card hover:shadow-card-hover transition-all duration-300"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <img
                    src={category.image}
                    alt={category.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/40 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-8 text-secondary">
                    <h2 className="font-display text-2xl md:text-3xl font-bold mb-2">
                      {category.name}
                    </h2>
                    <p className="text-secondary/80 mb-4 line-clamp-2">{category.description}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-secondary/60">{category.productCount} sản phẩm</span>
                      <div className="flex items-center gap-2 font-medium group-hover:gap-3 transition-all">
                        Xem sản phẩm <ArrowRight className="h-5 w-5" />
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </Layout>
    </>
  );
};

export default Categories;
