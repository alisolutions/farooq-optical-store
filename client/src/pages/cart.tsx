import { Link } from "wouter";
import { Trash2, Minus, Plus, ShoppingBag, ArrowRight, Home, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useCart } from "@/lib/cart";

export default function CartPage() {
  const { items, updateQuantity, removeItem, totalPrice, totalItems, clearCart } = useCart();

  if (items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <div className="max-w-md mx-auto">
          <ShoppingBag className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
          <h1 className="font-heading text-2xl font-bold mb-2">Your Cart is Empty</h1>
          <p className="text-muted-foreground mb-6">
            Looks like you haven't added any products yet. Browse our collection and find something you love.
          </p>
          <Link href="/shop">
            <Button size="lg" data-testid="button-continue-shopping">
              Continue Shopping <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-6">
      <nav className="flex items-center gap-1 text-xs text-muted-foreground mb-4 flex-wrap">
        <Link href="/"><span className="cursor-pointer hover:text-primary flex items-center gap-1"><Home className="h-3 w-3" /> Home</span></Link>
        <ChevronRight className="h-3 w-3" />
        <span className="font-medium text-foreground">Shopping Cart</span>
      </nav>

      <h1 className="font-heading text-2xl md:text-3xl font-bold mb-6" data-testid="text-cart-title">
        Shopping Cart ({totalItems} items)
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-3">
          {items.map((item) => (
            <Card key={item.product.id} className="p-3 sm:p-4" data-testid={`card-cart-item-${item.product.id}`}>
              <div className="flex gap-3 sm:gap-4">
                <Link href={`/product/${item.product.slug}`}>
                  <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-md overflow-hidden bg-card border shrink-0">
                    <img
                      src={item.product.images?.[0]?.src || "/placeholder.png"}
                      alt={item.product.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </Link>
                <div className="flex-1 min-w-0">
                  <Link href={`/product/${item.product.slug}`}>
                    <h3 className="text-sm font-medium line-clamp-2 hover:text-primary transition-colors cursor-pointer">
                      {item.product.name}
                    </h3>
                  </Link>
                  <div className="mt-1 flex items-center gap-2 flex-wrap">
                    {item.product.on_sale ? (
                      <>
                        <span className="text-xs line-through text-muted-foreground">
                          Rs {parseInt(item.product.regular_price).toLocaleString()}
                        </span>
                        <span className="text-sm font-bold text-primary">
                          Rs {parseInt(item.product.sale_price).toLocaleString()}
                        </span>
                      </>
                    ) : (
                      <span className="text-sm font-bold">
                        Rs {parseInt(item.product.price || "0").toLocaleString()}
                      </span>
                    )}
                  </div>
                  <div className="flex items-center justify-between mt-3 gap-2">
                    <div className="flex items-center border rounded-md">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8"
                        onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                        data-testid={`button-cart-minus-${item.product.id}`}
                      >
                        <Minus className="h-3 w-3" />
                      </Button>
                      <span className="w-8 text-center text-sm">{item.quantity}</span>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8"
                        onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                        data-testid={`button-cart-plus-${item.product.id}`}
                      >
                        <Plus className="h-3 w-3" />
                      </Button>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-semibold">
                        Rs {(parseFloat(item.product.price || "0") * item.quantity).toLocaleString()}
                      </span>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => removeItem(item.product.id)}
                        className="text-destructive"
                        data-testid={`button-cart-remove-${item.product.id}`}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          ))}
          <div className="flex justify-end">
            <Button variant="outline" size="sm" onClick={clearCart} data-testid="button-clear-cart">
              Clear Cart
            </Button>
          </div>
        </div>

        <div>
          <Card className="p-4 sm:p-6 sticky top-24">
            <h2 className="font-heading font-bold text-lg mb-4">Order Summary</h2>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Subtotal ({totalItems} items)</span>
                <span className="font-medium">Rs {totalPrice.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Shipping</span>
                <span className="font-medium text-primary">{totalPrice >= 3000 ? "Free" : "Rs 200"}</span>
              </div>
              <div className="border-t pt-3 flex justify-between">
                <span className="font-semibold">Total</span>
                <span className="font-bold text-lg" data-testid="text-cart-total">
                  Rs {(totalPrice + (totalPrice >= 3000 ? 0 : 200)).toLocaleString()}
                </span>
              </div>
            </div>
            {totalPrice < 3000 && (
              <p className="text-xs text-muted-foreground mt-3">
                Add Rs {(3000 - totalPrice).toLocaleString()} more for free shipping
              </p>
            )}
            <Link href="/checkout">
              <Button className="w-full mt-4" size="lg" data-testid="button-proceed-checkout">
                Proceed to Checkout <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
            <Link href="/shop">
              <Button variant="outline" className="w-full mt-2" data-testid="button-continue-shopping-2">
                Continue Shopping
              </Button>
            </Link>
          </Card>
        </div>
      </div>
    </div>
  );
}
