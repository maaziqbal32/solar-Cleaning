import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Fatima Ahmed",
    role: "Homeowner, Model Town Lahore",
    text: "Jab Cleaning Hub ne hamare panels clean kiye to hamara energy bill 25% tak kam ho gaya! Bohat professional the, time par aaye, aur kaafi detail se kaam kiya. Main bohat recommend karti hoon.",
    rating: 5,
  },
  {
    name: "Ali Raza",
    role: "Property Manager, Wapda Town Lahore",
    text: "Hum 40 se zyada commercial buildings manage karte hain aur Cleaning Hub hi hamare saare panels ki cleaning karti hai. Unke maintenance plans se har saal hazaron ki bachat hoti hai.",
    rating: 5,
  },
  {
    name: "Sana Malik",
    role: "Solar Farm Owner, College Road Lahore",
    text: "Humari industrial solar farm ki efficiency 32% tak barh gayi unke deep-clean service ke baad. Drone inspection report to bonus tha, bohat aala.",
    rating: 5,
  },
  {
    name: "Omar Khan",
    role: "Residential Client, DHA Lahore",
    text: "Pehle aur baad ka farq dekh kar hairat reh gayi. Mere panels bilkul naye lag rahe the. Unhone windows bhi clean kiye, bilkul saaf!",
    rating: 5,
  },
];

const TestimonialsSection = () => {
  const [current, setCurrent] = useState(0);

  const next = () => setCurrent((p) => (p + 1) % testimonials.length);
  const prev = () => setCurrent((p) => (p - 1 + testimonials.length) % testimonials.length);

  return (
    <section id="testimonials" className="py-12 bg-background">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-6 py-2.5 rounded-full bg-solar-gold/10 text-solar-gold text-sm font-semibold mb-4">
            Testimonials
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-poppins font-semibold text-foreground mb-4">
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
