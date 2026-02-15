import { motion } from "framer-motion";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Mr. Madhup Benawat",
    company: "M/S Future Stone",
    text: "With 238 KW Solar System installed by Solarium at our Granite Cutter, our vision to go green has converted to reality. We are glad that we partnered with Solarium for this project.",
  },
  {
    name: "Mr. Dhirajbhai Aghara",
    company: "Simpolo Ceramics",
    text: "Solarium has commissioned our 3.6 MW of Ground Mount Plant within the timeframe and proved that we had made right decision by relying on Solarium as our EPC Partner.",
  },
  {
    name: "Mr. Harshul Shah",
    company: "Acclimate system",
    text: "Working with Solarium as a HLE has been truly astonishing. From timely payments to timely dispatch, Solarium has been an amazing mentor.",
  },
  {
    name: "Mr. Shyamal Chatterjee",
    company: "M/S Galaxy Solar Energy Pvt. Ltd",
    text: "Galaxy Solar is purchasing Solarium Modules since 2018 and we are glad to have Solarium as our Module Supply Partner.",
  },
  {
    name: "Mr. Ruchir Darji",
    company: "Residential Solar",
    text: "Solarium has installed solar system at my home. I am highly satisfied with their services and product",
  },
];

const TestimonialsSection = () => {
  return (
    <section id="testimonials" className="py-24 bg-background">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4">
            What Our Customers Say
          </h2>
          <p className="text-muted-foreground text-lg">Trusted by industry leaders across India.</p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="relative bg-card rounded-xl p-8 shadow-level-2 border border-border/50 hover:shadow-level-3 hover:-translate-y-1 transition-all duration-300"
            >
              {/* Glass effect top bar */}
              <div className="absolute top-0 left-0 right-0 h-1 rounded-t-xl bg-gradient-to-r from-accent via-accent/60 to-transparent" />

              <div className="flex items-center gap-1 mb-4">
                {[...Array(5)].map((_, si) => (
                  <Star key={si} className="w-4 h-4 fill-accent text-accent" />
                ))}
              </div>

              <p className="text-foreground/80 leading-relaxed mb-6 italic">"{t.text}"</p>

              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-display font-bold text-sm">
                  {t.name.split(" ").slice(-1)[0][0]}
                </div>
                <div>
                  <div className="font-display font-bold text-foreground text-sm">{t.name}</div>
                  <div className="text-xs text-muted-foreground">{t.company}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
