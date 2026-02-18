import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useParams, Link } from "wouter";
import { ShoppingCart, Minus, Plus, ChevronRight, Home, Star, Truck, Shield, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import ProductGrid from "@/components/product-grid";
import { useCart } from "@/lib/cart";
import { useToast } from "@/hooks/use-toast";
import { getProduct, getProducts } from "@/lib/api";
import type { WooProduct } from "@/lib/types";

export default function ProductPage() {
  const params = useParams<{ slug: string }>();
  const slug = params.slug || "";
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const { addItem } = useCart();
  const { toast } = useToast();

  const { data: product, isLoading } = useQuery<WooProduct>({
    queryKey: ["/api/wc/products", slug],
    queryFn: () => getProduct(slug),
    staleTime: 1000 * 60 * 5,
    enabled: !!slug,
  });

  const { data: relatedProducts } = useQuery<WooProduct[]>({
    queryKey: ["/api/wc/products", "related", product?.id],
    queryFn: () =>
      getProducts({
        include: product!.related_ids?.slice(0, 4).join(",") || "",
        per_page: "4",
      }),
    staleTime: 1000 * 60 * 5,
    enabled: !!product?.related_ids?.length,
  });

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <Skeleton className="aspect-square rounded-md" />
          <div className="space-y-4">
            <Skeleton className="h-8 w-3/4" />
            <Skeleton className="h-6 w-1/3" />
            <Skeleton className="h-20 w-full" />
            <Skeleton className="h-10 w-40" />
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <h1 className="text-2xl font-heading font-bold mb-2">Product Not Found</h1>
        <p className="text-muted-foreground mb-4">Sorry, we couldn't find this product.</p>
        <Link href="/shop"><Button>Continue Shopping</Button></Link>
      </div>
    );
  }

  const images = product.images?.length ? product.images : [{ id: 0, src: "/placeholder.png", name: "placeholder", alt: product.name }];
  const discount = product.on_sale
    ? Math.round(((parseFloat(product.regular_price) - parseFloat(product.sale_price)) / parseFloat(product.regular_price)) * 100)
    : 0;
  const rating = parseFloat(product.average_rating || "0");

  const handleAddToCart = () => {
    addItem(product, quantity);
    toast({
      title: "Added to cart",
      description: `${quantity}x ${product.name} added to your cart.`,
    });
  };

  return (
    <div className="container mx-auto px-4 py-6">
      <nav className="flex items-center gap-1 text-xs text-muted-foreground mb-6 flex-wrap">
        <Link href="/"><span className="cursor-pointer hover:text-primary flex items-center gap-1"><Home className="h-3 w-3" /> Home</span></Link>
        <ChevronRight className="h-3 w-3" />
        <Link href="/shop"><span className="cursor-pointer hover:text-primary">Shop</span></Link>
        {product.categories?.[0] && (
          <>
            <ChevronRight className="h-3 w-3" />
            <Link href={`/category/${product.categories[0].slug}`}>
              <span className="cursor-pointer hover:text-primary">{product.categories[0].name}</span>
            </Link>
          </>
        )}
        <ChevronRight className="h-3 w-3" />
        <span className="font-medium text-foreground line-clamp-1">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-10">
        <div>
          <div className="relative aspect-square overflow-hidden rounded-md bg-card border mb-3">
            {discount > 0 && (
              <Badge className="absolute top-3 left-3 z-10">-{discount}%</Badge>
            )}
            <img
              src={images[selectedImage]?.src}
              alt={images[selectedImage]?.alt || product.name}
              className="w-full h-full object-contain"
              data-testid="img-product-main"
            />
          </div>
          {images.length > 1 && (
            <div className="flex gap-2 overflow-x-auto pb-2">
              {images.map((img, i) => (
                <button
                  key={img.id}
                  onClick={() => setSelectedImage(i)}
                  className={`shrink-0 w-16 h-16 rounded-md overflow-hidden border-2 transition-colors ${
                    i === selectedImage ? "border-primary" : "border-transparent"
                  }`}
                  data-testid={`button-thumbnail-${i}`}
                >
                  <img src={img.src} alt={img.alt} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div>
          <h1 className="font-heading text-xl md:text-2xl lg:text-3xl font-bold mb-3" data-testid="text-product-title">
            {product.name}
          </h1>

          {rating > 0 && (
            <div className="flex items-center gap-2 mb-3">
              <div className="flex items-center gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className={`h-4 w-4 ${i < Math.round(rating) ? "fill-primary text-primary" : "text-muted"}`} />
                ))}
              </div>
              <span className="text-sm text-muted-foreground">({product.rating_count} reviews)</span>
            </div>
          )}

          <div className="flex items-center gap-3 mb-4 flex-wrap">
            {product.on_sale ? (
              <>
                <span className="text-lg line-through text-muted-foreground">Rs {parseInt(product.regular_price).toLocaleString()}</span>
                <span className="text-2xl font-bold text-primary" data-testid="text-product-price">
                  Rs {parseInt(product.sale_price).toLocaleString()}
                </span>
                <Badge variant="secondary">Save {discount}%</Badge>
              </>
            ) : (
              <span className="text-2xl font-bold" data-testid="text-product-price">
                Rs {parseInt(product.price || "0").toLocaleString()}
              </span>
            )}
          </div>

          {product.short_description && (
            <div
              className="text-sm text-muted-foreground mb-4 leading-relaxed prose prose-sm max-w-none"
              dangerouslySetInnerHTML={{ __html: product.short_description }}
            />
          )}

          {product.attributes?.length > 0 && (
            <div className="mb-4 space-y-2">
              {product.attributes.map((attr) => (
                <div key={attr.id} className="flex items-center gap-2 text-sm">
                  <span className="font-medium">{attr.name}:</span>
                  <span className="text-muted-foreground">{attr.options.join(", ")}</span>
                </div>
              ))}
            </div>
          )}

          <div className="flex items-center gap-3 mb-6 flex-wrap">
            <div className="flex items-center border rounded-md">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                data-testid="button-qty-minus"
              >
                <Minus className="h-4 w-4" />
              </Button>
              <span className="w-10 text-center text-sm font-medium" data-testid="text-quantity">{quantity}</span>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setQuantity((q) => q + 1)}
                data-testid="button-qty-plus"
              >
                <Plus className="h-4 w-4" />
              </Button>
            </div>
            <Button onClick={handleAddToCart} className="flex-1 sm:flex-none px-8" data-testid="button-add-to-cart">
              <ShoppingCart className="h-4 w-4 mr-2" /> Add to Cart
            </Button>
          </div>

          <div className="flex items-center gap-2 mb-4 text-sm">
            <span className="font-medium">Availability:</span>
            <Badge variant={product.stock_status === "instock" ? "default" : "secondary"}>
              {product.stock_status === "instock" ? "In Stock" : "Out of Stock"}
            </Badge>
          </div>

          {product.categories?.length > 0 && (
            <div className="flex items-center gap-2 mb-6 text-sm flex-wrap">
              <span className="font-medium">Categories:</span>
              {product.categories.map((cat, i) => (
                <Link key={cat.id} href={`/category/${cat.slug}`}>
                  <span className="text-primary cursor-pointer hover:underline">
                    {cat.name}{i < product.categories.length - 1 ? "," : ""}
                  </span>
                </Link>
              ))}
            </div>
          )}

          <div className="grid grid-cols-3 gap-3 border-t pt-4">
            <div className="flex items-center gap-2 text-xs">
              <Truck className="h-4 w-4 text-primary shrink-0" />
              <span>Free Shipping</span>
            </div>
            <div className="flex items-center gap-2 text-xs">
              <Shield className="h-4 w-4 text-primary shrink-0" />
              <span>100% Authentic</span>
            </div>
            <div className="flex items-center gap-2 text-xs">
              <RotateCcw className="h-4 w-4 text-primary shrink-0" />
              <span>Easy Returns</span>
            </div>
          </div>
        </div>
      </div>

      {product.description && (
        <div className="mt-10">
          <Tabs defaultValue="description">
            <TabsList>
              <TabsTrigger value="description" data-testid="tab-description">Description</TabsTrigger>
              <TabsTrigger value="info" data-testid="tab-info">Additional Info</TabsTrigger>
            </TabsList>
            <TabsContent value="description" className="mt-4">
              <div
                className="prose prose-sm max-w-none text-muted-foreground"
                dangerouslySetInnerHTML={{ __html: product.description }}
              />
            </TabsContent>
            <TabsContent value="info" className="mt-4">
              <div className="space-y-2 text-sm">
                {product.sku && (
                  <div className="flex gap-2"><span className="font-medium">SKU:</span><span className="text-muted-foreground">{product.sku}</span></div>
                )}
                {product.attributes?.map((attr) => (
                  <div key={attr.id} className="flex gap-2">
                    <span className="font-medium">{attr.name}:</span>
                    <span className="text-muted-foreground">{attr.options.join(", ")}</span>
                  </div>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      )}

      {relatedProducts && relatedProducts.length > 0 && (
        <div className="mt-12">
          <h2 className="font-heading text-xl md:text-2xl font-bold mb-6">You May Also Like</h2>
          <ProductGrid products={relatedProducts} />
        </div>
      )}
    </div>
  );
}
