import { motion } from "framer-motion";
import { Sun, Building2, Wrench, Sparkles, ArrowRight } from "lucide-react";

const services = [
  {
    icon: Sun,
    title: "Solar Panel Cleaning",
    description: "Our flagship service. We use purified water and eco-friendly techniques to remove dirt, bird droppings, and debris — restoring up to 30% lost energy output.",
    features: ["Residential & Commercial", "Drone Inspection", "Performance Report"],
    highlight: true,
  },
  {
    icon: Building2,
    title: "Window & Building Cleaning",
    description: "Crystal-clear windows and spotless facades using professional-grade equipment. Safe rope-access techniques for high-rise buildings.",
    features: ["High-Rise Specialists", "Interior & Exterior", "Streak-Free Guarantee"],
    highlight: false,
  },
  {
    icon: Wrench,
    title: "Maintenance Packages",
    description: "Scheduled maintenance plans that keep your panels performing at peak efficiency year-round. Save money with bundled quarterly or bi-annual plans.",
    features: ["Quarterly Plans", "Priority Booking", "Discounted Rates"],
    highlight: false,
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const ServicesSection = () => {
  return (
    <section id="services" className="py-12 bg-background relative">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-6 py-2.5 rounded-full bg-solar-gold/10 text-solar-gold text-sm font-semibold mb-4">
            Our Services
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-poppins font-semibold text-foreground mb-4">
            Expert Cleaning <span className="text-gradient-gold">Solutions</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            From solar panels to skyscraper windows, we deliver spotless results with eco-friendly methods.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-3 gap-8"
        >
          {services.map((service, i) => (
            <motion.div
              key={i}
              variants={cardVariants}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
              className={`relative group rounded-2xl p-8 border transition-shadow duration-300 flex flex-col h-full ${
                service.highlight
                  ? "bg-card border-solar-gold/30 shadow-gold"
                  : "bg-card border-border shadow-card hover:shadow-card-hover"
              }`}
            >
              {service.highlight && (
                <span className="absolute -top-3 left-8 px-3 py-1 rounded-full bg-gold-gradient text-primary text-xs font-bold">
                  Most Popular
                </span>
              )}

              <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-6 ${
                service.highlight ? "bg-gold-gradient shadow-gold" : "bg-secondary"
              }`}>
                <service.icon className={`w-7 h-7 ${service.highlight ? "text-primary" : "text-solar-gold"}`} />
              </div>

              <h3 className="text-xl font-bold font-sans text-foreground mb-3">{service.title}</h3>
              <p className="text-muted-foreground mb-6 leading-relaxed text-base">{service.description}</p>

              <ul className="space-y-2 mb-6">
                {service.features.map((f, j) => (
                  <li key={j} className="flex items-center gap-2 mt-5  text-sm sm:text-base text-foreground/80">
                    <Sparkles className="w-4.5 h-4.5 text-solar-gold flex-shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>

              <button
                onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
                className="flex items-center gap-1.5 text-sm sm:text-base font-semibold text-solar-gold group-hover:gap-3 transition-all duration-300 mt-auto"
              >
                Learn More <ArrowRight className="w-5 h-5" />
              </button>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default ServicesSection;