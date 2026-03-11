import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    q: "How often should solar panels be cleaned?",
    a: "Solar panels should ideally be cleaned once a month, and at maximum once every two months to maintain optimal efficiency and energy production",
  },
  {
    q: "Will cleaning really improve my panel efficiency?",
    a: "Absolutely. Dirty panels can lose up to 30% of their energy output. Regular professional cleaning restores peak performance, saving you money on your energy bill.",
  },
  {
    q: "Is the cleaning process safe for my panels?",
    a: "Yes. We use purified, deionized water with no harsh chemicals. Our trained technicians follow manufacturer guidelines to ensure zero damage and a streak-free finish.",
  },
  {
    q: "Do you offer services for commercial and industrial solar farms?",
    a: "Yes! We service residential, commercial, and industrial installations. From rooftop panels to large-scale solar farms, we have the equipment and expertise for any project.",
  },
  {
    q: "How much does solar panel cleaning cost?",
    a: "Pricing depends on the number of panels, roof accessibility, and system size. We offer free on-site quotes and transparent pricing with no hidden fees.",
  },
  {
    q: "Are you insured and certified?",
    a: "Yes. We are fully insured, bonded, and hold industry certifications. Our team undergoes regular safety training and follows all OSHA guidelines.",
  },
];

const FAQSection = () => {
  return (
    <section id="faq" className="py-24 bg-secondary/50">
      <div className="container mx-auto max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-solar-gold/10 text-solar-gold text-sm font-semibold mb-4">
            FAQ
          </span>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-foreground mb-4">
            Frequently Asked <span className="text-gradient-gold">Questions</span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((faq, i) => (
              <AccordionItem
                key={i}
                value={`item-${i}`}
                className="bg-card rounded-xl border border-border px-6 shadow-card"
              >
                <AccordionTrigger className="text-left font-display font-semibold text-foreground hover:no-underline">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  {faq.a}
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
