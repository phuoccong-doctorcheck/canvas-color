import { useParams, Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import Layout from "@/components/layout/Layout";
import ProductCard from "@/components/product/ProductCard";
import { getCategoryBySlug, getProductsByCategory } from "@/data/products";
import { Button } from "@/components/ui/button";
import { ChevronRight } from "lucide-react";

const CategoryDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const category = getCategoryBySlug(slug || "");
  const products = getProductsByCategory(slug || "");

  if (!category) {
    return (
      <Layout>
        <div className="container-custom section-padding text-center">
          <h1 className="text-2xl font-bold mb-4">Không tìm thấy danh mục</h1>
          <Button asChild>
            <Link to="/danh-muc">Quay lại danh mục</Link>
          </Button>
        </div>
      </Layout>
    );
  }

  return (
    <>
      <Helmet>
        <title>{category.name} | SơnViệt</title>
        <meta name="description" content={category.description} />
      </Helmet>
      <Layout>
        {/* Hero */}
        <section className="relative h-64 md:h-80 overflow-hidden">
          <img
            src={category.image}
            alt={category.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-foreground/60" />
          <div className="absolute inset-0 flex items-center">
            <div className="container-custom">
              <nav className="flex items-center gap-2 text-sm text-secondary/80 mb-4">
                <Link to="/" className="hover:text-secondary">
                  Trang chủ
                </Link>
                <ChevronRight className="h-4 w-4" />
                <Link to="/danh-muc" className="hover:text-secondary">
                  Danh mục
                </Link>
                <ChevronRight className="h-4 w-4" />
                <span className="text-secondary">{category.name}</span>
              </nav>
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-secondary mb-4">
                {category.name}
              </h1>
              <p className="text-secondary/80 max-w-2xl">{category.description}</p>
            </div>
          </div>
        </section>

        {/* Products */}
        <section className="section-padding">
          <div className="container-custom">
            <div className="flex items-center justify-between mb-8">
              <p className="text-muted-foreground">{products.length} sản phẩm</p>
            </div>

            {products.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {products.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="text-center py-16">
                <p className="text-muted-foreground text-lg">
                  Chưa có sản phẩm trong danh mục này
                </p>
                <Button asChild variant="link">
                  <Link to="/san-pham">Xem tất cả sản phẩm</Link>
                </Button>
              </div>
            )}
          </div>
        </section>
      </Layout>
    </>
  );
};

export default CategoryDetail;
