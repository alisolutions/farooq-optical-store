import { useState } from "react";
import { useLocation, Link } from "wouter";
import { Home, ChevronRight, CheckCircle, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useCart } from "@/lib/cart";
import { useToast } from "@/hooks/use-toast";
import { createOrder } from "@/lib/api";

export default function CheckoutPage() {
  const [, navigate] = useLocation();
  const { items, totalPrice, clearCart } = useCart();
  const { toast } = useToast();
  const [submitting, setSubmitting] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderId, setOrderId] = useState<number | null>(null);
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "Punjab",
    postcode: "",
    notes: "",
  });

  const shipping = totalPrice >= 3000 ? 0 : 200;
  const grandTotal = totalPrice + shipping;

  const updateField = (field: string, value: string) => {
    setForm((f) => ({ ...f, [field]: value }));
  };

  if (items.length === 0 && !orderPlaced) {
    navigate("/cart");
    return null;
  }

  if (orderPlaced) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <div className="max-w-md mx-auto">
          <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
          <h1 className="font-heading text-2xl font-bold mb-2">Order Placed Successfully!</h1>
          <p className="text-muted-foreground mb-2">
            Thank you for your order. Your order number is <strong>#{orderId}</strong>.
          </p>
          <p className="text-sm text-muted-foreground mb-6">
            We will deliver your order within 3-5 working days. 
            Payment will be collected at the time of delivery (Cash on Delivery).
          </p>
          <Link href="/shop">
            <Button size="lg" data-testid="button-continue-after-order">Continue Shopping</Button>
          </Link>
        </div>
      </div>
    );
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.firstName || !form.phone || !form.address || !form.city) {
      toast({ title: "Missing information", description: "Please fill in all required fields.", variant: "destructive" });
      return;
    }

    setSubmitting(true);
    try {
      const orderData = {
        payment_method: "cod",
        payment_method_title: "Cash on Delivery",
        set_paid: false,
        billing: {
          first_name: form.firstName,
          last_name: form.lastName,
          address_1: form.address,
          city: form.city,
          state: form.state,
          postcode: form.postcode,
          country: "PK",
          email: form.email,
          phone: form.phone,
        },
        shipping: {
          first_name: form.firstName,
          last_name: form.lastName,
          address_1: form.address,
          city: form.city,
          state: form.state,
          postcode: form.postcode,
          country: "PK",
        },
        line_items: items.map((item) => ({
          product_id: item.product.id,
          quantity: item.quantity,
        })),
        customer_note: form.notes,
        shipping_lines: shipping > 0 ? [{ method_id: "flat_rate", method_title: "Flat Rate", total: String(shipping) }] : [],
      };

      const order = await createOrder(orderData);
      setOrderId(order.id);
      setOrderPlaced(true);
      clearCart();
    } catch (err) {
      toast({ title: "Order Failed", description: "Something went wrong. Please try again or contact us.", variant: "destructive" });
    } finally {
      setSubmitting(false);
    }
  };

  const pkCities = [
    "Lahore", "Karachi", "Islamabad", "Rawalpindi", "Faisalabad", "Multan",
    "Peshawar", "Quetta", "Sialkot", "Gujranwala", "Hyderabad", "Bahawalpur",
    "Sargodha", "Sahiwal", "Abbottabad", "Mardan", "Sukkur", "Larkana", "Other",
  ];

  return (
    <div className="container mx-auto px-4 py-6">
      <nav className="flex items-center gap-1 text-xs text-muted-foreground mb-4 flex-wrap">
        <Link href="/"><span className="cursor-pointer hover:text-primary flex items-center gap-1"><Home className="h-3 w-3" /> Home</span></Link>
        <ChevronRight className="h-3 w-3" />
        <Link href="/cart"><span className="cursor-pointer hover:text-primary">Cart</span></Link>
        <ChevronRight className="h-3 w-3" />
        <span className="font-medium text-foreground">Checkout</span>
      </nav>

      <h1 className="font-heading text-2xl md:text-3xl font-bold mb-6" data-testid="text-checkout-title">Checkout</h1>

      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <Card className="p-4 sm:p-6">
              <h2 className="font-heading font-bold text-lg mb-4">Delivery Information</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="firstName">First Name *</Label>
                  <Input id="firstName" value={form.firstName} onChange={(e) => updateField("firstName", e.target.value)} required data-testid="input-first-name" />
                </div>
                <div>
                  <Label htmlFor="lastName">Last Name</Label>
                  <Input id="lastName" value={form.lastName} onChange={(e) => updateField("lastName", e.target.value)} data-testid="input-last-name" />
                </div>
                <div>
                  <Label htmlFor="phone">Phone Number *</Label>
                  <Input id="phone" type="tel" value={form.phone} onChange={(e) => updateField("phone", e.target.value)} placeholder="03XX-XXXXXXX" required data-testid="input-phone" />
                </div>
                <div>
                  <Label htmlFor="email">Email (Optional)</Label>
                  <Input id="email" type="email" value={form.email} onChange={(e) => updateField("email", e.target.value)} data-testid="input-email" />
                </div>
                <div className="sm:col-span-2">
                  <Label htmlFor="address">Full Address *</Label>
                  <Input id="address" value={form.address} onChange={(e) => updateField("address", e.target.value)} placeholder="House #, Street, Area" required data-testid="input-address" />
                </div>
                <div>
                  <Label htmlFor="city">City *</Label>
                  <select
                    id="city"
                    value={form.city}
                    onChange={(e) => updateField("city", e.target.value)}
                    className="w-full h-9 px-3 rounded-md border border-input bg-background text-sm"
                    required
                    data-testid="select-city"
                  >
                    <option value="">Select City</option>
                    {pkCities.map((c) => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
                <div>
                  <Label htmlFor="postcode">Postal Code</Label>
                  <Input id="postcode" value={form.postcode} onChange={(e) => updateField("postcode", e.target.value)} data-testid="input-postcode" />
                </div>
              </div>
            </Card>

            <Card className="p-4 sm:p-6">
              <h2 className="font-heading font-bold text-lg mb-4">Order Notes (Optional)</h2>
              <Textarea
                value={form.notes}
                onChange={(e) => updateField("notes", e.target.value)}
                placeholder="Prescription details, special instructions, etc."
                className="resize-none"
                rows={3}
                data-testid="textarea-notes"
              />
            </Card>

            <Card className="p-4 sm:p-6">
              <h2 className="font-heading font-bold text-lg mb-2">Payment Method</h2>
              <div className="flex items-center gap-3 p-3 border rounded-md bg-primary/5 border-primary/20">
                <div className="h-8 w-8 rounded-full bg-primary/20 flex items-center justify-center">
                  <CheckCircle className="h-4 w-4 text-primary" />
                </div>
                <div>
                  <p className="text-sm font-semibold">Cash on Delivery (COD)</p>
                  <p className="text-xs text-muted-foreground">Pay when you receive your order</p>
                </div>
              </div>
            </Card>
          </div>

          <div>
            <Card className="p-4 sm:p-6 sticky top-24">
              <h2 className="font-heading font-bold text-lg mb-4">Order Summary</h2>
              <div className="space-y-3 mb-4">
                {items.map((item) => (
                  <div key={item.product.id} className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-md overflow-hidden bg-card border shrink-0">
                      <img src={item.product.images?.[0]?.src || "/placeholder.png"} alt={item.product.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-medium line-clamp-1">{item.product.name}</p>
                      <p className="text-xs text-muted-foreground">Qty: {item.quantity}</p>
                    </div>
                    <span className="text-xs font-medium shrink-0">
                      Rs {(parseFloat(item.product.price || "0") * item.quantity).toLocaleString()}
                    </span>
                  </div>
                ))}
              </div>
              <div className="border-t pt-3 space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span>Rs {totalPrice.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Shipping</span>
                  <span className={shipping === 0 ? "text-primary font-medium" : ""}>{shipping === 0 ? "Free" : `Rs ${shipping}`}</span>
                </div>
                <div className="border-t pt-2 flex justify-between font-bold">
                  <span>Total</span>
                  <span className="text-lg" data-testid="text-checkout-total">Rs {grandTotal.toLocaleString()}</span>
                </div>
              </div>
              <Button type="submit" className="w-full mt-4" size="lg" disabled={submitting} data-testid="button-place-order">
                {submitting ? (
                  <><Loader2 className="h-4 w-4 mr-2 animate-spin" /> Processing...</>
                ) : (
                  "Place Order"
                )}
              </Button>
            </Card>
          </div>
        </div>
      </form>
    </div>
  );
}
