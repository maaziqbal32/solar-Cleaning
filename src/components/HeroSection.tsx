import { motion } from "framer-motion";
import { ArrowRight, Shield, Leaf, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-solar.jpg";

const badges = [
  { icon: Shield, text: "Insured & Certified" },
  { icon: Leaf, text: "Eco-Friendly" },
  { icon: Zap, text: "30% More Efficiency" },
];

const HeroSection = () => {
  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img src={heroImage} alt="Professional solar panel cleaning service" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-hero-gradient opacity-80" />
        <div className="absolute inset-0 bg-gradient-to-t from-background/30 to-transparent" />
      </div>

      <div className="container mx-auto relative z-10 pt-24 pb-16">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-solar-gold/20 border border-solar-gold/30 mb-6"
          >
            <span className="w-2 h-2 rounded-full bg-solar-gold animate-pulse-glow" />
            <span className="text-sm font-medium text-solar-gold-light">#1 Solar Panel Cleaning Experts</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="text-4xl sm:text-5xl lg:text-7xl font-display font-semibold leading-tight mb-6"
          >
            <span className="text-primary-foreground font-poppins">Maximize Your</span>
            <br />
            <span className="text-gradient-gold font-sans">Solar Investment</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="text-lg sm:text-xl text-white max-w-xl mb-8 font-body "
          >
            Professional solar panel, window & building cleaning services that boost energy output by up to 30%. Trusted by 2,000+ clients nationwide.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="flex flex-col sm:flex-row gap-4 mb-12"
          >
            <Button
              size="lg"
              onClick={() => scrollTo("#contact")}
              className="bg-gold-gradient text-primary font-poppins font-bold text-lg shadow-gold hover:opacity-90 transition-opacity px-8"
            >
              Book Now <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => scrollTo("#services")}
              className="bg-transparent text-primary-foreground hover:bg-primary-foreground/10 font-poppins font-semibold text-lg px-8"
            >
              Our Services
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.9 }}
            className="flex flex-wrap gap-4"
          >
            {badges.map((badge, i) => (
              <div
                key={i}
                className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary-foreground/10 backdrop-blur-sm border border-primary-foreground/10"
              >
                <badge.icon className="w-4 h-4 text-solar-gold" />
                <span className="text-sm font-medium text-primary-foreground/90">{badge.text}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Animated floating elements */}
      <motion.div
        animate={{ y: [0, -15, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-20 right-10 lg:right-32 w-20 h-20 rounded-2xl bg-solar-gold/20 backdrop-blur-md border border-solar-gold/20 hidden lg:flex items-center justify-center"
      >
        <Zap className="w-8 h-8 text-solar-gold" />
      </motion.div>
    </section>
  );
};

export default HeroSection;
