import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { ArrowRight, Shield, Truck, CreditCard, RotateCcw, Eye, Glasses, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import ProductGrid from "@/components/product-grid";
import { getProducts, getCategories } from "@/lib/api";
import type { WooProduct, WooCategory } from "@/lib/types";

function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary/10 via-background to-primary/5">
      <div className="container mx-auto px-4 py-12 md:py-20">
        <div className="flex flex-col md:flex-row items-center gap-8">
          <div className="flex-1 text-center md:text-left">
            <span className="inline-block bg-primary/10 text-primary text-sm font-medium px-3 py-1 rounded-full mb-4">
              Premium Eyewear Collection
            </span>
            <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-4">
              See the World in
              <span className="text-primary block">Perfect Style</span>
            </h1>
            <p className="text-muted-foreground text-base md:text-lg max-w-lg mb-6 mx-auto md:mx-0">
              Discover our premium collection of eyeglasses, sunglasses, and screen protection glasses. 
              Free delivery across Pakistan with Cash on Delivery.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center md:justify-start">
              <Link href="/shop">
                <Button size="lg" className="font-semibold px-8" data-testid="button-shop-now">
                  Shop Now <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Link href="/category/sunglasses">
                <Button variant="outline" size="lg" className="font-semibold px-8" data-testid="button-view-sunglasses">
                  View Sunglasses
                </Button>
              </Link>
            </div>
          </div>
          <div className="flex-1 flex justify-center">
            <div className="relative w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96">
              <div className="absolute inset-0 bg-primary/20 rounded-full blur-3xl"></div>
              <div className="relative flex items-center justify-center h-full">
                <Glasses className="w-32 h-32 md:w-48 md:h-48 text-primary opacity-90" strokeWidth={1} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function USPBanner() {
  const usps = [
    { icon: Truck, label: "Free Delivery", sub: "Above Rs 3000" },
    { icon: CreditCard, label: "Cash on Delivery", sub: "All Over Pakistan" },
    { icon: RotateCcw, label: "Easy Returns", sub: "Money Back Guarantee" },
    { icon: Shield, label: "Premium Quality", sub: "Authentic Products" },
  ];
  return (
    <section className="border-y bg-card">
      <div className="container mx-auto px-4 py-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {usps.map((usp) => (
            <div key={usp.label} className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                <usp.icon className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-sm font-semibold">{usp.label}</p>
                <p className="text-xs text-muted-foreground">{usp.sub}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CategoryGrid() {
  const { data: categories, isLoading } = useQuery<WooCategory[]>({
    queryKey: ["/api/wc/categories"],
    queryFn: () => getCategories(),
    staleTime: 1000 * 60 * 5,
  });

  const mainCats = categories?.filter((c) => c.parent === 0 && c.slug !== "uncategorized") || [];

  const defaultCategories = [
    { name: "Screen Glasses", slug: "screen-glasses", icon: Eye, color: "from-blue-500/20 to-blue-600/10" },
    { name: "Transition Glasses", slug: "transition-glasses", icon: Sun, color: "from-purple-500/20 to-purple-600/10" },
    { name: "Intelligent Glasses", slug: "intelligent-glasses", icon: Glasses, color: "from-green-500/20 to-green-600/10" },
    { name: "Female Eyewear", slug: "female-glasses", icon: Eye, color: "from-pink-500/20 to-pink-600/10" },
    { name: "Luxury Eyewear", slug: "luxury-glasses", icon: Shield, color: "from-amber-500/20 to-amber-600/10" },
    { name: "Sunglasses", slug: "sunglasses", icon: Sun, color: "from-orange-500/20 to-orange-600/10" },
  ];

  const displayCats = mainCats.length > 0
    ? mainCats.map((c, i) => ({
        name: c.name,
        slug: c.slug,
        icon: defaultCategories[i % defaultCategories.length].icon,
        color: defaultCategories[i % defaultCategories.length].color,
        image: c.image?.src,
      }))
    : defaultCategories;

  if (isLoading) {
    return (
      <section className="container mx-auto px-4 py-10">
        <Skeleton className="h-8 w-48 mb-6" />
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {Array.from({ length: 6 }).map((_, i) => (
            <Skeleton key={i} className="aspect-square rounded-md" />
          ))}
        </div>
      </section>
    );
  }

  return (
    <section className="container mx-auto px-4 py-10">
      <div className="flex items-center justify-between mb-6">
        <h2 className="font-heading text-xl md:text-2xl font-bold">Shop by Category</h2>
        <Link href="/shop">
          <span className="text-sm text-primary font-medium flex items-center gap-1 cursor-pointer">
            View All <ArrowRight className="h-3 w-3" />
          </span>
        </Link>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
        {displayCats.map((cat) => (
          <Link key={cat.slug} href={`/category/${cat.slug}`}>
            <Card className="hover-elevate cursor-pointer overflow-visible group" data-testid={`card-category-${cat.slug}`}>
              <div className={`aspect-square rounded-t-md bg-gradient-to-br ${cat.color} flex items-center justify-center overflow-hidden`}>
                {"image" in cat && cat.image ? (
                  <img src={cat.image} alt={cat.name} className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105" />
                ) : (
                  <cat.icon className="h-12 w-12 text-foreground/50" />
                )}
              </div>
              <div className="p-2 text-center">
                <p className="text-xs sm:text-sm font-semibold line-clamp-1">{cat.name}</p>
              </div>
            </Card>
          </Link>
        ))}
      </div>
    </section>
  );
}

function ProductSection({ title, queryKey, params }: { title: string; queryKey: string; params: Record<string, string> }) {
  const { data: products, isLoading, isError } = useQuery<WooProduct[]>({
    queryKey: ["/api/wc/products", queryKey],
    queryFn: () => getProducts({ per_page: "8", ...params }),
    staleTime: 1000 * 60 * 5,
  });

  return (
    <section className="container mx-auto px-4 py-10">
      <div className="flex items-center justify-between mb-6">
        <h2 className="font-heading text-xl md:text-2xl font-bold">{title}</h2>
        <Link href="/shop">
          <span className="text-sm text-primary font-medium flex items-center gap-1 cursor-pointer">
            View All <ArrowRight className="h-3 w-3" />
          </span>
        </Link>
      </div>
      <ProductGrid products={products || []} isLoading={isLoading} isError={isError} />
    </section>
  );
}

function PromoBanner() {
  return (
    <section className="container mx-auto px-4 py-6">
      <Card className="overflow-visible relative bg-gradient-to-r from-primary to-primary/80 text-primary-foreground">
        <div className="p-6 md:p-10 flex flex-col md:flex-row items-center gap-6">
          <div className="flex-1 text-center md:text-left">
            <h3 className="font-heading text-2xl md:text-3xl font-bold mb-2">Premium Eyewear Collection</h3>
            <p className="opacity-90 text-sm md:text-base mb-4">
              Stylish, high-quality & budget-friendly eyeglasses and sunglasses. 
              Free shipping and Cash on Delivery across all Pakistan.
            </p>
            <Link href="/shop">
              <Button variant="secondary" size="lg" data-testid="button-promo-shop">
                Explore Collection <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
          <div className="hidden md:flex items-center justify-center">
            <Glasses className="w-32 h-32 opacity-30" strokeWidth={1} />
          </div>
        </div>
      </Card>
    </section>
  );
}

function AboutSection() {
  return (
    <section className="bg-card border-y">
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-heading text-2xl md:text-3xl font-bold mb-4">About Farooq Optical Service</h2>
          <p className="text-muted-foreground leading-relaxed mb-6">
            Farooq Optical Service is Lahore's trusted destination for premium-quality glasses. Whether you're 
            spending long hours on a screen or simply want a stylish frame for everyday wear, we've got you covered.
            We specialize in blue-cut, transition, and intelligent glasses, available in both prescription and 
            non-powered formats.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
            {[
              { label: "Expert in Blue Cut & Transition", value: "Specialist" },
              { label: "Affordable Prices", value: "Best Value" },
              { label: "Prescription Options", value: "Custom Made" },
              { label: "Money Back", value: "100% Guarantee" },
            ].map((item) => (
              <div key={item.label} className="text-center">
                <p className="font-heading font-bold text-lg text-primary">{item.value}</p>
                <p className="text-xs text-muted-foreground mt-1">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function FAQSection() {
  const faqs = [
    {
      q: "What are blue cut glasses?",
      a: "Blue cut glasses block harmful blue light from digital screens. They reduce eye strain, dryness, and headaches caused by prolonged screen use.",
    },
    {
      q: "Can I get prescription lenses with these glasses?",
      a: "Absolutely! During checkout, you can mention your prescription in the order notes or message us. We'll custom-make your glasses with your prescription.",
    },
    {
      q: "How long does delivery take?",
      a: "We deliver across Pakistan within 3-5 working days. For prescription glasses, delivery takes 5-7 working days.",
    },
    {
      q: "Are the frames unisex?",
      a: "Yes, we offer a wide range of unisex styles as well as specific collections for men and women.",
    },
    {
      q: "What payment methods do you accept?",
      a: "We accept Cash on Delivery (COD) across all of Pakistan. Pay when you receive your order at your doorstep.",
    },
  ];

  return (
    <section className="container mx-auto px-4 py-12">
      <h2 className="font-heading text-2xl md:text-3xl font-bold text-center mb-8">
        Frequently Asked Questions
      </h2>
      <div className="max-w-2xl mx-auto">
        <Accordion type="single" collapsible>
          {faqs.map((faq, i) => (
            <AccordionItem key={i} value={`faq-${i}`}>
              <AccordionTrigger className="text-left text-sm font-medium" data-testid={`button-faq-${i}`}>
                {faq.q}
              </AccordionTrigger>
              <AccordionContent className="text-sm text-muted-foreground">
                {faq.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <div>
      <HeroSection />
      <USPBanner />
      <CategoryGrid />
      <ProductSection title="Latest Products" queryKey="latest" params={{ orderby: "date", order: "desc" }} />
      <PromoBanner />
      <ProductSection title="Best Sellers" queryKey="popular" params={{ orderby: "popularity" }} />
      <AboutSection />
      <ProductSection title="On Sale" queryKey="sale" params={{ on_sale: "true" }} />
      <FAQSection />
    </div>
  );
}
