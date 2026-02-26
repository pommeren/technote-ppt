import { motion } from "framer-motion";
import SlideLayout from "../SlideLayout";

const data = [
  { name: "Covalba", total: 62, domaines: 48, dr: "28.5", dr70: 9, actifs: 44, pct: 17, color: "hsl(51,100%,50%)" },
  { name: "CoolRoof FR", total: 354, domaines: 217, dr: "44.4", dr70: 99, actifs: 288, pct: 100, color: "white" },
  { name: "Enercool", total: 172, domaines: 122, dr: "43.0", dr70: 30, actifs: 150, pct: 49, color: "hsl(240,4%,65%)" },
  { name: "MonToitFrais", total: 32, domaines: 24, dr: "19.8", dr70: 1, actifs: 15, pct: 9, color: "hsl(0,0%,33%)" },
];

export default function BacklinksSlide() {
  return (
    <SlideLayout bg="noir">
      <div className="flex h-full px-32 py-16">
        {/* Table */}
        <div className="flex-1 flex flex-col justify-center pr-10">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-[64px] font-black mb-10"
          >
            Covalba <span className="text-[hsl(51,100%,50%)]">vs</span> concurrents
          </motion.h2>

          <div className="bg-[hsl(0,0%,9%)] rounded-[16px] border border-[hsl(0,0%,16%)] overflow-hidden">
            <div className="grid grid-cols-5 text-[15px] font-bold text-[hsl(240,4%,65%)] px-5 py-3 border-b border-[hsl(0,0%,16%)]">
              <span></span>{data.map(d => <span key={d.name} className="text-right">{d.name}</span>)}
            </div>
            {[
              { label: "Total backlinks", key: "total" },
              { label: "Domaines uniques", key: "domaines" },
              { label: "DR moyen", key: "dr" },
              { label: "Liens DR ≥ 70", key: "dr70" },
              { label: "Liens actifs", key: "actifs" },
            ].map((row, i) => (
              <motion.div
                key={row.label}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 + i * 0.1 }}
                className="grid grid-cols-5 text-[18px] px-5 py-3 border-b border-[hsl(0,0%,12%)] last:border-0"
              >
                <span className="text-[hsl(240,4%,65%)] text-[15px]">{row.label}</span>
                {data.map(d => (
                  <span key={d.name} className="text-right font-medium">{(d as any)[row.key]}</span>
                ))}
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bars + text */}
        <div className="w-[550px] flex flex-col justify-center pl-10">
          <div className="space-y-5 mb-12">
            {data.map((d, i) => (
              <div key={d.name}>
                <div className="flex justify-between text-[16px] mb-1">
                  <span className="font-bold">{d.name}</span>
                  <span className="text-[hsl(240,4%,65%)]">{d.total}</span>
                </div>
                <div className="h-[28px] bg-[hsl(0,0%,9%)] rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${d.pct}%` }}
                    transition={{ duration: 1.2, ease: "easeOut", delay: 0.5 + i * 0.15 }}
                    className="h-full rounded-full"
                    style={{ background: d.color }}
                  />
                </div>
              </div>
            ))}
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5 }}
            className="text-[hsl(240,4%,65%)] text-[22px] leading-relaxed"
          >
            CoolRoof France a un profil <strong className="text-white">6x supérieur</strong> en volume. Ce n'est pas un fossé, c'est un{" "}
            <span className="relative inline-block text-white font-black">
              canyon
              <span className="absolute bottom-0 left-0 w-full h-[5px] bg-[hsl(51,100%,50%)]" />
            </span>.
          </motion.p>
        </div>
      </div>
    </SlideLayout>
  );
}
