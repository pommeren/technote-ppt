import { motion } from "framer-motion";
import SlideLayout from "../SlideLayout";

const rows = [
  { problem: "1 article blog = toutes les requêtes", solution: "Pages dédiées par intention (type toiture, secteur, ville, prix, CEE)" },
  { problem: "Format blog = 0 conversion", solution: "Landing pages CRO (formulaires, simulateurs, cas clients, CTA)" },
  { problem: "Mauvaises URLs qui rankent (La Réunion → Strasbourg, Data center → Paris)", solution: "Nouvelles pages ciblées + redirections" },
];

export default function DiagnosticSlide() {
  return (
    <SlideLayout bg="noir">
      <div className="flex flex-col justify-center h-full px-40">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-[72px] font-black mb-14 text-center"
        >
          <span className="relative inline-block">
            Diagnostic
            <span className="absolute bottom-2 left-0 w-full h-[8px] bg-[hsl(51,100%,50%)]" />
          </span>{" "}
          sémantique
        </motion.h2>

        <div className="space-y-8">
          {rows.map((r, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + i * 0.2 }}
              className="flex items-stretch gap-6"
            >
              <div className="flex-1 bg-[hsl(345,30%,10%)] border-l-[6px] border-[#FF3366] rounded-[16px] p-7">
                <p className="text-[#FF3366] text-[16px] font-black mb-2 uppercase tracking-wider">Problème</p>
                <p className="text-[24px] font-bold leading-snug">{r.problem}</p>
              </div>
              <div className="flex items-center">
                <span className="text-[hsl(51,100%,50%)] text-[40px] font-black">→</span>
              </div>
              <div className="flex-1 bg-[hsl(142,30%,10%)] border-l-[6px] border-[#22C55E] rounded-[16px] p-7">
                <p className="text-[#22C55E] text-[16px] font-black mb-2 uppercase tracking-wider">Solution</p>
                <p className="text-[24px] font-bold leading-snug">{r.solution}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </SlideLayout>
  );
}
