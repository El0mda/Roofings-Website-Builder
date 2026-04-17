import { Link } from "wouter";
import { Phone, Mail, MapPin, Hammer, Facebook, Instagram, Twitter } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Footer() {
  return (
    <footer className="bg-secondary text-secondary-foreground">
      <div className="container mx-auto px-4 md:px-6 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          
          {/* Brand */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2 inline-flex" data-testid="link-footer-logo">
              <div className="bg-primary text-primary-foreground p-1.5 rounded-md">
                <Hammer className="h-5 w-5" />
              </div>
              <div>
                <h2 className="font-heading font-bold text-xl leading-none tracking-tight">
                  ROOFING HUB
                </h2>
              </div>
            </Link>
            <p className="text-secondary-foreground/70 text-sm leading-relaxed max-w-xs">
              Zimbabwe's trusted supplier of high-quality, affordable roofing materials. Built tough for the local climate.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a href="#" className="bg-background/10 p-2 rounded-full hover:bg-primary hover:text-primary-foreground transition-colors" aria-label="Facebook">
                <Facebook className="h-4 w-4" />
              </a>
              <a href="#" className="bg-background/10 p-2 rounded-full hover:bg-primary hover:text-primary-foreground transition-colors" aria-label="Instagram">
                <Instagram className="h-4 w-4" />
              </a>
              <a href="#" className="bg-background/10 p-2 rounded-full hover:bg-primary hover:text-primary-foreground transition-colors" aria-label="Twitter">
                <Twitter className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-heading font-bold text-lg mb-4 text-white">Quick Links</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/" className="text-secondary-foreground/70 hover:text-primary transition-colors text-sm" data-testid="link-footer-home">Home</Link>
              </li>
              <li>
                <Link href="/about" className="text-secondary-foreground/70 hover:text-primary transition-colors text-sm" data-testid="link-footer-about">About Us</Link>
              </li>
              <li>
                <Link href="/products" className="text-secondary-foreground/70 hover:text-primary transition-colors text-sm" data-testid="link-footer-products">Our Products</Link>
              </li>
              <li>
                <Link href="/pricing" className="text-secondary-foreground/70 hover:text-primary transition-colors text-sm" data-testid="link-footer-pricing">Pricing</Link>
              </li>
              <li>
                <Link href="/gallery" className="text-secondary-foreground/70 hover:text-primary transition-colors text-sm" data-testid="link-footer-gallery">Project Gallery</Link>
              </li>
            </ul>
          </div>

          {/* Products */}
          <div>
            <h3 className="font-heading font-bold text-lg mb-4 text-white">Our Products</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/products#ibr" className="text-secondary-foreground/70 hover:text-primary transition-colors text-sm">IBR Roofing Sheets</Link>
              </li>
              <li>
                <Link href="/products#corrugated" className="text-secondary-foreground/70 hover:text-primary transition-colors text-sm">Corrugated Sheets</Link>
              </li>
              <li>
                <Link href="/products#qtiles" className="text-secondary-foreground/70 hover:text-primary transition-colors text-sm">Q-Tiles Roofing</Link>
              </li>
              <li>
                <Link href="/products#chromadeck" className="text-secondary-foreground/70 hover:text-primary transition-colors text-sm">Chromadeck Roofing</Link>
              </li>
              <li>
                <Link href="/products#accessories" className="text-secondary-foreground/70 hover:text-primary transition-colors text-sm">Roofing Accessories</Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-heading font-bold text-lg mb-4 text-white">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                <span className="text-secondary-foreground/70 text-sm">
                  Graniteside,<br />
                  Harare, Zimbabwe
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-primary shrink-0" />
                <div className="flex flex-col">
                  <a href="tel:+263717171044" className="text-secondary-foreground/70 hover:text-primary transition-colors text-sm">+263 717 171 044</a>
                  <a href="tel:+263788905660" className="text-secondary-foreground/70 hover:text-primary transition-colors text-sm">+263 788 905 660</a>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-primary shrink-0" />
                <a href="mailto:sales@roofinghub.co.zw" className="text-secondary-foreground/70 hover:text-primary transition-colors text-sm">sales@roofinghub.co.zw</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-secondary-foreground/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-secondary-foreground/50 text-sm">
            &copy; {new Date().getFullYear()} Roofing Hub Zimbabwe Pvt Ltd. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link href="/privacy" className="text-secondary-foreground/50 hover:text-white text-sm transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="text-secondary-foreground/50 hover:text-white text-sm transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}