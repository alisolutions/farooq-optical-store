import { useQuery } from "@tanstack/react-query";
import { useSearch } from "wouter";
import { Search, Home, ChevronRight } from "lucide-react";
import { Link } from "wouter";
import ProductGrid from "@/components/product-grid";
import { searchProducts } from "@/lib/api";
import type { WooProduct } from "@/lib/types";

export default function SearchPage() {
  const searchString = useSearch();
  const params = new URLSearchParams(searchString);
  const query = params.get("q") || "";

  const { data: products, isLoading, isError } = useQuery<WooProduct[]>({
    queryKey: ["/api/wc/products", "search", query],
    queryFn: () => searchProducts(query, { per_page: "20" }),
    staleTime: 1000 * 60 * 2,
    enabled: !!query,
  });

  return (
    <div className="container mx-auto px-4 py-6">
      <nav className="flex items-center gap-1 text-xs text-muted-foreground mb-4 flex-wrap">
        <Link href="/"><span className="cursor-pointer hover:text-primary flex items-center gap-1"><Home className="h-3 w-3" /> Home</span></Link>
        <ChevronRight className="h-3 w-3" />
        <span className="font-medium text-foreground">Search</span>
      </nav>

      <div className="mb-6">
        <h1 className="font-heading text-2xl md:text-3xl font-bold flex items-center gap-2" data-testid="text-search-title">
          <Search className="h-6 w-6" />
          Search Results
        </h1>
        {query && (
          <p className="text-sm text-muted-foreground mt-1">
            {isLoading
              ? `Searching for "${query}"...`
              : `${products?.length || 0} results for "${query}"`}
          </p>
        )}
      </div>

      {!query ? (
        <div className="text-center py-16">
          <Search className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
          <p className="text-muted-foreground">Enter a search term to find products</p>
        </div>
      ) : (
        <ProductGrid products={products || []} isLoading={isLoading} isError={isError} />
      )}
    </div>
  );
}
