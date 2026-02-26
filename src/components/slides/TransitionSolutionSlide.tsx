import { motion } from "framer-motion";
import SlideLayout from "../SlideLayout";

export default function TransitionSolutionSlide() {
  return (
    <SlideLayout bg="blanc">
      <div className="flex flex-col items-center justify-center h-full px-40">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-[22px] font-black tracking-[0.3em] uppercase text-[hsl(var(--paf-jaune))] mb-8"
        >
          LA SOLUTION
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-[72px] font-black text-center leading-[1.1] mb-10"
        >
          Refondre le site.
          <br />
          Chaque page ={" "}
          <span className="paf-marker">
            un objectif
            <motion.span
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="paf-marker-animated"
            />
          </span>
          .
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="text-[24px] text-[hsl(var(--paf-gris))] text-center max-w-[900px] leading-relaxed mb-14"
        >
          Un site qui convertit mieux. Un site qui raconte une histoire.
          <br />
          Plus de page blog pour tout. Chaque type de recherche
          <br />
          atterrit sur une page pensée pour convertir.
        </motion.p>

        <motion.a
          href="https://covalba-propal.vercel.app/"
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1 }}
          className="bg-[hsl(var(--paf-jaune))] text-[hsl(var(--paf-noir))] font-black text-[24px] px-12 py-5 rounded-[14px] hover:bg-[hsl(var(--paf-noir))] hover:text-[hsl(var(--paf-jaune))] border-[3px] border-[hsl(var(--paf-jaune))] transition-colors"
        >
          Voir la pré-maquette de la home →
        </motion.a>
      </div>
    </SlideLayout>
  );
}
