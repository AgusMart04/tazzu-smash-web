import { motion } from "framer-motion";

const WhatsAppButton = () => {
  return (
    <motion.a
      href="https://wa.me/5491121932002?text=Hola!%20Quiero%20pedir%20TAZZU"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 w-14 h-14 md:w-16 md:h-16 rounded-full flex items-center justify-center shadow-lg transition-transform hover:scale-110"
      style={{ backgroundColor: '#25D366' }}
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ delay: 2, type: "spring" }}
      aria-label="Pedir por WhatsApp"
    >
      <svg viewBox="0 0 32 32" className="w-8 h-8 md:w-9 md:h-9 fill-current" style={{ color: '#fff' }}>
        <path d="M16.004 0h-.008C7.174 0 0 7.176 0 16c0 3.5 1.128 6.744 3.046 9.378L1.054 31.29l6.118-1.958A15.9 15.9 0 0016.004 32C24.826 32 32 24.822 32 16S24.826 0 16.004 0zm9.35 22.6c-.392 1.1-1.942 2.014-3.168 2.282-.84.178-1.936.32-5.628-1.21-4.722-1.958-7.76-6.74-7.994-7.052-.226-.312-1.892-2.52-1.892-4.808 0-2.288 1.198-3.412 1.624-3.878.392-.43 1.04-.624 1.66-.624.2 0 .38.01.54.018.466.02.7.048.508.048.392 0 .652.312 1.018 1.226l.03.074c.35.886.878 2.226.954 2.386.148.312.248.672.048.108-.194.412-.37.598-.67.938-.148.168-.312.374-.148.312.334.614 1.484 2.454 3.184 3.978 2.186 1.96 4.028 2.57 4.596 2.85.466.226.75.188 1.026-.116.282-.312 1.204-1.406 1.526-1.89.314-.478.636-.398 1.07-.236.44.166 2.78 1.312 3.256 1.55.478.236.794.358.912.554.114.198.114 1.134-.278 2.234z"/>
      </svg>
    </motion.a>
  );
};

export default WhatsAppButton;
