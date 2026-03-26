import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import burgerHero from "@/assets/burger-hero.jpg";
import burgerPanz from "@/assets/burger-panz.jpg";
import comboFlatlay from "@/assets/combo-flatlay.jpg";

const slides = [
  { img: burgerHero, label: "DOBLE SMASH", sub: "Queso real derretido" },
  { img: burgerPanz, label: "PAN-Z", sub: "Panceta + barbacoa ahumada" },
];

const ProductShowcase = () => {
  return (
    <section className="relative">
      {slides.map((slide, i) => (
        <SlideBlock key={i} slide={slide} index={i} />
      ))}
    </section>
  );
};

const SlideBlock = ({ slide, index }: { slide: typeof slides[0]; index: number }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <div ref={ref} className="relative h-[70vh] md:h-screen overflow-hidden">
      <motion.img
        src={slide.img}
        alt={slide.label}
        className="absolute inset-0 w-full h-full object-cover"
        loading="lazy"
        initial={{ scale: 1.15 }}
        animate={isInView ? { scale: 1 } : {}}
        transition={{ duration: 1.5, ease: "easeOut" }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
      <motion.div
        className="absolute bottom-12 left-6 md:left-16 z-10"
        initial={{ opacity: 0, x: index % 2 === 0 ? -40 : 40 }}
        animate={isInView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.8, delay: 0.3 }}
      >
        <h2 className="text-5xl md:text-7xl font-heading text-gradient-cheese">{slide.label}</h2>
        <p className="text-lg md:text-xl text-foreground/80 font-body mt-2">{slide.sub}</p>
      </motion.div>
    </div>
  );
};

export default ProductShowcase;
