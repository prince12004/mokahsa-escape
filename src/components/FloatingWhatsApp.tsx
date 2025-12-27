import { MessageCircle } from "lucide-react";
import { motion } from "framer-motion";
import whatsappImg from "../assets/whatsapp.png"; // adjust path based on your folder structure

const WHATSAPP_NUMBER = "918178054145"; // Replace with actual number
const WHATSAPP_MESSAGE = encodeURIComponent(
  "Hello! I would like to book Moksha Farmvilla."
);

const FloatingWhatsApp = () => {
  return (
    <motion.a
      href={`https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 2, type: "spring", stiffness: 200 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      className="fixed bottom-10 right-6  flex items-center gap-3"
    >
      <img src={whatsappImg} alt="Book on WhatsApp" className="w-15 h-14" />
    </motion.a>
  );
};

export default FloatingWhatsApp;
