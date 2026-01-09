import { Link } from "react-router-dom";
import { categories } from "@/data/products";
import { ArrowRight } from "lucide-react";

const CategoriesSection = () => {
  return (
    <section className="section-padding bg-background">
      <div className="container-custom">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
            Danh mục sản phẩm
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Khám phá đầy đủ các dòng sơn chất lượng cao, đáp ứng mọi nhu cầu từ nội thất đến công nghiệp
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category, index) => (
            <Link
              key={category.id}
              to={`/danh-muc/${category.slug}`}
              className="group relative rounded-2xl overflow-hidden aspect-[4/3] shadow-card hover:shadow-card-hover transition-all duration-300"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <img
                src={category.image}
                alt={category.name}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/40 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6 text-secondary">
                <h3 className="font-display text-xl font-semibold mb-1">{category.name}</h3>
                <p className="text-secondary/80 text-sm mb-3 line-clamp-2">{category.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-secondary/60">{category.productCount} sản phẩm</span>
                  <div className="flex items-center gap-1 text-sm font-medium group-hover:gap-2 transition-all">
                    Xem thêm <ArrowRight className="h-4 w-4" />
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategoriesSection;
