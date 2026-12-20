import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const CTASection = () => {
  return (
    <section className="py-24 bg-charcoal text-charcoal-foreground">
      <div className="container text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl mx-auto">

          <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">
            Stop Renting Electricity<br />
            <span className="text-gradient-gold">Own Your Power</span>
          </h2>
          <p className="text-charcoal-foreground/60 text-lg mb-10">
            Book your free solar audit today and discover how much you can save.
          </p>
          <a href="https://wa.me/919119083868?text=Hi%2C%20I%20came%20from%20your%20website%20and%20I%E2%80%99m%20interested%20in%20installing%20solar%20panels.%20Please%20share%20pricing%20and%20details." target="_blank" rel="noopener noreferrer">
            <Button className="bg-accent text-accent-foreground hover:bg-accent/90 text-lg px-10 py-7 font-display font-semibold animate-glow-pulse">
              Book Your Free Solar Audit
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;