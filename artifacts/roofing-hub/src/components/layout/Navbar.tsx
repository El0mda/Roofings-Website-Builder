import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Phone, Menu, X, Hammer } from "lucide-react";
import { Button } from "@/components/ui/button";
import QuoteDialog from "@/components/QuoteDialog";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Products", href: "/products" },
    { name: "Pricing", href: "/pricing" },
    { name: "Gallery", href: "/gallery" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-background/95 backdrop-blur-md shadow-md py-3" : "bg-primary text-primary-foreground py-5"
      }`}
    >
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 z-50" data-testid="link-logo">
            <div className={`p-2 rounded-md ${isScrolled ? "bg-primary text-primary-foreground" : "bg-white text-primary"}`}>
              <Hammer className="h-6 w-6" />
            </div>
            <div>
              <h1 className="font-heading font-bold text-xl md:text-2xl leading-none tracking-tight">
                ROOFING HUB
              </h1>
              <p className={`text-[0.65rem] font-bold tracking-widest uppercase ${isScrolled ? "text-muted-foreground" : "text-primary-foreground/80"}`}>
                Zimbabwe
              </p>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            <ul className="flex items-center gap-6">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className={`text-sm font-semibold transition-colors hover:text-orange-500 ${
                      location === link.href
                        ? isScrolled ? "text-primary" : "text-white"
                        : isScrolled ? "text-foreground/80" : "text-primary-foreground/80"
                    }`}
                    data-testid={`link-nav-${link.name.toLowerCase()}`}
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
            
            <div className="flex items-center gap-4 border-l border-border/30 pl-4">
              <a 
                href="tel:+263717171044" 
                className={`flex items-center gap-2 text-sm font-bold ${isScrolled ? "text-primary" : "text-white"}`}
                data-testid="link-nav-call"
              >
                <Phone className="h-4 w-4" />
                <span className="hidden lg:inline">+263 717 171 044</span>
              </a>
              <QuoteDialog buttonText="Get Quote" buttonVariant={isScrolled ? "default" : "secondary"} />
            </div>
          </nav>

          {/* Mobile Menu Toggle */}
          <button
            className={`md:hidden p-2 z-50 rounded-md ${isScrolled ? "text-foreground" : "text-white"}`}
            onClick={() => setIsOpen(!isOpen)}
            data-testid="button-mobile-menu"
            aria-label="Toggle Menu"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav Overlay */}
      {isOpen && (
        <div className="fixed inset-0 top-0 left-0 right-0 bottom-0 bg-background z-40 flex flex-col pt-24 px-6 md:hidden overflow-y-auto">
          <ul className="flex flex-col gap-6 mb-8">
            {navLinks.map((link) => (
              <li key={link.name}>
                <Link
                  href={link.href}
                  className={`text-2xl font-heading font-bold ${
                    location === link.href ? "text-primary" : "text-foreground"
                  }`}
                  data-testid={`link-mobile-nav-${link.name.toLowerCase()}`}
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
          
          <div className="mt-auto pb-8 flex flex-col gap-4">
            <a 
              href="tel:+263717171044" 
              className="flex items-center justify-center gap-2 text-lg font-bold bg-muted py-4 rounded-md"
              data-testid="link-mobile-call"
            >
              <Phone className="h-5 w-5 text-primary" />
              +263 717 171 044
            </a>
            <QuoteDialog buttonText="Get a Free Quote" className="w-full py-6 text-lg" />
          </div>
        </div>
      )}
    </header>
  );
}