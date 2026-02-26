import { Link } from "wouter";
import { Mail, Phone, MapPin, Instagram } from "lucide-react";

export default function Footer() {
  const whatsappUrl = "https://wa.me/201017878554";
  const instagramUrl = "https://www.instagram.com/kovaegypt/";

  return (
    <footer className="bg-foreground text-background py-16 sm:py-20">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-bold mb-4">KOVA</h3>
            <p className="text-background/80 text-sm">
              Premium event and giveaway solutions for brands that inspire.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <nav className="flex flex-col gap-2">
              <Link href="/">
                <a className="text-background/80 hover:text-background transition-colors text-sm">
                  Home
                </a>
              </Link>
              <Link href="/event-360">
                <a className="text-background/80 hover:text-background transition-colors text-sm">
                  Event 360
                </a>
              </Link>
              <Link href="/giveaways">
                <a className="text-background/80 hover:text-background transition-colors text-sm">
                  Giveaways
                </a>
              </Link>
              <Link href="/about">
                <a className="text-background/80 hover:text-background transition-colors text-sm">
                  About
                </a>
              </Link>
              <Link href="/contact">
                <a className="text-background/80 hover:text-background transition-colors text-sm">
                  Contact
                </a>
              </Link>
            </nav>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <div className="flex flex-col gap-3">
              <a
                href="mailto:info@kovagency.com"
                className="flex items-center gap-2 text-background/80 hover:text-background transition-colors text-sm"
              >
                <Mail className="w-4 h-4" />
                info@kovagency.com
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-background/80 hover:text-background transition-colors text-sm"
              >
                <Phone className="w-4 h-4" />
                +201017878554
              </a>
              <div className="flex items-center gap-2 text-background/80 text-sm">
                <MapPin className="w-4 h-4" />
                Cairo, Egypt
              </div>
            </div>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-semibold mb-4">Follow Us</h4>
            <a
              href={instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-background/80 hover:text-background transition-colors text-sm"
            >
              <Instagram className="w-5 h-5" />
              Instagram
            </a>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-background/20 pt-8">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-background/60">
            <p>&copy; 2026 KOVA Agency. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-background transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-background transition-colors">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
