import { Link } from "wouter";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-foreground text-background">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <h3 className="font-heading font-bold text-lg mb-4">
              <span className="text-primary">Farooq</span> Optical Service
            </h3>
            <p className="text-sm opacity-80 leading-relaxed mb-4">
              Pakistan's trusted destination for premium-quality eyeglasses and sunglasses. 
              Affordable prices with free delivery across Pakistan.
            </p>
          </div>

          <div>
            <h4 className="font-heading font-semibold text-sm uppercase tracking-wider mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm opacity-80">
              <li><Link href="/shop"><span className="cursor-pointer hover:text-primary transition-colors">Shop All</span></Link></li>
              <li><Link href="/category/sunglasses"><span className="cursor-pointer hover:text-primary transition-colors">Sunglasses</span></Link></li>
              <li><Link href="/category/screen-glasses"><span className="cursor-pointer hover:text-primary transition-colors">Screen Glasses</span></Link></li>
              <li><Link href="/category/eyeglasses"><span className="cursor-pointer hover:text-primary transition-colors">Eyeglasses</span></Link></li>
              <li><Link href="/about"><span className="cursor-pointer hover:text-primary transition-colors">About Us</span></Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-semibold text-sm uppercase tracking-wider mb-4">Customer Service</h4>
            <ul className="space-y-2 text-sm opacity-80">
              <li>Cash on Delivery</li>
              <li>Free Shipping Above Rs 3000</li>
              <li>100% Money Back Guarantee</li>
              <li>3-5 Days Delivery</li>
              <li>Easy Returns</li>
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-semibold text-sm uppercase tracking-wider mb-4">Contact Us</h4>
            <ul className="space-y-3 text-sm opacity-80">
              <li className="flex items-start gap-2">
                <MapPin className="h-4 w-4 mt-0.5 shrink-0 text-primary" />
                <span>10 Allama Iqbal Road, Bohar Wala Chowk, Near Railway Station, Lahore 54000</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 shrink-0 text-primary" />
                <span>0300-1234567</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 shrink-0 text-primary" />
                <span>info@farooqopticalservice.com</span>
              </li>
              <li className="flex items-center gap-2">
                <Clock className="h-4 w-4 shrink-0 text-primary" />
                <span>Mon - Sat: 10AM - 9PM</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-background/20 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs opacity-60">
          <p>&copy; {new Date().getFullYear()} Farooq Optical Service. All rights reserved.</p>
          <p>Premium Eyewear in Pakistan</p>
        </div>
      </div>
    </footer>
  );
}
