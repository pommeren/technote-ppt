import { motion } from "framer-motion";

export default function TransitionSemantiqueSection() {
  return (
    <section id="semantique" className="py-24 px-6 bg-paf-blanc">
      <div className="max-w-4xl mx-auto text-center">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-paf-jaune text-sm font-bold uppercase tracking-[3px] mb-4"
        >
          Pilier Sémantique
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-5xl font-black text-paf-noir mb-6"
        >
          <span className="relative inline-block">
            L'état des lieux
            <span className="absolute bottom-1 left-0 w-full h-[6px] bg-paf-jaune" />
          </span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-paf-gris text-lg mb-6"
        >
          70+ mots-clés audités, classés par potentiel B2B
        </motion.p>
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="text-paf-noir text-base leading-relaxed max-w-2xl mx-auto"
        >
          Covalba est déjà positionné sur le marché cool roof et dispose d'un cocon sémantique développé. J'ai audité un panier de mots-clés au cœur de votre cible : les utilisateurs qui cherchent directement de la peinture réfléchissante ou une solution cool roof.
        </motion.p>
      </div>
    </section>
  );
}
