import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import { Menu, X, Phone, Mail, MapPin, Instagram, Facebook, Linkedin, ChevronUp } from "lucide-react";
import { useState, useEffect } from "react";
import { realtorInfo } from "@/data/realtor-data";

export function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
      setShowBackToTop(window.scrollY > 600);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
    window.scrollTo(0, 0);
  }, [location]);

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/properties", label: "Properties" },
    { href: "/neighborhoods", label: "Neighborhoods" },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background font-sans selection:bg-accent/20 selection:text-primary">
      {/* Top Bar */}
      <div className="hidden lg:block bg-primary text-primary-foreground text-xs py-2">
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <a href={`tel:${realtorInfo.phone}`} className="flex items-center gap-1.5 hover:text-accent transition-colors">
              <Phone className="w-3 h-3" />
              {realtorInfo.phone}
            </a>
            <a href={`mailto:${realtorInfo.email}`} className="flex items-center gap-1.5 hover:text-accent transition-colors">
              <Mail className="w-3 h-3" />
              {realtorInfo.email}
            </a>
          </div>
          <div className="flex items-center gap-1.5 text-primary-foreground/70">
            <MapPin className="w-3 h-3" />
            {realtorInfo.address}, {realtorInfo.city}
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <header
        className={cn(
          "sticky top-0 w-full z-50 transition-all duration-500 ease-in-out",
          scrolled
            ? "bg-white/95 backdrop-blur-md shadow-sm border-b border-border/30 py-3"
            : "bg-white/80 backdrop-blur-sm py-4 lg:py-5"
        )}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <Link href="/" className="group flex items-center gap-3 z-50">
            <div className="flex flex-col">
              <span className="font-display text-xl lg:text-2xl font-bold tracking-tight text-primary leading-none">
                Mitchell
              </span>
              <span className="text-[10px] lg:text-xs tracking-[0.25em] uppercase text-accent font-medium">
                Coastal Realty
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "text-sm font-medium transition-colors hover:text-primary relative group py-1 tracking-wide uppercase",
                  location === link.href
                    ? "text-primary"
                    : "text-muted-foreground"
                )}
              >
                {link.label}
                <span
                  className={cn(
                    "absolute bottom-0 left-0 w-full h-[2px] bg-accent scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300",
                    location === link.href && "scale-x-100"
                  )}
                />
              </Link>
            ))}
            <Link
              href="/contact"
              className="ml-4 px-6 py-2.5 bg-primary text-primary-foreground text-sm font-medium tracking-wide uppercase hover:bg-primary/90 transition-all duration-300 rounded-sm"
            >
              Schedule Consultation
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden z-50 text-foreground p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>

        {/* Mobile Nav Overlay */}
        <div
          className={cn(
            "fixed inset-0 bg-white z-40 lg:hidden flex flex-col justify-center items-center transition-all duration-500 ease-in-out",
            isMobileMenuOpen
              ? "opacity-100 pointer-events-auto translate-y-0"
              : "opacity-0 pointer-events-none -translate-y-4"
          )}
        >
          <nav className="flex flex-col gap-6 text-center">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "text-2xl font-display font-medium transition-colors hover:text-primary",
                  location === link.href
                    ? "text-primary"
                    : "text-muted-foreground"
                )}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/contact"
              className="mt-4 mx-auto px-8 py-3 bg-primary text-primary-foreground text-sm font-medium tracking-wide uppercase hover:bg-primary/90 transition-colors rounded-sm"
            >
              Schedule Consultation
            </Link>
            <div className="mt-6 flex flex-col items-center gap-2 text-sm text-muted-foreground">
              <a href={`tel:${realtorInfo.phone}`} className="hover:text-primary transition-colors">
                {realtorInfo.phone}
              </a>
              <a href={`mailto:${realtorInfo.email}`} className="hover:text-primary transition-colors">
                {realtorInfo.email}
              </a>
            </div>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow">{children}</main>

      {/* Footer */}
      <footer className="bg-primary text-primary-foreground">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            <div className="lg:col-span-1">
              <div className="mb-6">
                <span className="font-display text-2xl font-bold tracking-tight leading-none">
                  Mitchell
                </span>
                <div className="text-xs tracking-[0.25em] uppercase text-accent font-medium mt-1">
                  Coastal Realty
                </div>
              </div>
              <p className="text-primary-foreground/70 text-sm leading-relaxed mb-6">
                {realtorInfo.subtitle}
              </p>
              <div className="flex gap-4">
                <a href="#" className="w-9 h-9 rounded-full border border-primary-foreground/20 flex items-center justify-center text-primary-foreground/60 hover:text-accent hover:border-accent transition-all duration-300">
                  <Instagram className="w-4 h-4" />
                </a>
                <a href="#" className="w-9 h-9 rounded-full border border-primary-foreground/20 flex items-center justify-center text-primary-foreground/60 hover:text-accent hover:border-accent transition-all duration-300">
                  <Facebook className="w-4 h-4" />
                </a>
                <a href="#" className="w-9 h-9 rounded-full border border-primary-foreground/20 flex items-center justify-center text-primary-foreground/60 hover:text-accent hover:border-accent transition-all duration-300">
                  <Linkedin className="w-4 h-4" />
                </a>
              </div>
            </div>

            <div>
              <h4 className="font-display text-lg font-semibold mb-6">Quick Links</h4>
              <ul className="space-y-3">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="text-sm text-primary-foreground/70 hover:text-accent transition-colors">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-display text-lg font-semibold mb-6">Top Areas</h4>
              <ul className="space-y-3">
                {["La Jolla", "Del Mar", "Coronado", "Pacific Beach", "Rancho Santa Fe"].map((area) => (
                  <li key={area}>
                    <Link href="/neighborhoods" className="text-sm text-primary-foreground/70 hover:text-accent transition-colors">
                      {area}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-display text-lg font-semibold mb-6">Contact</h4>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <Phone className="w-4 h-4 mt-0.5 text-accent" />
                  <a href={`tel:${realtorInfo.phone}`} className="text-sm text-primary-foreground/70 hover:text-accent transition-colors">
                    {realtorInfo.phone}
                  </a>
                </li>
                <li className="flex items-start gap-3">
                  <Mail className="w-4 h-4 mt-0.5 text-accent" />
                  <a href={`mailto:${realtorInfo.email}`} className="text-sm text-primary-foreground/70 hover:text-accent transition-colors">
                    {realtorInfo.email}
                  </a>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 mt-0.5 text-accent" />
                  <div className="text-sm text-primary-foreground/70">
                    {realtorInfo.address}<br />{realtorInfo.city}
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="border-t border-primary-foreground/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex flex-col md:flex-row items-center gap-2 md:gap-4 text-xs text-primary-foreground/50">
              <p>&copy; {new Date().getFullYear()} {realtorInfo.company}. All rights reserved.</p>
              <span className="hidden md:inline">&middot;</span>
              <p>{realtorInfo.license}</p>
            </div>
            <div className="flex gap-6 text-xs text-primary-foreground/50">
              <a href="#" className="hover:text-accent transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-accent transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-accent transition-colors">Fair Housing</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Back to Top */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className={cn(
          "fixed bottom-6 right-6 z-40 w-10 h-10 rounded-full bg-primary text-primary-foreground shadow-lg flex items-center justify-center transition-all duration-300 hover:bg-accent",
          showBackToTop ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"
        )}
      >
        <ChevronUp className="w-5 h-5" />
      </button>
    </div>
  );
}
