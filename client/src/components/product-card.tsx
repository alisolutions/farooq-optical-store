import { Link } from "wouter";
import { ShoppingCart, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { useCart } from "@/lib/cart";
import { useToast } from "@/hooks/use-toast";
import type { WooProduct } from "@/lib/types";

function getDiscountPercent(regular: string, sale: string): number {
  const r = parseFloat(regular);
  const s = parseFloat(sale);
  if (!r || !s || r <= s) return 0;
  return Math.round(((r - s) / r) * 100);
}

export default function ProductCard({ product }: { product: WooProduct }) {
  const { addItem } = useCart();
  const { toast } = useToast();
  const discount = product.on_sale
    ? getDiscountPercent(product.regular_price, product.sale_price)
    : 0;

  const mainImage = product.images?.[0]?.src || "/placeholder.png";
  const rating = parseFloat(product.average_rating || "0");

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem(product);
    toast({
      title: "Added to cart",
      description: `${product.name} has been added to your cart.`,
    });
  };

  const sizeAttr = product.attributes?.find(
    (a) => a.name.toLowerCase() === "size" || a.name.toLowerCase() === "pa_size"
  );

  return (
    <Link href={`/product/${product.slug}`}>
      <Card className="group cursor-pointer overflow-visible h-full flex flex-col hover-elevate" data-testid={`card-product-${product.id}`}>
        <div className="relative aspect-square overflow-hidden rounded-t-md bg-card">
          {discount > 0 && (
            <Badge className="absolute top-2 left-2 z-10 text-xs">
              -{discount}%
            </Badge>
          )}
          <img
            src={mainImage}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
            loading="lazy"
          />
          <div className="absolute bottom-0 left-0 right-0 p-2 opacity-0 group-hover:opacity-100 transition-opacity">
            <Button
              onClick={handleAddToCart}
              className="w-full"
              size="sm"
              data-testid={`button-add-cart-${product.id}`}
            >
              <ShoppingCart className="h-4 w-4 mr-1" /> Add to Cart
            </Button>
          </div>
        </div>
        <div className="p-3 flex flex-col flex-1">
          <h3 className="text-sm font-medium line-clamp-2 mb-1 min-h-[2.5rem]" data-testid={`text-product-name-${product.id}`}>
            {product.name}
          </h3>
          {rating > 0 && (
            <div className="flex items-center gap-1 mb-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className={`h-3 w-3 ${i < Math.round(rating) ? "fill-primary text-primary" : "text-muted"}`}
                />
              ))}
              <span className="text-xs text-muted-foreground">({product.rating_count})</span>
            </div>
          )}
          <div className="mt-auto flex items-center gap-2 flex-wrap">
            {product.on_sale ? (
              <>
                <span className="text-sm line-through text-muted-foreground">Rs {parseInt(product.regular_price).toLocaleString()}</span>
                <span className="text-base font-bold text-primary" data-testid={`text-price-${product.id}`}>
                  Rs {parseInt(product.sale_price).toLocaleString()}
                </span>
              </>
            ) : (
              <span className="text-base font-bold" data-testid={`text-price-${product.id}`}>
                Rs {parseInt(product.price || "0").toLocaleString()}
              </span>
            )}
          </div>
          {sizeAttr && (
            <span className="text-xs text-muted-foreground mt-1">Size: {sizeAttr.options.join(", ")}</span>
          )}
        </div>
      </Card>
    </Link>
  );
}
