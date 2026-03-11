import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";

const WHATSAPP_URL = "https://wa.me/1234567890?text=Hello%2C%20I%20would%20like%20to%20request%20a%20quote%20for%20solar%20panel%20cleaning%20services.";

const WhatsAppButton = () => {
  return (
    <motion.a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1.5, type: "spring", stiffness: 200 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-[#25D366] flex items-center justify-center shadow-lg hover:shadow-xl transition-shadow cursor-pointer"
      aria-label="Contact us on WhatsApp"
    >
      <img className="w-10 h-10" src="/whatsapp.png" alt="whatsapp"  />
      <motion.span
        animate={{ scale: [1, 1.4, 1] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute inset-0 rounded-full bg-[#25D366]/30"
      />
    </motion.a>
  );
};

export const WHATSAPP_LINK = WHATSAPP_URL;

export default WhatsAppButton;