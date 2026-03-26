import { motion } from "framer-motion";

const BrandingSection = () => {
  return (
    <section id="nosotros" className="py-24 md:py-36 bg-tazzu-blue relative overflow-hidden">
      {/* Checkered pattern overlay */}
      <div className="absolute inset-0 bg-checkered opacity-20" />

      <div className="relative z-10 text-center px-4 max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          {/* Stylized TAZZU logo text */}
          <div className="mb-8">
            <p className="text-foreground/60 font-body text-sm tracking-[0.3em] uppercase mb-2">— Tomi y Azu —</p>
            <h2 className="text-6xl md:text-8xl font-heading text-foreground">TAZZU</h2>
            <div className="flex justify-center gap-1 mt-3">
              <span className="text-tazzu-cheese text-2xl">💛</span>
              <span className="text-tazzu-cheese text-2xl">💛</span>
              <span className="text-tazzu-cheese text-2xl">💛</span>
            </div>
          </div>

          <p className="text-xl md:text-2xl text-foreground/80 font-body leading-relaxed">
            Hecho en <span className="text-primary font-semibold">Marcos Paz</span> para gente real.
          </p>
          <p className="text-muted-foreground font-body mt-4">
            Hamburguesas smasheadas con blend de 3 cortes especiales de carne fresca que producimos todos los días.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default BrandingSection;
