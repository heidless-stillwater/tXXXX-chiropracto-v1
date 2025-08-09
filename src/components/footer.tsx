import Link from "next/link";
import { Facebook, Twitter, Instagram, Linkedin } from "lucide-react";
import { Logo } from "@/components/logo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function Footer() {
  return (
    <footer className="bg-card border-t">
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Column 1: About Us */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-3">
              <Logo className="h-7 w-7 text-primary" />
              <span className="text-xl font-bold font-headline text-primary">
                ChiroLife Hub
              </span>
            </Link>
            <p className="text-muted-foreground">
              Your trusted partner in achieving optimal health and wellness through expert chiropractic care.
            </p>
          </div>

          {/* Column 2: Contact & Legal */}
          <div className="space-y-4">
            <h4 className="font-headline font-semibold text-lg">Contact & Legal</h4>
            <ul className="space-y-2 text-muted-foreground">
              <li>Woodberry Down, London N4 2TG</li>
              <li><a href="tel:1234567890" className="hover:text-primary">1234 567 890</a></li>
              <li><a href="mailto:test@test.com" className="hover:text-primary">test@test.com</a></li>
              <li><a href="#" className="hover:text-primary">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-primary">Terms of Service</a></li>
            </ul>
          </div>

          {/* Column 3: Quick Links */}
          <div className="space-y-4">
            <h4 className="font-headline font-semibold text-lg">Quick Links</h4>
            <ul className="space-y-2 text-muted-foreground">
              <li><a href="#about" className="hover:text-primary">About Us</a></li>
              <li><a href="#services" className="hover:text-primary">Services</a></li>
              <li><a href="#ai-tips" className="hover:text-primary">AI Pro Tips</a></li>
              <li><a href="#testimonials" className="hover:text-primary">Testimonials</a></li>
              <li><a href="#contact" className="hover:text-primary">Contact</a></li>
            </ul>
          </div>

          {/* Column 4: Stay Updated */}
          <div className="space-y-4">
            <h4 className="font-headline font-semibold text-lg">Stay Updated</h4>
            <p className="text-muted-foreground">Subscribe to our newsletter for the latest health tips and updates.</p>
            <form className="flex gap-2">
              <Input type="email" placeholder="Enter your email" className="flex-1" />
              <Button type="submit">Subscribe</Button>
            </form>
          </div>
        </div>
      </div>

      <div className="bg-muted/50">
        <div className="container py-4 flex flex-col md:flex-row items-center justify-between">
            <p className="text-sm text-muted-foreground text-center md:text-left mb-4 md:mb-0">
                &copy; {new Date().getFullYear()} ChiroLife Hub. All Rights Reserved.
            </p>
            <div className="flex items-center gap-4">
                <a href="#" className="text-muted-foreground hover:text-primary"><Facebook className="h-5 w-5" /></a>
                <a href="#" className="text-muted-foreground hover:text-primary"><Twitter className="h-5 w-5" /></a>
                <a href="#" className="text-muted-foreground hover:text-primary"><Instagram className="h-5 w-5" /></a>
                <a href="#" className="text-muted-foreground hover:text-primary"><Linkedin className="h-5 w-5" /></a>
            </div>
        </div>
      </div>
    </footer>
  );
}
