import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Search, Menu, X, Phone, Mail, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { categories } from "@/data/products";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/san-pham?search=${encodeURIComponent(searchQuery)}`);
      setSearchQuery("");
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Top bar */}
      <div className="bg-primary text-primary-foreground">
        <div className="container-custom flex items-center justify-between py-2 text-sm">
          <div className="hidden md:flex items-center gap-6">
            <a href="tel:1900xxxx" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
              <Phone className="h-4 w-4" />
              <span>1900 XXXX</span>
            </a>
            <a href="mailto:info@sonviet.com" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
              <Mail className="h-4 w-4" />
              <span>info@sonviet.com</span>
            </a>
          </div>
          <div className="flex items-center gap-4 text-xs md:text-sm">
            <span>Miễn phí giao hàng đơn từ 2 triệu</span>
          </div>
        </div>
      </div>

      {/* Main header */}
      <div className="bg-background shadow-md">
        <div className="container-custom flex items-center justify-between py-4">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-hero rounded-lg flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-xl">S</span>
            </div>
            <span className="font-display text-2xl font-bold text-primary">SơnViệt</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            <Link to="/" className="font-medium text-foreground hover:text-primary transition-colors">
              Trang chủ
            </Link>
            <DropdownMenu>
              <DropdownMenuTrigger className="flex items-center gap-1 font-medium text-foreground hover:text-primary transition-colors">
                Sản phẩm <ChevronDown className="h-4 w-4" />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="w-56">
                <DropdownMenuItem asChild>
                  <Link to="/san-pham" className="w-full cursor-pointer">
                    Tất cả sản phẩm
                  </Link>
                </DropdownMenuItem>
                {categories.map((cat) => (
                  <DropdownMenuItem key={cat.id} asChild>
                    <Link to={`/danh-muc/${cat.slug}`} className="w-full cursor-pointer">
                      {cat.name}
                    </Link>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
            <Link to="/danh-muc" className="font-medium text-foreground hover:text-primary transition-colors">
              Danh mục
            </Link>
            <Link to="/tin-tuc" className="font-medium text-foreground hover:text-primary transition-colors">
              Tin tức
            </Link>
            <Link to="/ve-chung-toi" className="font-medium text-foreground hover:text-primary transition-colors">
              Về chúng tôi
            </Link>
            <Link to="/lien-he" className="font-medium text-foreground hover:text-primary transition-colors">
              Liên hệ
            </Link>
          </nav>

          {/* Search & Actions */}
          <div className="flex items-center gap-4">
            <form onSubmit={handleSearch} className="hidden md:flex items-center">
              <div className="relative">
                <Input
                  type="text"
                  placeholder="Tìm kiếm sản phẩm..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-64 pr-10"
                />
                <Button
                  type="submit"
                  variant="ghost"
                  size="icon"
                  className="absolute right-0 top-0 h-full"
                >
                  <Search className="h-4 w-4" />
                </Button>
              </div>
            </form>

            {/* Mobile menu button */}
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="lg:hidden border-t bg-background animate-slide-up">
            <div className="container-custom py-4 space-y-4">
              <form onSubmit={handleSearch} className="flex items-center gap-2">
                <Input
                  type="text"
                  placeholder="Tìm kiếm sản phẩm..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="flex-1"
                />
                <Button type="submit" size="icon">
                  <Search className="h-4 w-4" />
                </Button>
              </form>
              <nav className="flex flex-col gap-3">
                <Link
                  to="/"
                  className="font-medium text-foreground hover:text-primary py-2"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Trang chủ
                </Link>
                <Link
                  to="/san-pham"
                  className="font-medium text-foreground hover:text-primary py-2"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Sản phẩm
                </Link>
                <Link
                  to="/danh-muc"
                  className="font-medium text-foreground hover:text-primary py-2"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Danh mục
                </Link>
                <Link
                  to="/tin-tuc"
                  className="font-medium text-foreground hover:text-primary py-2"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Tin tức
                </Link>
                <Link
                  to="/ve-chung-toi"
                  className="font-medium text-foreground hover:text-primary py-2"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Về chúng tôi
                </Link>
                <Link
                  to="/lien-he"
                  className="font-medium text-foreground hover:text-primary py-2"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Liên hệ
                </Link>
              </nav>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
