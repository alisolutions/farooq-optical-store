import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useLocation } from "wouter";
import { SlidersHorizontal, ArrowUpDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import ProductGrid from "@/components/product-grid";
import { getProducts, getCategories } from "@/lib/api";
import type { WooProduct, WooCategory } from "@/lib/types";

export default function Shop() {
  const [page, setPage] = useState(1);
  const [orderby, setOrderby] = useState("date");
  const [order, setOrder] = useState("desc");
  const [category, setCategory] = useState("");

  const { data: categories } = useQuery<WooCategory[]>({
    queryKey: ["/api/wc/categories"],
    queryFn: () => getCategories(),
    staleTime: 1000 * 60 * 5,
  });

  const params: Record<string, string> = {
    per_page: "12",
    page: String(page),
    orderby,
    order,
  };
  if (category) params.category = category;

  const { data: products, isLoading, isError } = useQuery<WooProduct[]>({
    queryKey: ["/api/wc/products", "shop", page, orderby, order, category],
    queryFn: () => getProducts(params),
    staleTime: 1000 * 60 * 2,
  });

  const mainCats = categories?.filter((c) => c.parent === 0 && c.slug !== "uncategorized") || [];

  return (
    <div className="container mx-auto px-4 py-6">
      <div className="mb-6">
        <h1 className="font-heading text-2xl md:text-3xl font-bold" data-testid="text-shop-title">Shop All Products</h1>
        <p className="text-sm text-muted-foreground mt-1">Browse our complete collection of premium eyewear</p>
      </div>

      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-6">
        <div className="flex items-center gap-2 flex-wrap">
          <Select value={category} onValueChange={(v) => { setCategory(v === "all" ? "" : v); setPage(1); }}>
            <SelectTrigger className="w-40" data-testid="select-category">
              <SlidersHorizontal className="h-4 w-4 mr-1" />
              <SelectValue placeholder="Category" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Categories</SelectItem>
              {mainCats.map((c) => (
                <SelectItem key={c.id} value={String(c.id)}>{c.name}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <Select
          value={`${orderby}-${order}`}
          onValueChange={(v) => {
            const [ob, o] = v.split("-");
            setOrderby(ob);
            setOrder(o);
            setPage(1);
          }}
        >
          <SelectTrigger className="w-44" data-testid="select-sort">
            <ArrowUpDown className="h-4 w-4 mr-1" />
            <SelectValue placeholder="Sort by" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="date-desc">Newest First</SelectItem>
            <SelectItem value="date-asc">Oldest First</SelectItem>
            <SelectItem value="price-asc">Price: Low to High</SelectItem>
            <SelectItem value="price-desc">Price: High to Low</SelectItem>
            <SelectItem value="popularity-desc">Most Popular</SelectItem>
            <SelectItem value="rating-desc">Top Rated</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <ProductGrid products={products || []} isLoading={isLoading} isError={isError} />

      {products && products.length >= 12 && (
        <div className="flex items-center justify-center gap-3 mt-8">
          <Button
            variant="outline"
            disabled={page <= 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            data-testid="button-prev-page"
          >
            Previous
          </Button>
          <span className="text-sm text-muted-foreground">Page {page}</span>
          <Button
            variant="outline"
            onClick={() => setPage((p) => p + 1)}
            data-testid="button-next-page"
          >
            Next
          </Button>
        </div>
      )}
    </div>
  );
}
