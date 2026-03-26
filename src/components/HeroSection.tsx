import { motion } from "framer-motion";
import heroImg from "@/assets/burger-hero.jpg";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background image with zoom animation */}
      <motion.div
        className="absolute inset-0"
        initial={{ scale: 1.1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 8, ease: "easeOut" }}
      >
        <img
          src={heroImg}
          alt="Smash burger premium de TAZZU"
          className="w-full h-full object-cover"
          loading="eager"
        />
      </motion.div>

      {/* Dark overlay */}
      <div className="absolute inset-0 overlay-dark" />

      {/* Cheese glow effect */}
      <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <motion.p
          className="text-tazzu-cheese font-body text-sm md:text-base tracking-[0.3em] uppercase mb-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          Marcos Paz · Buenos Aires
        </motion.p>

        <motion.h1
          className="text-5xl md:text-7xl lg:text-8xl font-heading leading-[0.95] mb-6"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
        >
          SMASH BURGERS QUE TE{" "}
          <span className="text-gradient-cheese">ROMPEN LA CABEZA</span>
        </motion.h1>

        <motion.p
          className="text-lg md:text-xl text-muted-foreground mb-10 font-body"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
        >
          Jugosas. Derretidas. Hechas en el momento.
        </motion.p>

        <div className="flex flex-col sm:flex-row gap-3 justify-center items-center">
          <motion.a
            href="https://wa.me/5491121932002?text=Hola!%20Quiero%20pedir%20TAZZU"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-primary text-primary-foreground font-heading text-lg md:text-xl px-10 py-4 rounded-full btn-vibrate animate-pulse-glow transition-transform hover:scale-105"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.1, type: "spring" }}
          >
            PEDIR POR WHATSAPP
          </motion.a>

          <motion.a
            href="https://maps.app.goo.gl/YiYj5VA1j1Pum78A9"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-blue-600 text-white font-heading text-lg md:text-xl px-10 py-4 rounded-full border border-blue-500 shadow-[0_0_30px_rgba(59,130,246,0.35)] backdrop-blur-sm hover:bg-blue-500 hover:scale-[1.04] transition-all duration-300"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.2, type: "spring" }}
          >
            NUESTRO LOCAL
          </motion.a>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 1.5 }}
      >
        <div className="w-6 h-10 rounded-full border-2 border-foreground/30 flex justify-center pt-2">
          <div className="w-1.5 h-1.5 rounded-full bg-primary" />
        </div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
