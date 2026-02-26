import { motion } from "framer-motion";

export default function TransitionAutoriteSection() {
  return (
    <section id="autorite" className="py-24 px-6 bg-paf-blanc">
      <div className="max-w-4xl mx-auto text-center">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-paf-jaune text-sm font-bold uppercase tracking-[3px] mb-4"
        >
          Pilier Autorité
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-3xl md:text-5xl font-black text-paf-noir mb-6"
        >
          Le poids des{" "}
          <span className="relative inline-block">
            liens
            <span className="absolute bottom-1 left-0 w-full h-[6px] bg-paf-jaune" />
          </span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="text-paf-gris text-lg"
        >
          1 lien = 1 vote de confiance. Mais certains votes pèsent 100x plus que d'autres.
        </motion.p>
      </div>
    </section>
  );
}
