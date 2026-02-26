import { motion } from "framer-motion";
import SlideLayout from "../SlideLayout";

const secteurs = ["Industriel", "Tertiaire", "Logistique", "Agricole", "ERP"];
const toitures = ["Bac acier", "Toiture plate", "Fibrociment", "Membrane", "Tuiles"];

export default function PagesProduitsSlide() {
  return (
    <SlideLayout bg="blanc">
      <div className="flex flex-col items-start justify-center h-full px-32">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-[20px] font-black tracking-[0.3em] uppercase text-[hsl(var(--paf-jaune))] mb-6"
        >
          REFONTE 2
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="text-[72px] font-black leading-[1.1] mb-8"
        >
          Pages Produits &{" "}
          <span className="paf-marker">
            Industries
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
          className="text-[22px] text-[hsl(var(--paf-gris))] mb-12 max-w-[900px] leading-relaxed"
        >
          Chaque page raconte une histoire adaptée à son persona.
          <br />
          Un responsable de site logistique n'a pas les mêmes problèmes
          <br />
          qu'un directeur d'hypermarché. Le discours change, le SEO aussi.
        </motion.p>

        <div className="space-y-6 mb-12 w-full max-w-[1000px]">
          <div>
            <p className="text-[18px] font-bold mb-3 text-[hsl(var(--paf-gris))]">Secteurs :</p>
            <div className="flex flex-wrap gap-3">
              {secteurs.map((s, i) => (
                <motion.span
                  key={s}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.5 + i * 0.06 }}
                  className="bg-[#F5F5F5] text-[hsl(var(--paf-noir))] text-[20px] font-semibold px-6 py-3 rounded-full"
                >
                  {s}
                </motion.span>
              ))}
            </div>
          </div>
          <div>
            <p className="text-[18px] font-bold mb-3 text-[hsl(var(--paf-gris))]">Types de toiture :</p>
            <div className="flex flex-wrap gap-3">
              {toitures.map((s, i) => (
                <motion.span
                  key={s}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.8 + i * 0.06 }}
                  className="bg-[#F5F5F5] text-[hsl(var(--paf-noir))] text-[20px] font-semibold px-6 py-3 rounded-full"
                >
                  {s}
                </motion.span>
              ))}
            </div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2 }}
          className="border-l-4 border-[hsl(var(--paf-jaune))] bg-[hsl(var(--paf-callout))] px-8 py-6 rounded-r-xl max-w-[900px]"
        >
          <p className="text-[22px] leading-relaxed">
            💡 <strong>10 pages dédiées</strong>, chacune optimisée SEO pour son mot-clé,
            <br />
            chacune pensée pour convaincre son audience spécifique.
          </p>
        </motion.div>
      </div>
    </SlideLayout>
  );
}
