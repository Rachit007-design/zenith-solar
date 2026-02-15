import { motion } from "framer-motion";
import { Home, Building2, Landmark } from "lucide-react";

const solutions = [
  {
    icon: Home,
    title: "Solar for Home",
    description: "Tailored solar installations for homes and apartments, ensuring energy efficiency and cost savings for homeowners.",
  },
  {
    icon: Building2,
    title: "Solar for Business (C&I)",
    description: "Custom solar systems for businesses, industries, and non-profit organizations reducing energy costs and promoting sustainability.",
  },
  {
    icon: Landmark,
    title: "Government Projects",
    description: "Ground Mount and Rooftop solar installations for public infrastructure, contributing to national energy goals.",
  },
];

const SolutionsSection = () => {
  return (
    <section id="solutions" className="py-24 bg-background">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4">
            Complete Solar Solutions
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Engineered for every scale — from premium residences to national infrastructure.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {solutions.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="group relative bg-card rounded-xl p-8 shadow-level-2 hover:shadow-level-3 transition-all duration-300 hover:-translate-y-1.5 border border-border/50"
            >
              <div className="w-14 h-14 rounded-lg bg-accent/10 flex items-center justify-center mb-6 group-hover:bg-accent/20 transition-colors">
                <s.icon className="w-7 h-7 text-accent" />
              </div>
              <h3 className="font-display text-xl font-bold text-foreground mb-3">{s.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{s.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SolutionsSection;
