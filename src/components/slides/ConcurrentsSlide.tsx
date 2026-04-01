import { motion } from "framer-motion";
import SlideLayout from "../SlideLayout";
import { ShieldAlert } from "lucide-react";

const concurrents = [
  { acteur: "Indy", position: 1, dr: 73 },
  { acteur: "Culture-RH", position: 2, dr: 71 },
  { acteur: "N2F", position: 3, dr: 52 },
  { acteur: "Qonto", position: 4, dr: 78 },
  { acteur: "Jenji", position: 6, dr: 55 },
  { acteur: "Lucca", position: 7, dr: 71 },
  { acteur: "Sage", position: 9, dr: 88 },
];

export default function ConcurrentsSlide() {
  return (
    <SlideLayout bg="noir">
      <div className="flex flex-col justify-center h-full px-40">
        <div className="flex items-center gap-4 mb-6">
          <motion.div
            initial={{ opacity: 0, width: 0 }}
            animate={{ opacity: 1, width: 48 }}
            transition={{ duration: 0.4 }}
            className="h-[3px] bg-[#FF3366]"
          />
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.15 }}
            className="text-[#FF3366] text-[18px] font-black uppercase tracking-[0.3em]"
          >
            Le problème
          </motion.p>
        </div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-[56px] font-black mb-4 leading-tight"
        >
          Des concurrents{" "}
          <span className="paf-accent">hors de portée</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-[20px] text-[hsl(240,4%,65%)] mb-8"
        >
          SERP "logiciel note de frais" — Domain Rating des acteurs en place
        </motion.p>

        <div className="grid grid-cols-2 gap-6 items-start">
          {/* Table */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-[hsl(0,0%,9%)] border border-[hsl(0,0%,16%)] rounded-[20px] overflow-hidden"
          >
            <div className="grid grid-cols-[2fr_1fr_1fr] px-6 py-3 border-b border-[hsl(0,0%,16%)]">
              {["Acteur", "Position", "DR"].map((h, i) => (
                <p key={i} className="text-[13px] font-black uppercase tracking-[0.2em] text-[hsl(240,4%,45%)]">{h}</p>
              ))}
            </div>
            {concurrents.map((row, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 + i * 0.07 }}
                className={`grid grid-cols-[2fr_1fr_1fr] px-6 py-4 ${i < concurrents.length - 1 ? "border-b border-[hsl(0,0%,13%)]" : ""}`}
              >
                <p className="text-[18px] font-bold">{row.acteur}</p>
                <p className="text-[18px] text-[hsl(240,4%,65%)]">#{row.position}</p>
                <span className="text-[18px] font-black text-[#FF3366]">{row.dr}</span>
              </motion.div>
            ))}
          </motion.div>

          {/* Commentary */}
          <div className="flex flex-col gap-5">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.55 }}
              className="bg-[hsl(345,30%,7%)] border border-[hsl(345,40%,15%)] rounded-[16px] p-6"
            >
              <div className="flex items-start gap-4">
                <ShieldAlert className="w-6 h-6 text-[#FF3366] mt-1 flex-shrink-0" />
                <div>
                  <p className="text-[18px] font-black mb-2">Technote — DR ~0</p>
                  <p className="text-[17px] text-[hsl(240,4%,65%)] leading-relaxed">
                    Le score de difficulté Ahrefs (15/100) sous-estime la réalité. L'autorité de marque de ces acteurs rend la compétition frontale inaccessible à court et moyen terme.
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.7 }}
              className="bg-[hsl(0,0%,9%)] border border-[hsl(0,0%,16%)] rounded-[16px] p-6"
            >
              <p className="text-[18px] font-black mb-2 text-[hsl(38,92%,50%)]">Autre piège : l'intention</p>
              <p className="text-[17px] text-[hsl(240,4%,65%)] leading-relaxed">
                "note de frais" (7 700/mois) est <span className="text-white font-bold">purement informationnel</span> — les visiteurs cherchent à comprendre ce qu'est une NDF, pas à acheter un logiciel. Ce trafic ne convertirait pas.
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </SlideLayout>
  );
}
