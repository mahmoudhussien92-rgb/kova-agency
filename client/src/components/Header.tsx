import { useState } from "react";
import { Link } from "wouter";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import QuoteModal from "./QuoteModal";
import ThemeToggle from "./ThemeToggle";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);

  const navLinks = [
    { label: "Home", href: "/" },
    { label: "Event 360", href: "/event-360" },
    { label: "Giveaways", href: "/giveaways" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ];

  const whatsappUrl = "https://wa.me/201017878554?text=Hi%20KOVA,%20I%20would%20like%20to%20get%20a%20quote";

  return (
    <header className="sticky top-0 z-50 bg-background border-b border-border">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link href="/">
          <a className="text-2xl font-bold text-foreground hover-accent">
            KOVA
          </a>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href}>
              <a className="text-sm font-medium text-foreground hover:text-accent transition-colors">
                {link.label}
              </a>
            </Link>
          ))}
        </nav>

        {/* CTA Buttons */}
        <div className="hidden md:flex items-center gap-3">
          <ThemeToggle />
          <Button
            variant="outline"
            className="btn-secondary"
            onClick={() => setQuoteModalOpen(true)}
          >
            Get a Quote
          </Button>
          <Button
            className="btn-primary"
            onClick={() => window.open(whatsappUrl, '_blank')}
          >
            WhatsApp Us
          </Button>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden p-2"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? (
            <X className="w-6 h-6" />
          ) : (
            <Menu className="w-6 h-6" />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-border bg-card">
          <nav className="container mx-auto px-4 py-4 flex flex-col gap-4">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href}>
                <a
                  className="text-sm font-medium text-foreground hover:text-accent transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.label}
                </a>
              </Link>
            ))}
            <div className="flex flex-col gap-2 pt-4 border-t border-border">
              <Button
                variant="outline"
                className="btn-secondary w-full"
                onClick={() => {
                  setQuoteModalOpen(true);
                  setMobileMenuOpen(false);
                }}
              >
                Get a Quote
              </Button>
              <Button
                className="btn-primary w-full"
                onClick={() => window.open(whatsappUrl, '_blank')}
              >
                WhatsApp Us
              </Button>
            </div>
          </nav>
        </div>
      )}
      
      {/* Quote Modal */}
      <QuoteModal isOpen={quoteModalOpen} onClose={() => setQuoteModalOpen(false)} />
    </header>
  );
}
