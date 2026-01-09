import { useState } from "react";
import { categories } from "@/data/products";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Slider } from "@/components/ui/slider";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

interface ProductFilterProps {
  selectedCategories: string[];
  onCategoryChange: (categories: string[]) => void;
  priceRange: [number, number];
  onPriceChange: (range: [number, number]) => void;
  onReset: () => void;
}

const ProductFilter = ({
  selectedCategories,
  onCategoryChange,
  priceRange,
  onPriceChange,
  onReset,
}: ProductFilterProps) => {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("vi-VN").format(price);
  };

  const handleCategoryToggle = (categorySlug: string) => {
    if (selectedCategories.includes(categorySlug)) {
      onCategoryChange(selectedCategories.filter((c) => c !== categorySlug));
    } else {
      onCategoryChange([...selectedCategories, categorySlug]);
    }
  };

  return (
    <div className="bg-card rounded-xl p-6 shadow-card">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-display text-lg font-semibold">Bộ lọc</h3>
        <Button variant="ghost" size="sm" onClick={onReset}>
          Đặt lại
        </Button>
      </div>

      <Accordion type="multiple" defaultValue={["category", "price"]} className="space-y-2">
        <AccordionItem value="category">
          <AccordionTrigger className="text-sm font-medium">Danh mục</AccordionTrigger>
          <AccordionContent>
            <div className="space-y-3 pt-2">
              {categories.map((category) => (
                <label
                  key={category.id}
                  className="flex items-center gap-3 cursor-pointer"
                >
                  <Checkbox
                    checked={selectedCategories.includes(category.slug)}
                    onCheckedChange={() => handleCategoryToggle(category.slug)}
                  />
                  <span className="text-sm">{category.name}</span>
                </label>
              ))}
            </div>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="price">
          <AccordionTrigger className="text-sm font-medium">Giá</AccordionTrigger>
          <AccordionContent>
            <div className="pt-4 px-2">
              <Slider
                value={priceRange}
                onValueChange={(value) => onPriceChange(value as [number, number])}
                min={0}
                max={2000000}
                step={50000}
              />
              <div className="flex justify-between mt-3 text-sm text-muted-foreground">
                <span>{formatPrice(priceRange[0])}đ</span>
                <span>{formatPrice(priceRange[1])}đ</span>
              </div>
            </div>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="finish">
          <AccordionTrigger className="text-sm font-medium">Độ bóng</AccordionTrigger>
          <AccordionContent>
            <div className="space-y-3 pt-2">
              {["Mờ", "Bán bóng", "Bóng", "Nhám"].map((finish) => (
                <label key={finish} className="flex items-center gap-3 cursor-pointer">
                  <Checkbox />
                  <span className="text-sm">{finish}</span>
                </label>
              ))}
            </div>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  );
};

export default ProductFilter;
