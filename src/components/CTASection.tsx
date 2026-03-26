import { motion } from "framer-motion";
import ctaBg from "@/assets/burger-fire-cta.jpg";

const CTASection = () => {
  return (
    <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden">
      <img
        src={ctaBg}
        alt="Burger con fuego"
        className="absolute inset-0 w-full h-full object-cover"
        loading="lazy"
      />
      <div className="absolute inset-0 overlay-dark" />

      <motion.div
        className="relative z-10 text-center px-4 max-w-3xl"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <h2 className="text-3xl md:text-5xl lg:text-6xl font-heading leading-tight mb-8">
          SI TODAVÍA NO PROBASTE TAZZU,{" "}
          <span className="text-gradient-cheese">NO SABÉS LO QUE ES UNA BURGER</span>
        </h2>
        <a
          href="https://wa.me/5491121932002?text=Hola!%20Quiero%20pedir%20TAZZU"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block bg-primary text-primary-foreground font-heading text-xl px-12 py-5 rounded-full btn-vibrate animate-pulse-glow transition-transform hover:scale-105"
        >
          PEDIR AHORA
        </a>
      </motion.div>
    </section>
  );
};

export default CTASection;
