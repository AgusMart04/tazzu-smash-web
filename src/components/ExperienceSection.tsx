import { motion } from "framer-motion";
import tazzu1 from "@/assets/tazzu.burgers-20260325-0009.jpg";
import burgerProduction from "@/assets/burger-production.jpg";
import tazzu3 from "@/assets/tazzu.burgers-20260325-0011.jpg";
import tazzu6 from "@/assets/tazzu.burgers-20260325-0006.jpg";

const images = [
  { src: tazzu1, alt: "Combo TAZZU", rotate: -3 },
  { src: burgerProduction, alt: "Smash burger", rotate: 2 },
  { src: tazzu3, alt: "Producción TAZZU", rotate: -2 },
  { src: tazzu6, alt: "Pan-Z burger", rotate: 3 },
];

const ExperienceSection = () => {
  return (
    <section className="py-20 md:py-32 px-4 overflow-hidden">
      <motion.div
        className="text-center mb-16"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <h2 className="text-4xl md:text-6xl font-heading mb-4">EXPERIENCIA TAZZU</h2>
        <p className="text-xl md:text-2xl text-muted-foreground font-body italic">
          "Esto no es solo una burger, es un plan."
        </p>
      </motion.div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-5 max-w-6xl mx-auto">
        {images.map((img, i) => (
          <motion.div
            key={i}
            className="relative aspect-[3/4] rounded-lg overflow-hidden group"
            style={{ rotate: `${img.rotate}deg` }}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.15, duration: 0.6 }}
            whileHover={{ scale: 1.05, rotate: 0 }}
          >
            <img
              src={img.src}
              alt={img.alt}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent" />
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default ExperienceSection;
