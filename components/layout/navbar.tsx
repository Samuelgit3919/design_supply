"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "How It Works", href: "/how-it-works" },
  { label: "Gallery", href: "/gallery" },
  { label: "About Us", href: "/about" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  // Only use transparent style on the home page before scrolling
  const isHomePage = pathname === "/";

  useEffect(() => {
    // Set initial value immediately on mount
    setScrolled(window.scrollY > 20);
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  // Transparent only on home page hero, before scrolling
  const isTransparent = isHomePage && !scrolled && !mobileOpen;

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
          isTransparent
            ? "bg-transparent py-5"
            : "bg-brand-cream/95 backdrop-blur-md shadow-warm-sm py-3"
        )}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <nav className="flex items-center justify-between">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 group">
              <div className="h-9 w-9 rounded-xl bg-brand-espresso flex items-center justify-center group-hover:bg-accent-clay transition-colors duration-200">
                <span className="text-brand-cream font-display font-bold text-sm">D</span>
              </div>
              <div className="leading-none">
                <span className={cn(
                  "font-display font-bold text-lg block transition-colors",
                  isTransparent ? "text-brand-cream" : "text-brand-espresso"
                )}>
                  Design
                </span>
                <span className="font-body text-[10px] tracking-[0.2em] uppercase text-accent-clay">
                  & Supply
                </span>
              </div>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "font-body text-sm font-medium transition-colors duration-200 relative group",
                    isTransparent
                      ? pathname === link.href ? "text-brand-cream" : "text-brand-cream/70 hover:text-brand-cream"
                      : pathname === link.href ? "text-brand-espresso" : "text-brand-espresso/60 hover:text-brand-espresso"
                  )}
                >
                  {link.label}
                  <span
                    className={cn(
                      "absolute -bottom-1 left-0 h-0.5 bg-accent-clay transition-all duration-200",
                      pathname === link.href
                        ? "w-full"
                        : "w-0 group-hover:w-full"
                    )}
                  />
                </Link>
              ))}
            </div>

            {/* Desktop CTA */}
            <div className="hidden md:flex items-center gap-3">
              <Link href="/pay">
                <Button 
                  variant="ghost" 
                  size="sm" 
                  className={cn("gap-2", isTransparent && "text-brand-cream hover:text-brand-cream hover:bg-white/10")}
                >
                  <ShoppingBag className="h-4 w-4" />
                  Pay Here
                </Button>
              </Link>
              <Link href="/get-started">
                <Button variant="clay" size="sm">
                  Get Started
                </Button>
              </Link>
            </div>

            {/* Mobile Hamburger */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className={cn(
                "md:hidden h-10 w-10 flex items-center justify-center rounded-full transition-colors",
                isTransparent ? "hover:bg-white/10" : "hover:bg-brand-warm"
              )}
              aria-label="Toggle menu"
            >
              <AnimatePresence mode="wait" initial={false}>
                {mobileOpen ? (
                  <motion.div
                    key="close"
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.15 }}
                  >
                    <X className={cn("h-5 w-5", isTransparent ? "text-brand-cream" : "text-brand-espresso")} />
                  </motion.div>
                ) : (
                  <motion.div
                    key="menu"
                    initial={{ rotate: 90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -90, opacity: 0 }}
                    transition={{ duration: 0.15 }}
                  >
                    <Menu className={cn("h-5 w-5", isTransparent ? "text-brand-cream" : "text-brand-espresso")} />
                  </motion.div>
                )}
              </AnimatePresence>
            </button>
          </nav>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="fixed inset-0 z-40 bg-brand-cream pt-20 px-6 flex flex-col"
          >
            <div className="flex flex-col gap-2 mt-6">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.06, duration: 0.25 }}
                >
                  <Link
                    href={link.href}
                    className={cn(
                      "block font-display text-3xl font-bold py-3 border-b border-brand-sand/50 transition-colors",
                      pathname === link.href
                        ? "text-brand-espresso"
                        : "text-brand-espresso/40 hover:text-brand-espresso"
                    )}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.25 }}
              className="mt-10 flex flex-col gap-3"
            >
              <Link href="/pay" className="w-full">
                <Button variant="secondary" size="lg" className="w-full">
                  <ShoppingBag className="h-4 w-4" />
                  Pay Here
                </Button>
              </Link>
              <Link href="/get-started" className="w-full">
                <Button variant="clay" size="lg" className="w-full">
                  Get Started
                </Button>
              </Link>
            </motion.div>

            <div className="mt-auto mb-10 text-sm text-brand-espresso/40 font-body">
              hello@designandsupply.com · +251 911 123 456
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
