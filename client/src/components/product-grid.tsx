import { Skeleton } from "@/components/ui/skeleton";
import ProductCard from "./product-card";
import type { WooProduct } from "@/lib/types";

const COL_MAP: Record<number, string> = {
  2: "lg:grid-cols-2",
  3: "lg:grid-cols-3",
  4: "lg:grid-cols-4",
  5: "lg:grid-cols-5",
  6: "lg:grid-cols-6",
};

interface ProductGridProps {
  products: WooProduct[];
  isLoading?: boolean;
  isError?: boolean;
  columns?: number;
}

export default function ProductGrid({ products, isLoading, isError, columns = 4 }: ProductGridProps) {
  const lgCols = COL_MAP[columns] || "lg:grid-cols-4";

  if (isLoading) {
    return (
      <div className={`grid grid-cols-2 md:grid-cols-3 ${lgCols} gap-4`}>
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="flex flex-col gap-2">
            <Skeleton className="aspect-square rounded-md" />
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-4 w-1/2" />
          </div>
        ))}
      </div>
    );
  }

  if (isError) {
    return (
      <div className="text-center py-16">
        <p className="text-destructive text-lg font-medium">Failed to load products</p>
        <p className="text-sm text-muted-foreground mt-1">Please try again later or check your connection</p>
      </div>
    );
  }

  if (!products || products.length === 0) {
    return (
      <div className="text-center py-16">
        <p className="text-muted-foreground text-lg">No products found</p>
        <p className="text-sm text-muted-foreground mt-1">Check back soon for new arrivals</p>
      </div>
    );
  }

  return (
    <div className={`grid grid-cols-2 md:grid-cols-3 ${lgCols} gap-4`}>
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
