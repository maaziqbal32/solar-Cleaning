import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Sarah Mitchell",
    role: "Homeowner, Phoenix AZ",
    text: "After SolarShine cleaned our panels, our energy bill dropped by 25%! They were professional, on time, and incredibly thorough. Highly recommend.",
    rating: 5,
  },
  {
    name: "David Chen",
    role: "Property Manager, Los Angeles",
    text: "We manage 40+ commercial buildings and SolarShine handles all our panel cleaning. Their maintenance plans save us thousands annually.",
    rating: 5,
  },
  {
    name: "Maria Rodriguez",
    role: "Solar Farm Owner, Texas",
    text: "Our industrial solar farm saw a 32% efficiency boost after their deep-clean service. The drone inspection report was a fantastic bonus.",
    rating: 5,
  },
  {
    name: "James Okonkwo",
    role: "Residential Client, Florida",
    text: "The before-and-after difference was shocking. My panels looked brand new. They also cleaned our windows and they're spotless!",
    rating: 5,
  },
];

const TestimonialsSection = () => {
  const [current, setCurrent] = useState(0);

  const next = () => setCurrent((p) => (p + 1) % testimonials.length);
  const prev = () => setCurrent((p) => (p - 1 + testimonials.length) % testimonials.length);

  return (
    <section id="testimonials" className="py-24 bg-background">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-solar-gold/10 text-solar-gold text-sm font-semibold mb-4">
            Testimonials
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-foreground mb-4">
            What Our Clients <span className="text-gradient-gold">Say</span>
          </h2>
        </motion.div>

        <div className="max-w-3xl mx-auto relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 60 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -60 }}
              transition={{ duration: 0.4 }}
              className="bg-card rounded-2xl p-8 sm:p-12 border border-border shadow-card text-center"
            >
              <Quote className="w-10 h-10 text-solar-gold/30 mx-auto mb-6" />
              <p className="text-lg sm:text-xl text-foreground leading-relaxed mb-8 italic">
                "{testimonials[current].text}"
              </p>
              <div className="flex justify-center gap-1 mb-4">
                {Array.from({ length: testimonials[current].rating }).map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-solar-gold fill-solar-gold" />
                ))}
              </div>
              <p className="font-display font-bold text-foreground">{testimonials[current].name}</p>
              <p className="text-sm text-muted-foreground">{testimonials[current].role}</p>
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          <div className="flex justify-center gap-4 mt-8">
            <button
              onClick={prev}
              className="w-12 h-12 rounded-full bg-secondary border border-border flex items-center justify-center hover:bg-muted transition-colors"
            >
              <ChevronLeft className="w-5 h-5 text-foreground" />
            </button>
            <div className="flex items-center gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                    i === current ? "bg-solar-gold w-8" : "bg-border"
                  }`}
                />
              ))}
            </div>
            <button
              onClick={next}
              className="w-12 h-12 rounded-full bg-secondary border border-border flex items-center justify-center hover:bg-muted transition-colors"
            >
              <ChevronRight className="w-5 h-5 text-foreground" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
