import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  { q: "What is Solar & Services?", a: "Solar & Services is a leading solar energy company providing premium rooftop and ground-mount solar solutions for residential, commercial, and government projects across India." },
  { q: "What is a solar rooftop system?", a: "A solar rooftop system is a photovoltaic system installed on the roof of a building that converts sunlight into electricity, reducing your dependence on the grid." },
  { q: "Why should I go solar?", a: "Solar energy reduces your electricity bills to near zero, increases property value, provides energy independence, and contributes to a cleaner environment." },
  { q: "Is solar power safe?", a: "Yes, solar power is completely safe. Solar panels produce clean energy without emissions, noise, or hazardous byproducts. They are engineered to withstand extreme weather conditions." },
  { q: "Do solar panels generate electricity during monsoon and winter?", a: "Yes, solar panels generate electricity even on cloudy days, though at reduced efficiency. Modern panels are designed to capture diffused sunlight effectively." },
  { q: "Does a rooftop solar PV system generate power during a power failure?", a: "Grid-tied systems shut down during power failures for safety. However, hybrid systems with battery storage can continue to provide power during outages." },
  { q: "What kind of appliances can I use on Solar Power?", a: "You can run all standard household and commercial appliances including ACs, refrigerators, lights, fans, computers, and industrial machinery depending on your system size." },
  { q: "What is Net metering?", a: "Net metering is a billing mechanism that credits solar energy system owners for the electricity they add to the grid, effectively reducing your electricity bill." },
  { q: "What installation services does Solar & Services offer?", a: "Solar & Services offers end-to-end installation services including site assessment, system design, procurement, installation, commissioning, and after-sales maintenance." },
  { q: "How long does the installation process take?", a: "Residential installations typically take 2-5 days. Commercial and industrial projects may take 2-8 weeks depending on system size and complexity." },
  { q: "Do you handle all the necessary permits and paperwork?", a: "Yes, Solar & Services handles all necessary permits, approvals, net metering applications, and government subsidy paperwork on your behalf." },
];

const FAQSection = () => {
  return (
    <section id="faq" className="py-24 bg-secondary/50">
      <div className="container max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-muted-foreground text-lg">Bank-grade clarity on every detail.</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((f, i) => (
              <AccordionItem
                key={i}
                value={`item-${i}`}
                className="bg-card rounded-lg border border-border/50 shadow-level-1 px-6 data-[state=open]:shadow-level-2 transition-shadow duration-300"
              >
                <AccordionTrigger className="font-display font-semibold text-foreground text-left hover:no-underline py-5">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed pb-5">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
};

export default FAQSection;
