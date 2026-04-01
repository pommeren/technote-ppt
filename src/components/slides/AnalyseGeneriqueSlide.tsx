import { motion } from "framer-motion";
import SlideLayout from "../SlideLayout";

const keywords = [
  { kw: "note de frais", volume: "7 700", diff: "3", traffic: "3 200", intention: "Informationnel" },
  { kw: "logiciel note de frais", volume: "450", diff: "15", traffic: "900", intention: "Commercial" },
  { kw: "application note de frais", volume: "400", diff: "1", traffic: "40", intention: "Commercial" },
  { kw: "gestion note de frais", volume: "250", diff: "5", traffic: "900", intention: "Commercial" },
  { kw: "solution note de frais", volume: "200", diff: "16", traffic: "350", intention: "Commercial" },
];

export default function AnalyseGeneriqueSlide() {
  return (
    <SlideLayout bg="noir">
      <div className="flex flex-col justify-center h-full px-40">
        <div className="flex items-center gap-4 mb-6">
          <motion.div
            initial={{ opacity: 0, width: 0 }}
            animate={{ opacity: 1, width: 48 }}
            transition={{ duration: 0.4 }}
            className="h-[3px] bg-[hsl(51,100%,50%)]"
          />
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.15 }}
            className="text-[hsl(51,100%,50%)] text-[18px] font-black uppercase tracking-[0.3em]"
          >
            Partie 01 — Recherche mots-clés
          </motion.p>
        </div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-[56px] font-black mb-4 leading-tight"
        >
          Les mots-clés{" "}
          <span className="paf-accent">génériques</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-[20px] text-[hsl(240,4%,65%)] mb-10"
        >
          Du plus large au plus commercial — volumes Ahrefs France/mois
        </motion.p>

        {/* Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-[hsl(0,0%,9%)] border border-[hsl(0,0%,16%)] rounded-[20px] overflow-hidden"
        >
          {/* Header */}
          <div className="grid grid-cols-[2fr_1fr_1fr_1fr_1.2fr] px-8 py-4 border-b border-[hsl(0,0%,16%)]">
            {["Mot-clé", "Volume/mois", "Difficulté", "Trafic potentiel", "Intention"].map((h, i) => (
              <p key={i} className="text-[14px] font-black uppercase tracking-[0.2em] text-[hsl(240,4%,45%)]">{h}</p>
            ))}
          </div>
          {/* Rows */}
          {keywords.map((row, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 + i * 0.08 }}
              className={`grid grid-cols-[2fr_1fr_1fr_1fr_1.2fr] px-8 py-5 ${i < keywords.length - 1 ? "border-b border-[hsl(0,0%,13%)]" : ""}`}
            >
              <p className="text-[19px] font-bold">{row.kw}</p>
              <p className="text-[19px] text-[hsl(51,100%,50%)] font-black">{row.volume}</p>
              <p className="text-[19px] text-[hsl(240,4%,65%)]">{row.diff}/100</p>
              <p className="text-[19px] text-[hsl(240,4%,65%)]">{row.traffic}</p>
              <span
                className={`text-[15px] font-bold px-3 py-1 rounded-full w-fit ${
                  row.intention === "Informationnel"
                    ? "bg-[hsl(38,92%,50%,0.15)] text-[hsl(38,92%,50%)]"
                    : "bg-[hsl(142,71%,45%,0.12)] text-[hsl(142,71%,45%)]"
                }`}
              >
                {row.intention}
              </span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </SlideLayout>
  );
}
