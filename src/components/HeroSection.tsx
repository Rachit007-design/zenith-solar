import { motion } from "framer-motion";
import { ArrowRight, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-solar.jpg";

const stats = [
  { value: "65MW+", label: "Residential" },
  { value: "30MW+", label: "Ground Mount" },
  { value: "20,000+", label: "Homes Solarized" },
  { value: "65+", label: "Cities Presence" }];


const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <img src={heroImage} alt="Rooftop solar panel installation on a home in Meerut" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-charcoal/70" />
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal/90 via-charcoal/60 to-transparent" />
      </div>

      <div className="relative container pt-32 pb-20">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="max-w-3xl">

          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/30 mb-8">
            <Zap className="w-4 h-4 text-accent" />
            <span className="text-sm font-medium text-accent">PM Surya Ghar Subsidy up to ₹1,08,000</span>
          </div>

          <h1 className="font-display text-5xl md:text-7xl font-bold leading-[0.95] tracking-tight text-charcoal-foreground mb-6 lg:text-7xl mx-0 px-0 py-0 my-[12px]">
            <span className="block font-sans text-base md:text-lg font-semibold tracking-normal text-accent mb-4">Rooftop Solar Installation in Meerut</span>
            Reduce your<br />
            electricity bill<br />
            to <span className="text-gradient-gold">₹0*</span>
          </h1>

          <p className="text-lg text-charcoal-foreground/70 max-w-xl mb-10 leading-relaxed md:text-sm mx-0">Premium rooftop solar for homes in Meerut and Modipuram, by a channel partner of Solarium Green Energy Limited. Save up to ₹1,08,000 on a 3 kW system with PM Surya Ghar subsidy (₹78,000 central + ₹30,000 UP).

          </p>

          <div className="flex flex-col sm:flex-row gap-4 mb-16">
            <a href="https://wa.me/919119083868?text=Hi%2C%20I%20came%20from%20your%20website%20and%20I%E2%80%99m%20interested%20in%20installing%20solar%20panels.%20Please%20share%20pricing%20and%20details." target="_blank" rel="noopener noreferrer">
              <Button className="bg-accent text-accent-foreground hover:bg-accent/90 text-base px-8 py-6 font-display font-semibold animate-glow-pulse">
                Get Free Solar Consultation
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </a>
          </div>
        </motion.div>

        {/* Trust strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl">

          {stats.map((s) =>
            <div key={s.label} className="border-l-2 border-accent/50 pl-4">
              <div className="font-display text-2xl md:text-3xl font-bold text-charcoal-foreground">{s.value}</div>
              <div className="text-sm text-charcoal-foreground/60">{s.label}</div>
            </div>
          )}
        </motion.div>
      </div>
    </section>);

};

export default HeroSection;