import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Search, ShoppingCart, Menu, X, Phone, MapPin, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { useCart } from "@/lib/cart";
import { useQuery } from "@tanstack/react-query";
import { getCategories } from "@/lib/api";
import type { WooCategory } from "@/lib/types";

function SearchBar({ onSearch, className }: { onSearch: (q: string) => void; className?: string }) {
  const [query, setQuery] = useState("");
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) onSearch(query.trim());
  };
  return (
    <form onSubmit={handleSubmit} className={`relative ${className || ""}`}>
      <input
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search for products..."
        className="w-full h-10 pl-4 pr-10 rounded-full border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
        data-testid="input-search"
      />
      <button
        type="submit"
        className="absolute right-1 top-1/2 -translate-y-1/2 h-8 w-8 flex items-center justify-center rounded-full bg-primary text-primary-foreground"
        data-testid="button-search-submit"
      >
        <Search className="h-4 w-4" />
      </button>
    </form>
  );
}

const NAV_LINKS = [
  { label: "Screen Glasses", href: "/category/screen-glasses" },
  { label: "Intelligent Glasses", href: "/category/intelligent-glasses" },
  { label: "Eyeglasses", href: "/category/eyeglasses" },
  { label: "Female Glasses", href: "/category/female-glasses" },
  { label: "Sunglasses", href: "/category/sunglasses" },
  { label: "Contact Lenses", href: "/category/contact-lenses" },
  { label: "About Us", href: "/about" },
];

export default function Header() {
  const [, navigate] = useLocation();
  const { totalItems } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [catOpen, setCatOpen] = useState(false);

  const { data: categories } = useQuery<WooCategory[]>({
    queryKey: ["/api/wc/categories"],
    queryFn: () => getCategories(),
    staleTime: 1000 * 60 * 5,
  });

  const mainCategories = categories?.filter((c) => c.parent === 0 && c.slug !== "uncategorized") || [];

  const handleSearch = (q: string) => {
    navigate(`/search?q=${encodeURIComponent(q)}`);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-background">
      <div className="bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 flex items-center justify-between gap-2 h-9 text-xs sm:text-sm">
          <div className="flex items-center gap-4 flex-wrap">
            <span className="flex items-center gap-1">
              <Phone className="h-3 w-3" /> 0300-1234567
            </span>
            <span className="hidden sm:flex items-center gap-1">
              <MapPin className="h-3 w-3" /> Lahore, Pakistan
            </span>
          </div>
          <span className="font-medium">Free Delivery Above Rs 3000</span>
        </div>
      </div>

      <div className="border-b">
        <div className="container mx-auto px-4 flex items-center justify-between gap-4 h-16 md:h-20">
          <Link href="/" data-testid="link-home">
            <span className="font-heading font-bold text-xl md:text-2xl tracking-tight">
              <span className="text-primary">Farooq</span> Optical
            </span>
          </Link>

          <SearchBar onSearch={handleSearch} className="hidden md:block flex-1 max-w-md mx-4" />

          <div className="flex items-center gap-2">
            <Link href="/cart" data-testid="link-cart">
              <Button variant="ghost" size="icon" className="relative">
                <ShoppingCart className="h-5 w-5" />
                {totalItems > 0 && (
                  <Badge className="absolute -top-1 -right-1 h-5 min-w-5 flex items-center justify-center p-0 text-[10px]">
                    {totalItems}
                  </Badge>
                )}
              </Button>
            </Link>

            <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="md:hidden" data-testid="button-mobile-menu">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-80 p-0">
                <div className="flex flex-col h-full">
                  <div className="p-4 border-b">
                    <span className="font-heading font-bold text-xl">
                      <span className="text-primary">Farooq</span> Optical
                    </span>
                  </div>
                  <div className="p-4">
                    <SearchBar onSearch={handleSearch} />
                  </div>
                  <nav className="flex-1 overflow-y-auto">
                    {NAV_LINKS.map((link) => (
                      <Link key={link.href} href={link.href} onClick={() => setMobileOpen(false)}>
                        <div className="px-4 py-3 text-sm hover-elevate cursor-pointer border-b border-border/50">
                          {link.label}
                        </div>
                      </Link>
                    ))}
                    {mainCategories.map((cat) => (
                      <Link key={cat.id} href={`/category/${cat.slug}`} onClick={() => setMobileOpen(false)}>
                        <div className="px-4 py-3 text-sm hover-elevate cursor-pointer border-b border-border/50">
                          {cat.name}
                        </div>
                      </Link>
                    ))}
                  </nav>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>

      <nav className="hidden md:block border-b bg-background">
        <div className="container mx-auto px-4">
          <ul className="flex items-center gap-1 h-11 text-sm overflow-x-auto">
            <li className="relative" onMouseEnter={() => setCatOpen(true)} onMouseLeave={() => setCatOpen(false)}>
              <button className="flex items-center gap-1 px-3 py-2 rounded-md text-sm font-medium hover-elevate" data-testid="button-all-categories">
                All Categories <ChevronDown className="h-3 w-3" />
              </button>
              {catOpen && mainCategories.length > 0 && (
                <div className="absolute top-full left-0 z-50 bg-background border rounded-md shadow-lg min-w-48 py-1">
                  {mainCategories.map((cat) => (
                    <Link key={cat.id} href={`/category/${cat.slug}`} onClick={() => setCatOpen(false)}>
                      <div className="px-4 py-2 text-sm hover-elevate cursor-pointer">
                        {cat.name} {cat.count > 0 && <span className="text-muted-foreground">({cat.count})</span>}
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </li>
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link href={link.href}>
                  <span className="px-3 py-2 rounded-md text-sm font-medium hover-elevate cursor-pointer whitespace-nowrap">
                    {link.label}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </header>
  );
}
