import { motion } from "framer-motion";
import { Send, Phone, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";

const whatsappLink =
  "https://wa.me/923094562766?text=Hello,%20I%20would%20like%20to%20request%20a%20quote%20for%20solar%20panel%20cleaning%20services.";

const ContactSection = () => {
  return (
    <section id="contact" className="py-12 bg-background">
      <div className="container mx-auto">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-6 py-2.5 rounded-full bg-solar-gold/10 text-solar-gold text-sm font-semibold mb-4">
            Contact Us
          </span>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-poppins font-semibold text-foreground mb-4">
            Get Your <span className="text-gradient-gold">Free Quote</span>
          </h2>

          <p className="text-muted-foreground max-w-xl mx-auto text-lg">
            Need professional solar panel or window cleaning? Contact us
            instantly on WhatsApp and get your quote within minutes.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-6 md:gap-8 lg:gap-12 max-w-5xl mx-auto">
          {/* WhatsApp Quote Section */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-card rounded-2xl border border-border p-6 sm:p-8 md:p-10 shadow-card flex flex-col justify-center"
          >
            <h3 className="text-xl sm:text-2xl font-poppins font-semibold mb-3 sm:mb-4">
              Request a Quote on WhatsApp
            </h3>

            <p className="text-sm sm:text-base text-muted-foreground mb-5 sm:mb-6">
              Click the button below to instantly connect with our team on
              WhatsApp. Share your location and details, and we will provide a
              quick quote.
            </p>

            <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
              <Button
                size="lg"
                className="w-full bg-gold-gradient text-primary font-bold shadow-gold hover:opacity-90 text-sm sm:text-base py-3 sm:py-4"
              >
                <Send className="w-4 h-4 mr-2 shrink-0" />
                <span className="whitespace-normal text-left">
                  Request Free Quote on WhatsApp
                </span>
              </Button>
            </a>

            <div className="mt-6 sm:mt-8 space-y-3 sm:space-y-4">
              <div className="flex items-center gap-3 sm:gap-4">
                <Phone className="text-solar-gold w-5 h-5 sm:w-6 sm:h-6 shrink-0" />
                <span className="text-sm sm:text-base text-foreground font-medium break-all">
                  +92 309 4562766
                </span>
              </div>

              <div className="flex items-center gap-3 sm:gap-4">
                <Mail className="text-solar-gold w-5 h-5 sm:w-6 sm:h-6 shrink-0" />
                <span className="text-sm sm:text-base text-foreground font-medium break-all">
                  hello@cleaninghub.com
                </span>
              </div>
            </div>
          </motion.div>

          {/* Map Section */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-2xl overflow-hidden border border-border shadow-card h-full"
          >
            <iframe
              title="Business Location"
              src="https://www.google.com/maps?q=lahore&output=embed"
              width="100%"
              height="100%"
              className="min-h-[300px] sm:min-h-[350px] md:min-h-[400px] lg:min-h-[420px] w-full"
              style={{ border: 0 }}
              loading="lazy"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
