import { Link } from "wouter";
import { Home, ChevronRight, MapPin, Phone, Mail, Clock, Shield, Truck, RotateCcw, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export default function AboutPage() {
  return (
    <div className="container mx-auto px-4 py-6">
      <nav className="flex items-center gap-1 text-xs text-muted-foreground mb-4 flex-wrap">
        <Link href="/"><span className="cursor-pointer hover:text-primary flex items-center gap-1"><Home className="h-3 w-3" /> Home</span></Link>
        <ChevronRight className="h-3 w-3" />
        <span className="font-medium text-foreground">About Us</span>
      </nav>

      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-10">
          <h1 className="font-heading text-3xl md:text-4xl font-bold mb-4" data-testid="text-about-title">
            About <span className="text-primary">Farooq</span> Optical Service
          </h1>
          <p className="text-muted-foreground text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
            Your trusted destination for premium-quality eyeglasses and sunglasses in Pakistan. 
            We bring you stylish, high-quality & budget-friendly eyewear delivered right to your doorstep.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          <Card className="p-6">
            <h2 className="font-heading font-bold text-lg mb-3">Our Mission</h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              At Farooq Optical Service, we believe everyone deserves clear vision and stylish eyewear 
              without breaking the bank. We specialize in blue-cut, transition, and intelligent glasses, 
              available in both prescription and non-powered formats. Our goal is to make high-end 
              eyewear affordable for everyone across Pakistan.
            </p>
          </Card>
          <Card className="p-6">
            <h2 className="font-heading font-bold text-lg mb-3">Our Story</h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Located at the heart of Lahore near Railway Station Bohar Wala Chowk, Farooq Optical 
              Service has been serving customers with quality eyewear solutions. Now expanding our 
              reach online, we deliver premium glasses to every corner of Pakistan with the same 
              dedication to quality and customer satisfaction.
            </p>
          </Card>
        </div>

        <h2 className="font-heading text-2xl font-bold text-center mb-6">Why Choose Us</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
          {[
            { icon: Eye, label: "Expert in Blue Cut & Transition", desc: "Specialized lens technology" },
            { icon: Shield, label: "Premium Quality", desc: "100% authentic products" },
            { icon: Truck, label: "Free Delivery", desc: "On orders above Rs 3000" },
            { icon: RotateCcw, label: "Easy Returns", desc: "Money back guarantee" },
          ].map((item) => (
            <Card key={item.label} className="p-4 text-center">
              <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-3">
                <item.icon className="h-5 w-5 text-primary" />
              </div>
              <h3 className="text-sm font-semibold mb-1">{item.label}</h3>
              <p className="text-xs text-muted-foreground">{item.desc}</p>
            </Card>
          ))}
        </div>

        <Card className="p-6 mb-10">
          <h2 className="font-heading font-bold text-xl mb-4 text-center">Visit Our Store</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-medium">Address</p>
                  <p className="text-sm text-muted-foreground">10 Allama Iqbal Road, Bohar Wala Chowk, Near Railway Station, Lahore 54000</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-primary shrink-0" />
                <div>
                  <p className="text-sm font-medium">Phone</p>
                  <p className="text-sm text-muted-foreground">0300-1234567</p>
                </div>
              </div>
            </div>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-primary shrink-0" />
                <div>
                  <p className="text-sm font-medium">Email</p>
                  <p className="text-sm text-muted-foreground">info@farooqopticalservice.com</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="h-5 w-5 text-primary shrink-0" />
                <div>
                  <p className="text-sm font-medium">Business Hours</p>
                  <p className="text-sm text-muted-foreground">Mon - Sat: 10:00 AM - 9:00 PM</p>
                </div>
              </div>
            </div>
          </div>
        </Card>

        <div className="text-center">
          <h2 className="font-heading text-xl font-bold mb-3">Ready to find your perfect eyewear?</h2>
          <Link href="/shop">
            <Button size="lg" data-testid="button-shop-now-about">Browse Our Collection</Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
