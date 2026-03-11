import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sun, Menu, X, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const scrollTo = (href: string) => {
    setIsOpen(false);
    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className=" top-0 left-0 right-0 z-50 bg-glass border-b border-border"
    >
      <div className="container mx-auto flex items-center justify-between py-4 px-4 sm:px-6 lg:px-8">
        <img
          onClick={() => scrollTo("#home")}
          className="w-auto h-12 object-contain"
          src="/solar-logo.svg"
          alt="solar-logo"
        />
        {/* Desktop Navigation */}
        <div className="hidden lg:flex flex-1 justify-center items-center gap-12 pl-12">
          {navLinks.map((link) => (
            <button
              key={link.href}
              onClick={() => scrollTo(link.href)}
              className="text-base font-medium hover:text-foreground transition-colors relative group"
            >
              {link.label}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-solar-gold group-hover:w-full transition-all duration-300" />
            </button>
          ))}
        </div>

        {/* Desktop Contact */}
        <div className="hidden lg:flex items-center gap-3 shrink-0">
          <a
            href="tel:+923094562766"
            className="border border-gray-500 rounded flex items-center gap-2 text-sm font-medium hover:rounded-none transition-colors px-3 py-2"
          >
            <Phone className="w-4 h-4" />
            +92 309 4562766
          </a>
          <Button
            onClick={() => scrollTo("#contact")}
            className="bg-gold-gradient text-primary font-semibold shadow-gold hover:opacity-90 transition-opacity"
          >
            Get Free Quote
          </Button>
        </div>

        {/* Mobile toggle */}
        <button onClick={() => setIsOpen(!isOpen)} className="lg:hidden p-2">
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-card border-t border-border overflow-hidden"
          >
            <div className="px-4 sm:px-6 py-4 flex flex-col gap-3">
              {navLinks.map((link) => (
                <button
                  key={link.href}
                  onClick={() => scrollTo(link.href)}
                  className="text-left py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
                >
                  {link.label}
                </button>
              ))}
              {/* Responsive button */}
              <Button
                onClick={() => scrollTo("#contact")}
                className="bg-gold-gradient text-primary font-semibold shadow-gold mt-2 w-full whitespace-normal h-auto py-3 px-4 text-sm sm:text-base"
              >
                Get Free Quote
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;
