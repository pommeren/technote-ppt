import { motion } from "framer-motion";
import SlideLayout from "../SlideLayout";

export default function TransitionSemantiqueSlide() {
  return (
    <SlideLayout bg="blanc">
      <div className="flex flex-col items-center justify-center h-full px-40">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-[hsl(51,100%,50%)] text-[20px] font-black uppercase tracking-[8px] mb-8"
        >
          Pilier Sémantique
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="text-[96px] font-black text-center"
        >
          <span className="paf-marker">
            L'état des lieux
            <motion.span
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="absolute bottom-[5%] -left-1 -right-1 h-[40%] bg-[hsl(51,100%,50%)] origin-left rounded-[4px] -z-10"
              style={{ transform: "rotate(-1deg)" }}
            />
          </span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-[hsl(220,9%,46%)] text-[28px] mt-10 text-center max-w-[1000px] leading-relaxed"
        >
          70+ mots-clés audités, classés par potentiel B2B
        </motion.p>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="text-[24px] mt-8 text-center max-w-[1000px] leading-relaxed"
        >
          Covalba est déjà positionné sur le marché cool roof. J'ai audité un panier de mots-clés au cœur de votre cible : les utilisateurs qui cherchent directement de la peinture réfléchissante ou une solution cool roof.
        </motion.p>
      </div>
    </SlideLayout>
  );
}
