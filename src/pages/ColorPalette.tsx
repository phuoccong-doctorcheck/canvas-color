import { useState } from "react";
import { Helmet } from "react-helmet-async";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Copy, Check } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const colorCategories = [
  {
    name: "Trắng & Be",
    colors: [
      { name: "Trắng tinh khiết", code: "#FFFFFF" },
      { name: "Trắng ngà", code: "#FFFFF0" },
      { name: "Be nhạt", code: "#F5F5DC" },
      { name: "Be kem", code: "#FAF0E6" },
      { name: "Be cát", code: "#E8D5B7" },
      { name: "Be hồng", code: "#FFF0F5" },
    ],
  },
  {
    name: "Xám & Đen",
    colors: [
      { name: "Xám nhạt", code: "#D3D3D3" },
      { name: "Xám trung", code: "#A9A9A9" },
      { name: "Xám than", code: "#696969" },
      { name: "Xám đen", code: "#2F4F4F" },
      { name: "Đen huyền", code: "#1C1C1C" },
      { name: "Xám xanh", code: "#708090" },
    ],
  },
  {
    name: "Xanh dương",
    colors: [
      { name: "Xanh biển nhạt", code: "#B0E0E6" },
      { name: "Xanh da trời", code: "#87CEEB" },
      { name: "Xanh dương", code: "#4169E1" },
      { name: "Xanh navy", code: "#000080" },
      { name: "Xanh teal", code: "#008080" },
      { name: "Xanh ngọc", code: "#40E0D0" },
    ],
  },
  {
    name: "Xanh lá",
    colors: [
      { name: "Xanh bạc hà", code: "#98FB98" },
      { name: "Xanh xô thơm", code: "#8FBC8F" },
      { name: "Xanh olive", code: "#808000" },
      { name: "Xanh rêu", code: "#556B2F" },
      { name: "Xanh ngọc lục", code: "#2E8B57" },
      { name: "Xanh lá đậm", code: "#228B22" },
    ],
  },
  {
    name: "Vàng & Cam",
    colors: [
      { name: "Vàng nhạt", code: "#FFFACD" },
      { name: "Vàng chanh", code: "#FFF44F" },
      { name: "Vàng nghệ", code: "#FFD700" },
      { name: "Cam đào", code: "#FFDAB9" },
      { name: "Cam san hô", code: "#FF7F50" },
      { name: "Cam đất", code: "#E2725B" },
    ],
  },
  {
    name: "Hồng & Đỏ",
    colors: [
      { name: "Hồng phấn", code: "#FFB6C1" },
      { name: "Hồng nude", code: "#E8BCBC" },
      { name: "Hồng đất", code: "#BC8F8F" },
      { name: "Đỏ gạch", code: "#CD5C5C" },
      { name: "Đỏ rượu", code: "#722F37" },
      { name: "Đỏ cherry", code: "#DC143C" },
    ],
  },
  {
    name: "Nâu & Đất",
    colors: [
      { name: "Nâu nhạt", code: "#DEB887" },
      { name: "Nâu gỗ", code: "#D2691E" },
      { name: "Nâu sô cô la", code: "#8B4513" },
      { name: "Nâu cà phê", code: "#6F4E37" },
      { name: "Nâu đất", code: "#A0522D" },
      { name: "Terracotta", code: "#E2725B" },
    ],
  },
  {
    name: "Tím & Lavender",
    colors: [
      { name: "Tím oải hương", code: "#E6E6FA" },
      { name: "Tím nhạt", code: "#DDA0DD" },
      { name: "Tím hoa cà", code: "#DA70D6" },
      { name: "Tím hoàng gia", code: "#7B68EE" },
      { name: "Tím đậm", code: "#663399" },
      { name: "Tím than", code: "#4B0082" },
    ],
  },
];

const ColorPalette = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [copiedColor, setCopiedColor] = useState<string | null>(null);
  const { toast } = useToast();

  const handleCopyColor = async (code: string, name: string) => {
    await navigator.clipboard.writeText(code);
    setCopiedColor(code);
    toast({
      title: "Đã sao chép!",
      description: `Mã màu ${name} (${code}) đã được sao chép`,
    });
    setTimeout(() => setCopiedColor(null), 2000);
  };

  const filteredCategories = colorCategories
    .map((category) => ({
      ...category,
      colors: category.colors.filter(
        (color) =>
          color.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          color.code.toLowerCase().includes(searchQuery.toLowerCase())
      ),
    }))
    .filter((category) => category.colors.length > 0);

  return (
    <>
      <Helmet>
        <title>Bảng màu sơn | SơnViệt</title>
        <meta
          name="description"
          content="Khám phá bảng màu sơn đa dạng với hơn 1000+ màu sắc từ SơnViệt. Tìm màu sơn hoàn hảo cho ngôi nhà của bạn."
        />
      </Helmet>
      <Layout>
        {/* Hero */}
        <section className="bg-gradient-soft py-12 md:py-16">
          <div className="container-custom">
            <h1 className="text-3xl md:text-4xl font-display font-bold mb-4">
              Bảng màu sơn
            </h1>
            <p className="text-muted-foreground max-w-2xl mb-8">
              Khám phá bảng màu phong phú để tìm màu sắc hoàn hảo cho không gian của bạn
            </p>
            <div className="relative max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Tìm kiếm màu sắc..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
        </section>

        {/* Color Categories */}
        <section className="section-padding">
          <div className="container-custom">
            {filteredCategories.map((category, catIndex) => (
              <div key={catIndex} className="mb-12 last:mb-0">
                <h2 className="text-xl font-display font-semibold mb-6">{category.name}</h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
                  {category.colors.map((color, colorIndex) => (
                    <button
                      key={colorIndex}
                      onClick={() => handleCopyColor(color.code, color.name)}
                      className="group bg-card rounded-xl overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300"
                    >
                      <div
                        className="aspect-square relative"
                        style={{ backgroundColor: color.code }}
                      >
                        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-foreground/20">
                          {copiedColor === color.code ? (
                            <Check className="h-6 w-6 text-secondary" />
                          ) : (
                            <Copy className="h-6 w-6 text-secondary" />
                          )}
                        </div>
                      </div>
                      <div className="p-3 text-left">
                        <p className="font-medium text-sm line-clamp-1">{color.name}</p>
                        <p className="text-xs text-muted-foreground">{color.code}</p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            ))}

            {filteredCategories.length === 0 && (
              <div className="text-center py-16">
                <p className="text-muted-foreground">Không tìm thấy màu sắc phù hợp</p>
              </div>
            )}
          </div>
        </section>

        {/* CTA */}
        <section className="section-padding bg-muted">
          <div className="container-custom text-center">
            <h2 className="text-2xl md:text-3xl font-display font-bold mb-4">
              Không tìm thấy màu ưng ý?
            </h2>
            <p className="text-muted-foreground mb-6">
              Liên hệ với chúng tôi để được pha màu theo yêu cầu
            </p>
            <Button asChild size="lg" className="bg-gradient-hero hover:opacity-90">
              <a href="/lien-he">Liên hệ ngay</a>
            </Button>
          </div>
        </section>
      </Layout>
    </>
  );
};

export default ColorPalette;
