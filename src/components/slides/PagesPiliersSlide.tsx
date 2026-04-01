import { motion } from "framer-motion";
import SlideLayout from "../SlideLayout";

const theme1 = [
  { kw: "logiciel note de frais", volume: "450", diff: "🟢 15" },
  { kw: "application note de frais", volume: "400", diff: "🟢 1" },
  { kw: "gestion note de frais", volume: "250", diff: "🟢 5" },
  { kw: "solution note de frais", volume: "200", diff: "🟡 16" },
];

const theme2 = [
  "note de frais audiovisuel",
  "note de frais tournage",
  "logiciel note de frais cinéma",
  "gestion note de frais intermittent",
  "application note de frais tournage",
];

export default function PagesPiliersSlide() {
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
            Niveau 01
          </motion.p>
        </div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-[56px] font-black mb-10 leading-tight"
        >
          Pages{" "}
          <span className="paf-accent">piliers</span>
        </motion.h2>

        <div className="grid grid-cols-2 gap-8">
          {/* Thème 1 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 }}
          >
            <p className="text-[16px] font-black uppercase tracking-[0.2em] text-[hsl(51,100%,50%)] mb-4">
              Thème 1 — Généraliste
            </p>
            <div className="bg-[hsl(0,0%,9%)] border border-[hsl(0,0%,16%)] rounded-[16px] overflow-hidden">
              <div className="grid grid-cols-[2fr_1fr_1fr] px-5 py-3 border-b border-[hsl(0,0%,15%)]">
                {["Mot-clé", "Volume", "Diff."].map((h, i) => (
                  <p key={i} className="text-[13px] font-black uppercase tracking-widest text-[hsl(240,4%,40%)]">{h}</p>
                ))}
              </div>
              {theme1.map((row, i) => (
                <div
                  key={i}
                  className={`grid grid-cols-[2fr_1fr_1fr] px-5 py-4 ${i < theme1.length - 1 ? "border-b border-[hsl(0,0%,13%)]" : ""}`}
                >
                  <p className="text-[17px] font-medium">{row.kw}</p>
                  <p className="text-[17px] text-[hsl(51,100%,50%)] font-bold">{row.volume}</p>
                  <p className="text-[17px] text-[hsl(240,4%,65%)]">{row.diff}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Thème 2 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <p className="text-[16px] font-black uppercase tracking-[0.2em] text-[hsl(142,71%,45%)] mb-4">
              Thème 2 — Niche audiovisuel
            </p>
            <div className="bg-[hsl(0,0%,9%)] border border-[hsl(0,0%,16%)] rounded-[16px] overflow-hidden">
              <div className="grid grid-cols-[2fr_1fr] px-5 py-3 border-b border-[hsl(0,0%,15%)]">
                {["Mot-clé", "Statut"].map((h, i) => (
                  <p key={i} className="text-[13px] font-black uppercase tracking-widest text-[hsl(240,4%,40%)]">{h}</p>
                ))}
              </div>
              {theme2.map((kw, i) => (
                <div
                  key={i}
                  className={`grid grid-cols-[2fr_1fr] px-5 py-4 ${i < theme2.length - 1 ? "border-b border-[hsl(0,0%,13%)]" : ""}`}
                >
                  <p className="text-[17px] font-medium">{kw}</p>
                  <span className="text-[14px] font-bold text-[hsl(142,71%,45%)] bg-[hsl(142,71%,45%,0.1)] px-3 py-1 rounded-full w-fit">
                    Terrain vierge
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </SlideLayout>
  );
}
