import { motion } from "framer-motion";
import SlideLayout from "../SlideLayout";

const bars = [
  { label: "Recherches purement B2B", sub: "type toiture, secteur", volume: "~600/mois", qualifier: "Ultra qualifié", pct: 7, color: "hsl(51,100%,50%)" },
  { label: "Recherches mixtes B2B/B2C", sub: "cool roof, peinture cool roof", volume: "~8 650/mois", qualifier: "Croisement des demandes", pct: 100, color: "hsl(0,0%,10%)" },
  { label: "Recherches B2C", sub: "peinture isolante thermique", volume: "~3 000/mois", qualifier: "Particuliers, pas la cible", pct: 35, color: "hsl(220,14%,83%)" },
];

export default function VolumesSlide() {
  return (
    <SlideLayout bg="blanc">
      <div className="flex flex-col justify-center h-full px-40">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-[64px] font-black mb-14"
        >
          Les recherches B2B existent...{" "}
          <span className="text-[hsl(220,9%,46%)]">mais sont limitées</span>
        </motion.h2>

        <div className="space-y-10 mb-14">
          {bars.map((b, i) => (
            <motion.div
              key={b.label}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 + i * 0.15 }}
            >
              <div className="flex justify-between mb-2">
                <span className="text-[24px] font-bold">
                  {b.label}{" "}
                  <span className="text-[hsl(220,9%,46%)] font-normal text-[20px]">({b.sub})</span>
                </span>
                <span className="text-[22px] font-medium">{b.volume}</span>
              </div>
              <div className="h-[40px] bg-[hsl(220,14%,93%)] rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${b.pct}%` }}
                  transition={{ duration: 1, ease: "easeOut", delay: 0.4 + i * 0.15 }}
                  className="h-full rounded-full"
                  style={{ background: b.color }}
                />
              </div>
              <p className="text-[hsl(220,9%,46%)] text-[18px] mt-1">{b.qualifier}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          className="bg-[hsl(48,100%,96%)] border-l-[6px] border-[hsl(51,100%,50%)] rounded-[16px] p-8"
        >
          <p className="text-[22px]">
            💡 Même <strong>600 recherches/mois</strong> B2B restent très rentables vu le panier moyen d'un chantier cool roof <strong>(15 000 – 80 000€)</strong>.
          </p>
        </motion.div>
      </div>
    </SlideLayout>
  );
}
