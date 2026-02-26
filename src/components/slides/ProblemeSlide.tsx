import { motion } from "framer-motion";
import { AlertCircle } from "lucide-react";
import SlideLayout from "../SlideLayout";

const pills = [
  { label: "cool roof", vol: "1 900/mois", color: "#FF3366", pos: "Absent" },
  { label: "peinture cool roof", vol: "480/mois", color: "#F59E0B", pos: "P13" },
  { label: "cool roofing", vol: "720/mois", color: "#F59E0B", pos: "P25" },
  { label: "cool roof prix", vol: "170/mois", color: "#22C55E", pos: "P1 FS !" },
  { label: "cool roof avis", vol: "140/mois", color: "#22C55E", pos: "P2" },
  { label: "cool roof bât. industriel", vol: "70/mois", color: "#FF3366", pos: "Absent" },
  { label: "cool roof bac acier", vol: "50/mois", color: "#F59E0B", pos: "P16" },
  { label: "cool roof lyon", vol: "50/mois", color: "#FF3366", pos: "P89" },
];

export default function ProblemeSlide() {
  return (
    <SlideLayout bg="noir">
      <div className="flex h-full px-32">
        {/* Left: Central card */}
        <div className="flex-1 flex flex-col justify-center pr-12">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-[64px] font-black mb-10"
          >
            Le{" "}
            <span className="paf-accent">problème</span>{" "}
            central
          </motion.h2>

          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="bg-[hsl(0,0%,9%)] border-[3px] border-[#FF3366] rounded-[20px] p-8"
          >
            <p className="text-[hsl(240,4%,65%)] text-[18px] mb-4 font-mono flex items-center gap-2">
              <span className="text-[hsl(240,4%,65%)]">covalba.fr/blog/avantages-et-inconvenients-peintures-reflectives-coolroof</span>
            </p>
            <p className="text-[24px] font-bold">Un article de blog généraliste</p>
            <p className="text-[hsl(240,4%,65%)] text-[20px] mt-2">
              Pas de formulaire · Pas de CTA · Pas de pricing · Pas de simulateur
            </p>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5 }}
            className="text-[hsl(240,4%,65%)] text-[20px] mt-8 leading-relaxed"
          >
            Tous vos mots-clés stratégiques pointent vers ce seul article informatif, sans aucun mécanisme de conversion.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.8 }}
            className="mt-6 bg-[hsl(345,50%,8%)] border-l-[6px] border-[#FF3366] rounded-[16px] p-6"
          >
            <p className="text-[22px] font-bold flex items-center gap-3"><AlertCircle size={28} className="text-[#FF3366] shrink-0" /> Résultat : du trafic qui ne convertit pas.</p>
          </motion.div>
        </div>

        {/* Right: Pills */}
        <div className="w-[500px] flex flex-col justify-center gap-4">
          {pills.map((p, i) => (
            <motion.div
              key={p.label}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 + i * 0.12 }}
              className="flex items-center gap-4 rounded-[14px] px-5 py-3"
              style={{ background: p.color }}
            >
              <span className="text-white text-[18px] font-bold flex-1">"{p.label}"</span>
              <span className="text-white/80 text-[16px]">{p.vol}</span>
              <span className="text-white text-[18px] font-black min-w-[70px] text-right">{p.pos}</span>
            </motion.div>
          ))}
          <div className="flex items-center gap-4 mt-2 text-[16px] text-[hsl(240,4%,65%)]">
            <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-full bg-[#22C55E]" /> Top 5</span>
            <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-full bg-[#F59E0B]" /> P6-P30</span>
            <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-full bg-[#FF3366]" /> Absent / P30+</span>
          </div>
        </div>
      </div>
    </SlideLayout>
  );
}
