import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import Layout from "@/components/layout/Layout";
import { getProductBySlug, products } from "@/data/products";
import ProductCard from "@/components/product/ProductCard";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Check, Phone, Truck, Shield, ChevronRight } from "lucide-react";

const ProductDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const product = getProductBySlug(slug || "");

  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedColor, setSelectedColor] = useState(0);

  if (!product) {
    return (
      <Layout>
        <div className="container-custom section-padding text-center">
          <h1 className="text-2xl font-bold mb-4">Không tìm thấy sản phẩm</h1>
          <Button asChild>
            <Link to="/san-pham">Quay lại danh sách sản phẩm</Link>
          </Button>
        </div>
      </Layout>
    );
  }

  const relatedProducts = products
    .filter((p) => p.categorySlug === product.categorySlug && p.id !== product.id)
    .slice(0, 4);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND",
    }).format(price);
  };

  return (
    <>
      <Helmet>
        <title>{product.name} | SơnViệt</title>
        <meta name="description" content={product.description} />
        <meta property="og:title" content={`${product.name} | SơnViệt`} />
        <meta property="og:description" content={product.description} />
        <meta property="og:image" content={product.image} />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Product",
            name: product.name,
            description: product.description,
            image: product.image,
            offers: {
              "@type": "Offer",
              price: product.price,
              priceCurrency: "VND",
            },
          })}
        </script>
      </Helmet>
      <Layout>
        {/* Breadcrumb */}
        <div className="bg-muted py-4">
          <div className="container-custom">
            <nav className="flex items-center gap-2 text-sm">
              <Link to="/" className="text-muted-foreground hover:text-foreground">
                Trang chủ
              </Link>
              <ChevronRight className="h-4 w-4 text-muted-foreground" />
              <Link to="/san-pham" className="text-muted-foreground hover:text-foreground">
                Sản phẩm
              </Link>
              <ChevronRight className="h-4 w-4 text-muted-foreground" />
              <Link
                to={`/danh-muc/${product.categorySlug}`}
                className="text-muted-foreground hover:text-foreground"
              >
                {product.category}
              </Link>
              <ChevronRight className="h-4 w-4 text-muted-foreground" />
              <span className="text-foreground font-medium">{product.name}</span>
            </nav>
          </div>
        </div>

        {/* Product Info */}
        <section className="section-padding">
          <div className="container-custom">
            <div className="grid lg:grid-cols-2 gap-12">
              {/* Images */}
              <div>
                <div className="aspect-square rounded-2xl overflow-hidden bg-muted mb-4">
                  <img
                    src={product.images[selectedImage]}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex gap-3">
                  {product.images.map((image, index) => (
                    <button
                      key={index}
                      onClick={() => setSelectedImage(index)}
                      className={`w-20 h-20 rounded-lg overflow-hidden border-2 transition-colors ${
                        selectedImage === index ? "border-primary" : "border-transparent"
                      }`}
                    >
                      <img
                        src={image}
                        alt={`${product.name} - Ảnh ${index + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              </div>

              {/* Details */}
              <div>
                <div className="flex gap-2 mb-4">
                  {product.isNew && (
                    <Badge className="bg-success text-success-foreground">Mới</Badge>
                  )}
                  {product.isBestSeller && (
                    <Badge className="bg-accent text-accent-foreground">Bán chạy</Badge>
                  )}
                </div>

                <h1 className="text-3xl md:text-4xl font-display font-bold mb-4">
                  {product.name}
                </h1>

                <div className="flex items-baseline gap-4 mb-6">
                  <span className="text-3xl font-bold text-primary">
                    {formatPrice(product.price)}
                  </span>
                  {product.originalPrice && (
                    <span className="text-xl text-muted-foreground line-through">
                      {formatPrice(product.originalPrice)}
                    </span>
                  )}
                </div>

                <p className="text-muted-foreground mb-6">{product.description}</p>

                {/* Color Selection */}
                <div className="mb-6">
                  <p className="font-medium mb-3">Chọn màu sắc:</p>
                  <div className="flex flex-wrap gap-3">
                    {product.colors.map((color, index) => (
                      <button
                        key={index}
                        onClick={() => setSelectedColor(index)}
                        className={`w-10 h-10 rounded-full border-4 transition-all ${
                          selectedColor === index
                            ? "border-primary scale-110"
                            : "border-transparent hover:scale-105"
                        }`}
                        style={{ backgroundColor: color }}
                      />
                    ))}
                  </div>
                </div>

                {/* Specs */}
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="bg-muted p-4 rounded-lg">
                    <p className="text-sm text-muted-foreground">Độ phủ</p>
                    <p className="font-semibold">{product.coverage}</p>
                  </div>
                  <div className="bg-muted p-4 rounded-lg">
                    <p className="text-sm text-muted-foreground">Thời gian khô</p>
                    <p className="font-semibold">{product.dryTime}</p>
                  </div>
                  <div className="bg-muted p-4 rounded-lg">
                    <p className="text-sm text-muted-foreground">Độ bóng</p>
                    <p className="font-semibold">{product.finish}</p>
                  </div>
                  <div className="bg-muted p-4 rounded-lg">
                    <p className="text-sm text-muted-foreground">Danh mục</p>
                    <p className="font-semibold">{product.category}</p>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex flex-col sm:flex-row gap-4 mb-8">
                  <Button size="lg" className="bg-gradient-hero hover:opacity-90 flex-1">
                    <Phone className="mr-2 h-5 w-5" />
                    Liên hệ đặt hàng
                  </Button>
                  <Button asChild size="lg" variant="outline">
                    <Link to="/lien-he">Tư vấn miễn phí</Link>
                  </Button>
                </div>

                {/* Benefits */}
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <Truck className="h-5 w-5 text-success" />
                    <span className="text-sm">Miễn phí giao hàng đơn từ 2 triệu</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Shield className="h-5 w-5 text-success" />
                    <span className="text-sm">Bảo hành chính hãng 10 năm</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Check className="h-5 w-5 text-success" />
                    <span className="text-sm">Đổi trả trong 7 ngày</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Tabs */}
            <Tabs defaultValue="features" className="mt-16">
              <TabsList className="w-full justify-start border-b rounded-none bg-transparent h-auto p-0">
                <TabsTrigger
                  value="features"
                  className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent"
                >
                  Đặc điểm nổi bật
                </TabsTrigger>
                <TabsTrigger
                  value="specs"
                  className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent"
                >
                  Thông số kỹ thuật
                </TabsTrigger>
                <TabsTrigger
                  value="guide"
                  className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent"
                >
                  Hướng dẫn sử dụng
                </TabsTrigger>
              </TabsList>
              <TabsContent value="features" className="pt-6">
                <ul className="space-y-3">
                  {product.features.map((feature, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <Check className="h-5 w-5 text-success mt-0.5 flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </TabsContent>
              <TabsContent value="specs" className="pt-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="flex justify-between py-3 border-b">
                    <span className="text-muted-foreground">Độ phủ</span>
                    <span className="font-medium">{product.coverage}</span>
                  </div>
                  <div className="flex justify-between py-3 border-b">
                    <span className="text-muted-foreground">Thời gian khô</span>
                    <span className="font-medium">{product.dryTime}</span>
                  </div>
                  <div className="flex justify-between py-3 border-b">
                    <span className="text-muted-foreground">Độ bóng</span>
                    <span className="font-medium">{product.finish}</span>
                  </div>
                  <div className="flex justify-between py-3 border-b">
                    <span className="text-muted-foreground">Số màu</span>
                    <span className="font-medium">{product.colors.length} màu</span>
                  </div>
                </div>
              </TabsContent>
              <TabsContent value="guide" className="pt-6">
                <div className="prose max-w-none">
                  <h4>Chuẩn bị bề mặt</h4>
                  <p>
                    Bề mặt phải sạch, khô, không có dầu mỡ, bụi bẩn. Với tường mới, cần để khô tối
                    thiểu 28 ngày trước khi sơn.
                  </p>
                  <h4>Thi công</h4>
                  <p>
                    Khuấy đều sơn trước khi sử dụng. Sơn 2-3 lớp, mỗi lớp cách nhau 2-4 giờ. Dụng cụ:
                    con lăn, cọ hoặc máy phun.
                  </p>
                  <h4>Bảo quản</h4>
                  <p>Đậy kín nắp sau khi sử dụng. Bảo quản nơi khô ráo, thoáng mát.</p>
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </section>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section className="section-padding bg-gradient-soft">
            <div className="container-custom">
              <h2 className="text-2xl md:text-3xl font-display font-bold mb-8">
                Sản phẩm liên quan
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {relatedProducts.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            </div>
          </section>
        )}
      </Layout>
    </>
  );
};

export default ProductDetail;
