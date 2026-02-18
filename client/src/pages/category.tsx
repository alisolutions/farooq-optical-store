import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useParams, Link } from "wouter";
import { ArrowUpDown, ChevronRight, Home } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import ProductGrid from "@/components/product-grid";
import { getProducts, getCategory, getCategories } from "@/lib/api";
import type { WooProduct, WooCategory } from "@/lib/types";

export default function CategoryPage() {
  const params = useParams<{ slug: string }>();
  const slug = params.slug || "";
  const [page, setPage] = useState(1);
  const [orderby, setOrderby] = useState("date");
  const [order, setOrder] = useState("desc");

  const { data: category, isLoading: catLoading } = useQuery<WooCategory>({
    queryKey: ["/api/wc/categories", slug],
    queryFn: () => getCategory(slug),
    staleTime: 1000 * 60 * 5,
    enabled: !!slug,
  });

  const { data: products, isLoading: prodsLoading, isError: prodsError } = useQuery<WooProduct[]>({
    queryKey: ["/api/wc/products", "category", category?.id, page, orderby, order],
    queryFn: () =>
      getProducts({
        category: String(category!.id),
        per_page: "12",
        page: String(page),
        orderby,
        order,
      }),
    staleTime: 1000 * 60 * 2,
    enabled: !!category?.id,
  });

  return (
    <div className="container mx-auto px-4 py-6">
      <nav className="flex items-center gap-1 text-xs text-muted-foreground mb-4 flex-wrap">
        <Link href="/"><span className="cursor-pointer hover:text-primary flex items-center gap-1"><Home className="h-3 w-3" /> Home</span></Link>
        <ChevronRight className="h-3 w-3" />
        <Link href="/shop"><span className="cursor-pointer hover:text-primary">Shop</span></Link>
        <ChevronRight className="h-3 w-3" />
        {catLoading ? <Skeleton className="h-3 w-24" /> : <span className="font-medium text-foreground">{category?.name || slug}</span>}
      </nav>

      <div className="mb-6">
        {catLoading ? (
          <Skeleton className="h-8 w-64" />
        ) : (
          <>
            <h1 className="font-heading text-2xl md:text-3xl font-bold" data-testid="text-category-title">
              {category?.name || slug}
            </h1>
            {category?.description && (
              <p className="text-sm text-muted-foreground mt-1" dangerouslySetInnerHTML={{ __html: category.description }} />
            )}
            {category?.count !== undefined && (
              <p className="text-sm text-muted-foreground mt-1">{category.count} products</p>
            )}
          </>
        )}
      </div>

      <div className="flex items-center justify-end mb-6">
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
            <SelectItem value="price-asc">Price: Low to High</SelectItem>
            <SelectItem value="price-desc">Price: High to Low</SelectItem>
            <SelectItem value="popularity-desc">Most Popular</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <ProductGrid products={products || []} isLoading={prodsLoading || catLoading} isError={prodsError} />

      {products && products.length >= 12 && (
        <div className="flex items-center justify-center gap-3 mt-8">
          <Button variant="outline" disabled={page <= 1} onClick={() => setPage((p) => Math.max(1, p - 1))} data-testid="button-prev-page">
            Previous
          </Button>
          <span className="text-sm text-muted-foreground">Page {page}</span>
          <Button variant="outline" onClick={() => setPage((p) => p + 1)} data-testid="button-next-page">
            Next
          </Button>
        </div>
      )}
    </div>
  );
}
