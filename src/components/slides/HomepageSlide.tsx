import { motion } from "framer-motion";
import SlideLayout from "../SlideLayout";

const steps = [
  "Problème", "Solution", "Promesse", "Preuves", "Chiffres", "Simulateur", "Cas clients",
];

export default function HomepageSlide() {
  return (
    <SlideLayout bg="noir">
      <div className="flex flex-col items-start justify-center h-full px-32">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-[20px] font-black tracking-[0.3em] uppercase text-[hsl(var(--paf-jaune))] mb-6"
        >
          REFONTE 1
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="text-[72px] font-black leading-[1.1] mb-8"
        >
          La{" "}
          <span className="paf-marker paf-marker-light">
            homepage
            <motion.span
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="paf-marker-animated"
            />
          </span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-[24px] text-[hsl(var(--paf-gris-clair))] mb-10 max-w-[1000px]"
        >
          Une page qui raconte une histoire et qui convainc.
        </motion.p>

        <div className="flex items-center gap-3 mb-12 flex-wrap">
          {steps.map((s, i) => (
            <motion.div
              key={s}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 + i * 0.08 }}
              className="flex items-center gap-3"
            >
              <span className="bg-[hsl(var(--paf-card-dark))] border border-[hsl(var(--paf-card-border-dark))] text-white text-[20px] font-semibold px-5 py-2 rounded-full">
                {s}
              </span>
              {i < steps.length - 1 && <span className="text-[hsl(var(--paf-gris))] text-[20px]">→</span>}
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          className="text-[22px] text-[hsl(var(--paf-gris-clair))] leading-relaxed max-w-[1000px] space-y-4"
        >
          <p>
            Fluide, pensée pour convertir, optimisée SEO
            <br />
            avec une zone de contenu en bas de page pour se positionner
            <br />
            sur <span className="text-white font-semibold">"cool roof"</span>, <span className="text-white font-semibold">"peinture cool roof"</span>, <span className="text-white font-semibold">"cool roofing"</span>...
          </p>
          <p>
            C'est cette page qui remplace l'article de blog
            <br />
            comme porte d'entrée pour les <span className="text-[hsl(var(--paf-jaune))] font-bold">8 650 recherches/mois</span>.
          </p>
        </motion.div>
      </div>
    </SlideLayout>
  );
}
