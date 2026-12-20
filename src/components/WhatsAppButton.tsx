import { MessageCircle } from "lucide-react";

const WhatsAppButton = () => {
  return (
    <a
      href="https://wa.me/919119083868?text=Hi%2C%20I%20came%20from%20your%20website%20and%20I%E2%80%99m%20interested%20in%20installing%20solar%20panels.%20Please%20share%20pricing%20and%20details."
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-emerald flex items-center justify-center shadow-level-3 hover:scale-110 transition-transform duration-200"
      aria-label="Chat on WhatsApp"
    >
      <MessageCircle className="w-6 h-6 text-emerald-foreground" />
    </a>
  );
};

export default WhatsAppButton;
