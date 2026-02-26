import { motion } from "framer-motion";
import SlideLayout from "../SlideLayout";

const villes = [
  "Roissy · Logistique", "Dunkerque · Sidérurgie",
  "Toulouse · Aéronautique", "Fos-sur-Mer · Sidérurgie",
  "Lyon · Chimie", "Sochaux · Automobile",
  "Grenoble · Semi-conducteurs", "Cognac · Agroalimentaire",
];

export default function PagesVillesSlide() {
  return (
    <SlideLayout bg="blanc">
      <div className="flex flex-col items-start justify-center h-full px-32">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-[20px] font-black tracking-[0.3em] uppercase text-[hsl(var(--paf-jaune))] mb-6"
        >
          REFONTE 4
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="text-[72px] font-black leading-[1.1] mb-8"
        >
          <span className="paf-marker">
            200+
            <motion.span
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="paf-marker-animated"
            />
          </span>{" "}
          pages locales.
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-[22px] text-[hsl(var(--paf-gris))] mb-10 max-w-[900px] leading-relaxed"
        >
          Un template cool roof + ville/département
          <br />
          déployé sur toute la France.
          <br /><br />
          Chaque page cible une zone industrielle précise
          <br />
          avec le bon secteur d'activité local.
          <br />
          Même logique : une histoire adaptée au contexte local.
        </motion.p>

        <div className="flex flex-wrap gap-3 mb-6 max-w-[1000px]">
          {villes.map((v, i) => (
            <motion.span
              key={v}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.6 + i * 0.06 }}
              className="bg-[#F5F5F5] text-[hsl(var(--paf-noir))] text-[18px] font-semibold px-5 py-2.5 rounded-full"
            >
              {v}
            </motion.span>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1 }}
          className="text-[18px] text-[hsl(var(--paf-gris))] mb-10"
        >
          13 régions · ~60 départements · 200+ villes
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.3 }}
          className="border-l-4 border-[hsl(var(--paf-jaune))] bg-[hsl(var(--paf-callout))] px-8 py-6 rounded-r-xl max-w-[900px]"
        >
          <p className="text-[20px] leading-relaxed">
            💡 <strong>260+ pages générées par IA</strong>, développées hors WordPress
            <br />
            pour réduire les coûts d'intégration. KD quasi nul sur ces requêtes.
            <br />
            Nantes "cool roof" = <strong>KD 0</strong>. Il suffit de créer la page.
          </p>
        </motion.div>
      </div>
    </SlideLayout>
  );
}
