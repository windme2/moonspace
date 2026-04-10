import React from "react";
import { Mail, Phone, MapPin, Instagram, Facebook } from "lucide-react";
import { navLinks } from "@/data/navigation";
import { Logo } from "@/components/ui/logo";

export default function Footer() {
  return (
    <footer id="contact" className="bg-foreground text-background py-16 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="flex items-center gap-2 font-heading text-2xl font-800 tracking-tight text-foreground mb-4 cursor-pointer"
            >
              <Logo className="h-8 w-8" />
              <span className="text-background">moon<span className="text-primary">space</span></span>
            </a>
            <p className="text-background/60 font-body text-sm leading-relaxed max-w-xs mb-6">
              Designing spaces that feel like home: where warmth and intentionality meet to create a sanctuary that is perfectly and uniquely yours.
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                className="w-9 h-9 rounded-full border border-background/20 flex items-center justify-center text-background/50 hover:text-background hover:border-background/50 transition-all"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="w-9 h-9 rounded-full border border-background/20 flex items-center justify-center text-background/50 hover:text-background hover:border-background/50 transition-all"
              >
                <Facebook className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="font-heading font-bold text-sm uppercase tracking-wider mb-4 text-background/80">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      document.querySelector(link.href)?.scrollIntoView({
                        behavior: "smooth",
                      });
                    }}
                    className="text-background/60 hover:text-background text-sm font-body transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading font-bold text-sm uppercase tracking-wider mb-4 text-background/80">
              Get In Touch
            </h4>
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-background/60 text-sm">
                <Mail className="w-4 h-4 shrink-0" />
                <span>hello@moonspace.co</span>
              </div>
              <div className="flex items-center gap-3 text-background/60 text-sm">
                <Phone className="w-4 h-4 shrink-0" />
                <span>+66 2-xxx-xxxx</span>
              </div>
              <div className="flex items-center gap-3 text-background/60 text-sm">
                <MapPin className="w-4 h-4 shrink-0" />
                <span>Bangkok, Thailand</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-background/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-background/40 text-xs font-body">
            © 2026 moonspace. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
