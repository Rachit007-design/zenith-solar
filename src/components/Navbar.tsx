import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import logoFull from "@/assets/logo-full.png";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  const links = [
    { label: "Solutions", href: "#solutions" },
    { label: "Our Journey", href: "#journey" },
    { label: "Testimonials", href: "#testimonials" },
    { label: "FAQ", href: "#faq" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-card backdrop-blur-lg border-b border-border/50">
      <div className="container flex items-center justify-between h-20">
        <a href="#" className="flex items-center">
          <img src={logoFull} alt="Solar & Services" className="h-12" />
        </a>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              className="text-sm font-medium text-foreground/50 hover:text-accent transition-colors duration-200"
            >
              {l.label}
            </a>
          ))}
          <a href="https://wa.me/919119083868?text=Hi%2C%20I%20came%20from%20your%20website%20and%20I%E2%80%99m%20interested%20in%20installing%20solar%20panels.%20Please%20share%20pricing%20and%20details." target="_blank" rel="noopener noreferrer">
            <Button variant="default" size="sm" className="bg-accent text-accent-foreground hover:bg-accent/90 font-display font-semibold">
              Get Free Consultation
            </Button>
          </a>
        </div>

        {/* Mobile toggle */}
        <button className="md:hidden text-foreground" onClick={() => setOpen(!open)}>
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-background border-t border-border px-6 pb-6 space-y-4">
          {links.map((l) => (
            <a key={l.label} href={l.href} className="block py-2 text-foreground/70 hover:text-accent transition-colors" onClick={() => setOpen(false)}>
              {l.label}
            </a>
          ))}
          <a href="https://wa.me/919119083868?text=Hi%2C%20I%20came%20from%20your%20website%20and%20I%E2%80%99m%20interested%20in%20installing%20solar%20panels.%20Please%20share%20pricing%20and%20details." target="_blank" rel="noopener noreferrer">
            <Button variant="default" className="w-full bg-accent text-accent-foreground hover:bg-accent/90 font-display font-semibold">
              Get Free Consultation
            </Button>
          </a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
