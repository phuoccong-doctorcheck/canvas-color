import { useState, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import Layout from "@/components/layout/Layout";
import ProductCard from "@/components/product/ProductCard";
import ProductFilter from "@/components/product/ProductFilter";
import { products, searchProducts } from "@/data/products";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Grid3X3, Grid2X2, Filter, X } from "lucide-react";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";

const Products = () => {
  const [searchParams] = useSearchParams();
  const searchQuery = searchParams.get("search") || "";

  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 2000000]);
  const [sortBy, setSortBy] = useState("newest");
  const [gridCols, setGridCols] = useState(4);

  const filteredProducts = useMemo(() => {
    let result = searchQuery ? searchProducts(searchQuery) : products;

    // Filter by category
    if (selectedCategories.length > 0) {
      result = result.filter((p) => selectedCategories.includes(p.categorySlug));
    }

    // Filter by price
    result = result.filter((p) => p.price >= priceRange[0] && p.price <= priceRange[1]);

    // Sort
    switch (sortBy) {
      case "price-asc":
        result.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        result.sort((a, b) => b.price - a.price);
        break;
      case "name":
        result.sort((a, b) => a.name.localeCompare(b.name));
        break;
      default:
        // newest - keep original order
        break;
    }

    return result;
  }, [searchQuery, selectedCategories, priceRange, sortBy]);

  const handleReset = () => {
    setSelectedCategories([]);
    setPriceRange([0, 2000000]);
  };

  return (
    <>
      <Helmet>
        <title>
          {searchQuery ? `Kết quả tìm kiếm "${searchQuery}"` : "Sản phẩm"} | SơnViệt
        </title>
        <meta
          name="description"
          content="Khám phá đầy đủ các loại sơn chất lượng cao từ SơnViệt: sơn nội thất, sơn ngoại thất, sơn chống thấm, sơn công nghiệp và nhiều hơn nữa."
        />
      </Helmet>
      <Layout>
        {/* Hero */}
        <section className="bg-gradient-soft py-12 md:py-16">
          <div className="container-custom">
            <h1 className="text-3xl md:text-4xl font-display font-bold mb-4">
              {searchQuery ? `Kết quả tìm kiếm "${searchQuery}"` : "Tất cả sản phẩm"}
            </h1>
            <p className="text-muted-foreground">
              {filteredProducts.length} sản phẩm
            </p>
          </div>
        </section>

        <section className="section-padding">
          <div className="container-custom">
            <div className="flex flex-col lg:flex-row gap-8">
              {/* Desktop Filter */}
              <aside className="hidden lg:block w-72 flex-shrink-0">
                <ProductFilter
                  selectedCategories={selectedCategories}
                  onCategoryChange={setSelectedCategories}
                  priceRange={priceRange}
                  onPriceChange={setPriceRange}
                  onReset={handleReset}
                />
              </aside>

              {/* Products */}
              <div className="flex-1">
                {/* Toolbar */}
                <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                  <div className="flex items-center gap-2">
                    {/* Mobile Filter */}
                    <Sheet>
                      <SheetTrigger asChild>
                        <Button variant="outline" size="sm" className="lg:hidden">
                          <Filter className="h-4 w-4 mr-2" />
                          Bộ lọc
                        </Button>
                      </SheetTrigger>
                      <SheetContent side="left">
                        <SheetHeader>
                          <SheetTitle>Bộ lọc</SheetTitle>
                        </SheetHeader>
                        <div className="mt-4">
                          <ProductFilter
                            selectedCategories={selectedCategories}
                            onCategoryChange={setSelectedCategories}
                            priceRange={priceRange}
                            onPriceChange={setPriceRange}
                            onReset={handleReset}
                          />
                        </div>
                      </SheetContent>
                    </Sheet>

                    {/* Active filters */}
                    {selectedCategories.length > 0 && (
                      <div className="flex items-center gap-2">
                        <span className="text-sm text-muted-foreground">Đang lọc:</span>
                        {selectedCategories.map((cat) => (
                          <Button
                            key={cat}
                            variant="secondary"
                            size="sm"
                            onClick={() =>
                              setSelectedCategories(selectedCategories.filter((c) => c !== cat))
                            }
                          >
                            {cat}
                            <X className="h-3 w-3 ml-1" />
                          </Button>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="flex items-center gap-4">
                    {/* Sort */}
                    <Select value={sortBy} onValueChange={setSortBy}>
                      <SelectTrigger className="w-[180px]">
                        <SelectValue placeholder="Sắp xếp" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="newest">Mới nhất</SelectItem>
                        <SelectItem value="price-asc">Giá: Thấp đến cao</SelectItem>
                        <SelectItem value="price-desc">Giá: Cao đến thấp</SelectItem>
                        <SelectItem value="name">Tên A-Z</SelectItem>
                      </SelectContent>
                    </Select>

                    {/* Grid toggle */}
                    <div className="hidden md:flex items-center gap-1">
                      <Button
                        variant={gridCols === 3 ? "secondary" : "ghost"}
                        size="icon"
                        onClick={() => setGridCols(3)}
                      >
                        <Grid2X2 className="h-4 w-4" />
                      </Button>
                      <Button
                        variant={gridCols === 4 ? "secondary" : "ghost"}
                        size="icon"
                        onClick={() => setGridCols(4)}
                      >
                        <Grid3X3 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>

                {/* Product Grid */}
                {filteredProducts.length > 0 ? (
                  <div
                    className={`grid grid-cols-1 sm:grid-cols-2 gap-6 ${
                      gridCols === 3 ? "lg:grid-cols-3" : "lg:grid-cols-4"
                    }`}
                  >
                    {filteredProducts.map((product) => (
                      <ProductCard key={product.id} product={product} />
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-16">
                    <p className="text-muted-foreground text-lg">
                      Không tìm thấy sản phẩm phù hợp
                    </p>
                    <Button variant="link" onClick={handleReset}>
                      Xóa bộ lọc
                    </Button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      </Layout>
    </>
  );
};

export default Products;
