import { motion } from "framer-motion";

const reviews = [
  { name: "Martín G.", text: "La mejor smash de zona oeste, lejos. La Chizzy con doble es un viaje de ida.", rating: 5 },
  { name: "Camila R.", text: "Pedimos el combo 2 para dos y nos sobró comida. Calidad increíble.", rating: 5 },
  { name: "Facundo L.", text: "La Pan-Z es adictiva. La panceta crocante con la barbacoa... no tiene competencia.", rating: 5 },
  { name: "Valentina S.", text: "Primera vez que pruebo y ya soy fan. El blend se nota que es fresco de verdad.", rating: 5 },
];

const ReviewsSection = () => {
  return (
    <section className="py-20 md:py-32 px-4 md:px-8 relative bg-checkered">
      <div className="max-w-6xl mx-auto">
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-6xl font-heading">ESTRELLAS DE LA CASA</h2>
          <p className="text-muted-foreground mt-2 font-body">
            +100 reseñas reales en Google. Esto es lo que el barrio elige.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {reviews.map((r, i) => (
            <motion.div
              key={i}
              className="bg-card/80 backdrop-blur-sm rounded-lg p-6 border border-border"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <div className="flex gap-1 mb-3">
                {Array.from({ length: r.rating }).map((_, j) => (
                  <span key={j}>⭐</span>
                ))}
              </div>
              <p className="text-foreground/90 font-body mb-4 italic">"{r.text}"</p>
              <p className="text-primary font-heading text-sm">{r.name}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ReviewsSection;
