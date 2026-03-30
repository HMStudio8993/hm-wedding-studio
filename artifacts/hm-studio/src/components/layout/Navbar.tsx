import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const links = [
  { href: "/", label: "TRANG CHỦ" },
  { href: "/gallery", label: "ALBUM" },
  { href: "/services", label: "DỊCH VỤ" },
  { href: "/pricing", label: "BẢNG GIÁ" },
  { href: "/contact", label: "LIÊN HỆ" },
];

export function Navbar() {
  const [location] = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isHome = location === "/";

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location]);

  const headerStyles = cn(
    "fixed top-0 w-full z-50 transition-all duration-500",
    isHome 
      ? isScrolled 
        ? "bg-background/90 backdrop-blur-md border-b border-border shadow-sm py-4" 
        : "bg-transparent py-6"
      : "bg-background/90 backdrop-blur-md border-b border-border shadow-sm py-4"
  );

  const textStyles = cn(
    "text-[11px] tracking-[0.15em] uppercase font-medium transition-colors",
    isHome && !isScrolled ? "text-white hover:text-secondary" : "text-foreground hover:text-primary"
  );

  const logoStyles = cn(
    "font-serif text-2xl tracking-widest italic flex items-center gap-4 transition-colors",
    isHome && !isScrolled ? "text-white" : "text-foreground"
  );

  return (
    <>
      <header className={headerStyles}>
        <div className="max-w-7xl mx-auto px-6 lg:px-8 flex items-center justify-between">
          <Link href="/" className={logoStyles}>
            <span>HM Studio</span>
            <div className={cn("w-8 h-[1px]", isHome && !isScrolled ? "bg-white/50" : "bg-secondary")} />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {links.map((link) => (
              <Link 
                key={link.href} 
                href={link.href}
                className={cn(
                  textStyles,
                  location === link.href && (isHome && !isScrolled ? "text-secondary" : "text-primary")
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Mobile Toggle */}
          <button 
            className="md:hidden p-2"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Mở menu"
          >
            <Menu className={isHome && !isScrolled ? "text-white" : "text-foreground"} />
          </button>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "tween", duration: 0.3 }}
            className="fixed inset-0 z-[60] bg-background flex flex-col"
          >
            <div className="p-6 flex justify-end border-b border-border">
              <button onClick={() => setMobileMenuOpen(false)} className="p-2">
                <X className="w-6 h-6 text-foreground" />
              </button>
            </div>
            <nav className="flex-1 flex flex-col items-center justify-center gap-8 pb-20">
              {links.map((link) => (
                <Link 
                  key={link.href} 
                  href={link.href}
                  className={cn(
                    "text-2xl font-serif tracking-widest hover:text-primary transition-colors",
                    location === link.href ? "text-primary" : "text-foreground"
                  )}
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
