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

          <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">Stop Renting Electricity
Own Your Power<br />
            <span className="text-gradient-gold mx-0 px-0"> Own Your Power</span>
          </h2>
          <p className="text-charcoal-foreground/60 text-lg mb-10">
            Book your free solar audit today and discover how much you can save.
          </p>
          <Button className="bg-accent text-accent-foreground hover:bg-accent/90 text-lg px-10 py-7 font-display font-semibold animate-glow-pulse">
            Book Your Free Solar Audit
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        </motion.div>
      </div>
    </section>);

};

export default CTASection;