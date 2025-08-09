"use client";

import * as React from "react";
import Link from "next/link";
import { Menu, Phone } from "lucide-react";

import type { NavLink } from "@/lib/types";
import { cn } from "@/lib/utils";
import { useIsMobile } from "@/hooks/use-mobile";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Logo } from "@/components/logo";
import { ThemeToggle } from "./theme-toggle";

const navLinks: NavLink[] = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "AI Pro Tips", href: "#ai-tips" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
];

export function Header() {
  const isMobile = useIsMobile();
  const [isScrolled, setIsScrolled] = React.useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const closeMobileMenu = () => setMobileMenuOpen(false);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-all duration-300",
        isScrolled ? "bg-card/80 shadow-md backdrop-blur-lg" : "bg-transparent"
      )}
    >
      <div className="container flex h-20 items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <Logo className="h-[25px] w-[25px] text-primary" />
          <span className="text-2xl font-bold font-headline text-primary">
            ChiroLife Hub
          </span>
        </Link>

        {isMobile ? (
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Menu className="h-6 w-6" />
                  <span className="sr-only">Open menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px] sm:w-[400px]">
                <div className="flex h-full flex-col p-6">
                  <Link href="/" className="mb-8 flex items-center gap-3" onClick={closeMobileMenu}>
                      <Logo className="h-6 w-6 text-primary" />
                      <span className="text-xl font-bold font-headline text-primary">
                          ChiroLife Hub
                      </span>
                  </Link>
                  <nav className="flex flex-col gap-4">
                    {navLinks.map((link) => (
                      <a
                        key={link.href}
                        href={link.href}
                        className="text-lg font-medium text-foreground hover:text-primary"
                        onClick={closeMobileMenu}
                      >
                        {link.label}
                      </a>
                    ))}
                  </nav>
                  <div className="mt-auto">
                      <a
                        href="tel:1234567890"
                        className="mb-4 flex items-center justify-center gap-2 text-lg font-medium text-foreground"
                      >
                        <Phone className="h-5 w-5" />
                        1234 567 890
                      </a>
                      <Button asChild size="lg" className="w-full text-lg">
                        <a href="#contact" onClick={closeMobileMenu}>Start Here</a>
                      </Button>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        ) : (
          <div className="flex items-center gap-8">
            <nav className="flex items-center gap-6">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-lg font-medium text-foreground transition-colors hover:text-primary"
                >
                  {link.label}
                </a>
              ))}
            </nav>
            <div className="flex items-center gap-6">
              <a
                href="tel:1234567890"
                className="flex items-center gap-2 text-lg font-semibold text-foreground"
              >
                <Phone className="h-5 w-5 text-primary" />
                1234 567 890
              </a>
              <Button asChild className="text-lg">
                <a href="#contact">Start Here</a>
              </Button>
              <ThemeToggle />
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
