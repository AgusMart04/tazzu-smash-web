import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

interface MenuItem {
  name: string;
  description: string;
  prices: { label: string; price: string }[];
  badge?: string;
}

const burgers: MenuItem[] = [
  {
    name: "CHIZZY",
    description: "Blend + cheddar",
    prices: [
      { label: "Simple", price: "$10.900" },
      { label: "Doble", price: "$15.700" },
      { label: "Triple", price: "$19.900" },
    ],
    badge: "+ ¡Agregale salsita cuarto de libra sin cargo!",
  },
  {
    name: "PAN-Z",
    description: "Blend + cheddar + panceta crocante + cebolla caramelizada + salsa barbacoa ahumada",
    prices: [
      { label: "Simple", price: "$13.700" },
      { label: "Doble", price: "$18.400" },
      { label: "Triple", price: "$21.900" },
    ],
  },
  {
    name: "BLUZZY",
    description: "Blend + cheddar + provoleta crocante + crema de roquefort + salsa bluzzy",
    prices: [
      { label: "Simple", price: "$13.700" },
      { label: "Doble", price: "$18.400" },
      { label: "Triple", price: "$21.900" },
    ],
  },
  {
    name: "BIG TAZZU",
    description: "Blend + cheddar + cebolla morada + lechuga + tomate + salsa big T",
    prices: [
      { label: "Simple", price: "$12.100" },
      { label: "Doble", price: "$16.900" },
      { label: "Triple", price: "$20.600" },
    ],
    badge: "+ ¡Agregale pepinillos sin cargo!",
  },
];

const crispy: MenuItem[] = [
  {
    name: "CHIZZY CRISPY",
    description: "Pollo crispy + cheddar",
    prices: [{ label: "", price: "$10.900" }],
  },
  {
    name: "BIG TAZZU CRISPY",
    description: "Pollo crispy + cheddar + lechuga + tomate + cebolla morada + salsa big T",
    prices: [{ label: "", price: "$12.200" }],
  },
  {
    name: "PAN-Z CRISPY",
    description: "Pollo crispy + cheddar + panceta + cebolla caramelizada + barbacoa ahumada",
    prices: [{ label: "", price: "$13.500" }],
  },
];

const tostaditos: MenuItem[] = [
  { name: "CHIZZY", description: "En pan tostado", prices: [{ label: "", price: "$3.200" }] },
  { name: "PAN-Z", description: "En pan tostado", prices: [{ label: "", price: "$5.900" }] },
  { name: "BIG TAZZU", description: "En pan tostado", prices: [{ label: "", price: "$4.500" }] },
  { name: "BLUZZY", description: "En pan tostado", prices: [{ label: "", price: "$5.900" }] },
];

const combos = [
  { num: 1, items: "2 chizzy simple + 1 papita + 1 lata", price: "$19.500" },
  { num: 2, items: "1 chizzy simple + 1 big tazzu simple + 1 pan-z simple + 1 papita + 1 lata", price: "$30.600" },
  { num: 3, items: "1 chizzy simple + 1 papita + 1 lata", price: "$12.600" },
  { num: 4, items: "1 chizzy simple + 1 papita + 1 lata + aros de cebolla + dip de salsa", price: "$16.600" },
  { num: 5, items: "Tiritas de pollo + dip de salsa + 1 lata", price: "$7.900" },
];

const MenuCard = ({ item, index }: { item: MenuItem; index: number }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      className="bg-card rounded-lg p-5 md:p-6 border border-border hover:border-primary/40 transition-all duration-300 hover:shadow-[var(--shadow-card-hover)] group bg-checkered"
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.1, duration: 0.5 }}
    >
      <h3 className="text-2xl md:text-3xl font-heading text-gradient-cheese mb-1">{item.name}</h3>
      <p className="text-muted-foreground font-body text-sm mb-4">{item.description}</p>
      {item.badge && (
        <p className="text-xs font-body bg-secondary/60 text-tazzu-cheese px-3 py-1.5 rounded-full inline-block mb-3">
          {item.badge}
        </p>
      )}
      <div className="space-y-1.5">
        {item.prices.map((p, i) => (
          <div key={i} className="flex justify-between items-center">
            <span className="text-foreground/70 font-body text-sm">{p.label}</span>
            <span className="font-heading text-lg text-primary">{p.price}</span>
          </div>
        ))}
      </div>
    </motion.div>
  );
};

const MenuSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="menu" className="py-20 md:py-32 px-4 md:px-8 max-w-7xl mx-auto">
      <motion.div
        ref={ref}
        className="text-center mb-16"
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
      >
        <p className="text-tazzu-cheese font-body text-sm tracking-[0.3em] uppercase mb-2">La Carta</p>
        <h2 className="text-5xl md:text-7xl font-heading">HAMBURGUESAS SMASHEADAS</h2>
        <p className="text-muted-foreground font-body mt-4 max-w-xl mx-auto">
          4 exquisitas hamburguesas hechas con dedicación. "Blend" es la mezcla de 3 cortes especiales de carne fresca. Todas incluyen porción de papas fritas con sazón de paprika. ¡Buen provecho!
        </p>
      </motion.div>

      {/* Smash Burgers */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-20">
        {burgers.map((item, i) => (
          <MenuCard key={item.name} item={item} index={i} />
        ))}
      </div>

      {/* Pollo Crispy */}
      <motion.div className="text-center mb-10" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
        <p className="text-tazzu-cheese font-body text-sm tracking-[0.3em] uppercase mb-2">Nueva Línea</p>
        <h2 className="text-4xl md:text-6xl font-heading">POLLO CRISPY</h2>
      </motion.div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-20">
        {crispy.map((item, i) => (
          <MenuCard key={item.name} item={item} index={i} />
        ))}
      </div>

      {/* Tostaditos */}
      <motion.div className="text-center mb-10" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
        <p className="text-tazzu-cheese font-body text-sm tracking-[0.3em] uppercase mb-2">Nueva Línea</p>
        <h2 className="text-4xl md:text-6xl font-heading">TOSTADITOS</h2>
      </motion.div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-20">
        {tostaditos.map((item, i) => (
          <MenuCard key={item.name + '-tost'} item={item} index={i} />
        ))}
      </div>

      {/* Combos */}
      <motion.div className="text-center mb-10" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
        <p className="text-tazzu-cheese font-body text-sm tracking-[0.3em] uppercase mb-2">Para compartir, o no :)</p>
        <h2 className="text-4xl md:text-6xl font-heading">COMBOS</h2>
      </motion.div>
      <div className="space-y-4 max-w-2xl mx-auto">
        {combos.map((combo, i) => (
          <motion.div
            key={combo.num}
            className="flex items-center gap-4 bg-card rounded-lg p-5 border border-border hover:border-primary/40 transition-all bg-checkered"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
          >
            <span className="text-3xl font-heading text-primary shrink-0">{combo.num}</span>
            <p className="text-foreground/80 font-body text-sm flex-1">{combo.items}</p>
            <span className="font-heading text-xl text-primary shrink-0">{combo.price}</span>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default MenuSection;
