import { motion } from "framer-motion";
import { Award, Users, Calendar, Leaf } from "lucide-react";
import beforeAfterImage from "@/assets/before-after.jpg";

const stats = [
  { icon: Users, value: "2,000+", label: "Happy Clients" },
  { icon: Calendar, value: "10+", label: "Years Experience" },
  { icon: Award, value: "100%", label: "Satisfaction Rate" },
  { icon: Leaf, value: "Eco", label: "Certified Green" },
];

const AboutSection = () => {
  return (
    <section id="about" className="py-12 bg-secondary/50 overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-14 items-center">

          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="rounded-2xl overflow-hidden shadow-card-hover">
              <img
                src={beforeAfterImage}
                alt="Before and after solar panel cleaning comparison"
                className="w-full h-auto object-cover"
              />
            </div>

            {/* Floating card */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute bottom-4 right-4 bg-card rounded-xl px-5 py-3 shadow-card border border-border"
            >
              <p className="text-2xl font-display font-bold text-gradient-gold">
                +30%
              </p>
              <p className="text-xs text-muted-foreground">
                Energy Output Restored
              </p>
            </motion.div>
          </motion.div>

          {/* Text Side */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-6 py-2.5 rounded-full bg-solar-gold/10 text-solar-gold text-sm font-semibold mb-4">
              About Cleaning Hub
            </span>

            <h2 className="text-3xl sm:text-4xl  font-bold text-foreground mb-6 font-poppins">
              Committed to <span className="text-gradient-gold">Clean Energy</span>
            </h2>

            <p className="text-muted-foreground text-lg leading-relaxed mb-4">
              Cleaning Hub provides professional cleaning services
              designed to maximize cleanliness and maintain the condition of
              your property.
            </p>

            <p className="text-muted-foreground leading-relaxed mb-10">
              Using purified water technology and eco-friendly cleaning
              solutions, we ensure your panels stay spotless without harming
              the environment. Our team delivers reliable, safe, and
              professional cleaning services for homes and businesses.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-5">
              {stats.map((stat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  whileHover={{ scale: 1.05 }}
                  className="text-center p-5 rounded-xl bg-card border border-border shadow-card hover:shadow-card-hover transition-all"
                >
                  <stat.icon className="w-5 h-5 text-solar-gold mx-auto mb-2" />
                  <p className="text-xl font-display font-bold text-foreground">
                    {stat.value}
                  </p>
                  <p className="text-sm whitespace-nowrap text-muted-foreground">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default AboutSection;