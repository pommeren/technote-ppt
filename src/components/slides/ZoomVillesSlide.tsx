import { motion } from "framer-motion";
import SlideLayout from "../SlideLayout";

const villes = [
  { ville: "Nantes", vol: "70/mois", kd: "KD 0", pos: "Absent", color: "#FF3366", note: "Quick win absolu" },
  { ville: "Lyon", vol: "50/mois", kd: "KD 26", pos: "P89", color: "#FF3366" },
  { ville: "Bordeaux", vol: "40/mois", kd: "KD 19", pos: "P42", color: "#FF3366" },
  { ville: "Paris", vol: "30/mois", kd: "KD 16", pos: "P48", color: "#FF3366", aberration: "→ /blog/refroidir-data-center" },
  { ville: "Marseille", vol: "20/mois", kd: "KD 14", pos: "Absent", color: "#FF3366" },
  { ville: "Toulouse", vol: "20/mois", kd: "KD 17", pos: "P9", color: "#F59E0B" },
  { ville: "Grenoble", vol: "20/mois", kd: "KD 14", pos: "P4", color: "#22C55E" },
  { ville: "Haute-Savoie", vol: "40/mois", kd: "KD 6", pos: "P3", color: "#22C55E" },
  { ville: "Savoie", vol: "50/mois", kd: "KD 6", pos: "P6", color: "#F59E0B" },
  { ville: "Montpellier", vol: "20/mois", kd: "KD 14", pos: "P90", color: "#FF3366" },
  { ville: "Strasbourg", vol: "—", kd: "KD 19", pos: "P65", color: "#FF3366", aberration: "→ /blog/cool-roof-la-reunion !!" },
  { ville: "Rouen", vol: "20/mois", kd: "KD 10", pos: "Absent", color: "#FF3366" },
  { ville: "Lille", vol: "—", kd: "KD 18", pos: "Absent", color: "#FF3366" },
];

export default function ZoomVillesSlide() {
  return (
    <SlideLayout bg="noir">
      <div className="flex h-full px-32 py-16">
        <div className="flex-1 flex flex-col justify-start pr-10">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-[64px] font-black mb-4"
          >
            Cool roof +{" "}
            <span className="relative inline-block">
              ville
              <span className="absolute bottom-2 left-0 w-full h-[8px] bg-[hsl(51,100%,50%)]" />
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.15 }}
            className="text-[hsl(240,4%,65%)] text-[24px] mb-10"
          >
            Des quick wins inexploités. KD souvent {"<"} 20.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2 }}
            className="mt-auto bg-[hsl(0,0%,7%)] border-l-[6px] border-[hsl(51,100%,50%)] rounded-[16px] p-7"
          >
            <p className="text-[20px] mb-2">🚨 <span className="text-[hsl(51,100%,50%)] font-bold">Strasbourg</span> ranke via "Cool roof La Réunion"</p>
            <p className="text-[20px] mb-3">🚨 <span className="text-[hsl(51,100%,50%)] font-bold">Paris</span> ranke via un article sur les data centers</p>
            <p className="text-[20px]">💡 Solution : <strong>13 landing pages CRO</strong> ville par ville</p>
          </motion.div>
        </div>

        {/* List */}
        <div className="w-[750px] bg-[hsl(0,0%,9%)] rounded-[20px] border border-[hsl(0,0%,16%)] overflow-hidden">
          <div className="grid grid-cols-[1fr_100px_90px_100px_1fr] text-[15px] font-bold text-[hsl(240,4%,65%)] px-6 py-3 border-b border-[hsl(0,0%,16%)]">
            <span>Ville</span><span>Vol.</span><span>KD</span><span>Position</span><span></span>
          </div>
          <div className="overflow-y-auto" style={{ maxHeight: 820 }}>
            {villes.map((v, i) => (
              <motion.div
                key={v.ville}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + i * 0.06 }}
                className="grid grid-cols-[1fr_100px_90px_100px_1fr] items-center px-6 py-3 border-b border-[hsl(0,0%,12%)] last:border-0"
              >
                <span className="flex items-center gap-3">
                  <span className="w-[12px] h-[12px] rounded-full shrink-0" style={{ background: v.color }} />
                  <span className="text-[18px] font-bold">{v.ville}</span>
                </span>
                <span className="text-[16px] text-[hsl(240,4%,65%)]">{v.vol}</span>
                <span className="text-[16px] text-[hsl(240,4%,65%)]">{v.kd}</span>
                <span className="text-[18px] font-medium">{v.pos}</span>
                <span className="text-[hsl(51,100%,50%)] text-[14px] font-bold">{v.aberration || v.note || ""}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </SlideLayout>
  );
}
