import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    q: "Solar panels ko kitni dafa clean karwana chahiye?",
    a: "Solar panels ko ideally mahine mein aik dafa clean karwana chahiye, aur maximum do mahine mein aik dafa. Is se panels ki efficiency aur energy production best rehti hai.",
  },
  {
    q: "Kya cleaning se panel ki efficiency sach mein improve hoti hai?",
    a: "Bilkul. Gailay panels 30% tak energy output kam kar dete hain. Regular professional cleaning se performance wapas peak par aa jati hai aur aapke energy bill ki bachat hoti hai.",
  },
  {
    q: "Kya cleaning ka process mere panels ke liye safe hai?",
    a: "Jee han. Hum purified aur deionized water use karte hain, jis mein koi harsh chemicals nahi hote. Hamare trained technicians manufacturer guidelines follow karte hain taake zero damage ho aur streak-free finish mile.",
  },
  {
    q: "Kya aap commercial aur industrial solar farms ke liye bhi services dete hain?",
    a: "Yes! Hum residential, commercial aur industrial installations sab ke liye services dete hain. Rooftop panels se lekar large-scale solar farms tak, humare paas har project ke liye equipment aur expertise maujood hai.",
  },
  {
    q: "Solar panel cleaning ki cost kya hoti hai?",
    a: "Pricing panels ki tadad, roof ki accessibility aur system size par depend karti hai. Hum free on-site quotes dete hain aur pricing bilkul transparent hai, koi hidden fees nahi.",
  },
  {
    q: "Kya aap insured aur certified hain?",
    a: "Jee han. Hum fully insured, bonded hain aur industry certifications rakhte hain. Hamari team regular safety training se guzarti hai aur tamam OSHA guidelines follow karti hai.",
  },
];

const FAQSection = () => {
  return (
    <section id="faq" className="py-12 bg-secondary/50">
      <div className="container mmx-auto max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-6 py-2.5 rounded-full bg-solar-gold/10 text-solar-gold text-sm font-semibold mb-4">
            FAQ
          </span>
          <h2 className="text-3xl sm:text-4xl font-poppins  font-semibold text-foreground mb-4">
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
                <AccordionTrigger className="text-left font-poppins text-foreground hover:no-underline">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground font-sans  leading-relaxed">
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
