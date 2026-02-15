import logoFull from "@/assets/logo-full.png";

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground py-16">
      <div className="container">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          <div>
            <img src={logoFull} alt="Solar & Services" className="h-10 mb-4 brightness-200" />
            <p className="text-primary-foreground/60 text-sm leading-relaxed">
              Premium rooftop and ground-mount solar solutions engineered for performance, scale, and long-term financial return.
            </p>
          </div>
          <div>
            <h4 className="font-display font-bold mb-4">Quick Links</h4>
            <div className="space-y-2 text-sm text-primary-foreground/60">
              <a href="#solutions" className="block hover:text-accent transition-colors">Solutions</a>
              <a href="#journey" className="block hover:text-accent transition-colors">Our Journey</a>
              <a href="#testimonials" className="block hover:text-accent transition-colors">Testimonials</a>
              <a href="#faq" className="block hover:text-accent transition-colors">FAQ</a>
            </div>
          </div>
          <div>
            <h4 className="font-display font-bold mb-4">Contact</h4>
            <div className="space-y-2 text-sm text-primary-foreground/60">
              <p>info@solarandservices.in</p>
              <p>+91 XXXXX XXXXX</p>
            </div>
          </div>
        </div>
        <div className="border-t border-primary-foreground/10 pt-8 text-center text-sm text-primary-foreground/40">
          © {new Date().getFullYear()} Solar & Services. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
