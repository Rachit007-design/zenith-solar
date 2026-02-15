import { motion } from "framer-motion";

const stats = [
  { value: "65MW+", label: "Residential Projects Commissioned" },
  { value: "35MW+", label: "Rooftop Projects Commissioned" },
  { value: "30MW+", label: "Ground Mount Commissioned" },
  { value: "200MW+", label: "Solarium Modules Installed" },
  { value: "400+", label: "Channel Partners" },
  { value: "20,000+", label: "Residential Homes Solarized" },
  { value: "65+", label: "Presence in Cities" },
  { value: "450+", label: "Team Strength" },
];

const JourneySection = () => {
  return (
    <section id="journey" className="py-24 bg-charcoal text-charcoal-foreground">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">
            Our <span className="text-gradient-gold">Journey</span>
          </h2>
          <p className="text-charcoal-foreground/60 text-lg max-w-xl mx-auto">
            Numbers that speak louder than words.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="text-center p-6"
            >
              <div className="font-display text-4xl md:text-5xl font-bold text-accent mb-2">{s.value}</div>
              <div className="text-sm text-charcoal-foreground/60 leading-snug">{s.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default JourneySection;
