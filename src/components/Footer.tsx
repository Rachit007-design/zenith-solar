import { MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground py-16">
      <div className="container">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Column 1: Brand */}
          <div>
            <h4 className="font-display font-bold text-accent mb-4 tracking-wide">Solar & Services</h4>
            <p className="text-primary-foreground/60 text-sm leading-relaxed">
              Premium rooftop and ground-mount solar solutions engineered for performance, scale, and long-term financial return.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="font-display font-bold text-accent mb-4 tracking-wide">Quick Links</h4>
            <div className="space-y-2 text-sm text-primary-foreground/60">
              <a href="#solutions" className="block hover:text-accent transition-colors">Solutions</a>
              <a href="#journey" className="block hover:text-accent transition-colors">Our Journey</a>
              <a href="#testimonials" className="block hover:text-accent transition-colors">Testimonials</a>
              <a href="#faq" className="block hover:text-accent transition-colors">FAQ</a>
            </div>
          </div>

          {/* Column 3: Contact */}
          <div>
            <h4 className="font-display font-bold text-accent mb-4 tracking-wide">Contact</h4>
            <div className="space-y-2 text-sm text-primary-foreground/60 leading-relaxed">
              <p>+91 7599108261</p>
              <p>+91 9119083868</p>
            </div>
          </div>

          {/* Column 4: Office Addresses */}
          <div>
            <h4 className="font-display font-bold text-accent mb-4 tracking-wide">Office Addresses</h4>
            <div className="space-y-5 text-sm text-primary-foreground/60 leading-[1.6]">
              <div>
                <p className="flex items-center gap-1.5 text-primary-foreground/80 font-semibold mb-1">
                  <MapPin className="w-3.5 h-3.5 text-accent" /> SCP Office
                </p>
                <p>153/156 G, Shiv Nagar,</p>
                <p>Gurudwara Road, Near Safalta Inter College, Modipuram,</p>
                <p>Meerut Pin 250110</p>
              </div>
              <div>
                <p className="flex items-center gap-1.5 text-primary-foreground/80 font-semibold mb-1">
                  <MapPin className="w-3.5 h-3.5 text-accent" /> Head Office
                </p>
                <p>B-1208 World Trade Tower,</p>
                <p>S.G. Highway, Sarkhej,</p>
                <p>Ahmedabad, Gujarat 380051</p>
              </div>
              <div>
                <p className="flex items-center gap-1.5 text-primary-foreground/80 font-semibold mb-1">
                  <MapPin className="w-3.5 h-3.5 text-accent" /> Corporate Office
                </p>
                <p>Innovouse, Plot No. 9B,</p>
                <p>Sector-32, Gurugram,</p>
                <p>Haryana 120001</p>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-accent/20 pt-8 text-center text-sm text-primary-foreground/40">
          © {new Date().getFullYear()} Solar & Services. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
