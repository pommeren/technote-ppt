import { motion } from "framer-motion";
import SlideLayout from "../SlideLayout";

const columns = [
  {
    title: "CoolRoof France",
    badge: "Earned media massif",
    badgeStyle: "bg-[hsl(51,100%,50%)] text-[hsl(0,0%,4%)]",
    sources: ["liberation.fr", "bfmtv.com", "economie.gouv.fr", "radiofrance.fr", "futura-sciences.com", "engie.com", "totalenergies.fr", "arkema.com", "Nations Unies"],
    note: "Stratégie RP/médias agressive. Plusieurs années.",
    border: "border-[hsl(0,0%,16%)]",
  },
  {
    title: "Enercool",
    badge: "Startup médiatisée",
    badgeStyle: "bg-[hsl(0,0%,20%)] text-white",
    sources: ["ouest-france.fr", "francetvinfo.fr", "idealista.com", "crunchbase.com", "sciencepost.fr"],
    note: "Startup qui communique bien.",
    border: "border-[hsl(0,0%,16%)]",
  },
  {
    title: "Covalba",
    badge: "À construire",
    badgeStyle: "border-2 border-dashed border-[hsl(51,100%,50%)] text-[hsl(51,100%,50%)] bg-transparent",
    sources: ["actu.fr (DR 87)", "mesinfos.fr (DR 76)", "batirama.com (DR 70)", "hardware.fr (DR 65)"],
    note: "Pas de RP nationale. Pas d'institutionnels.",
    border: "border-dashed border-[hsl(51,100%,50%)]",
  },
];

export default function SourcesSlide() {
  return (
    <SlideLayout bg="noir">
      <div className="flex flex-col justify-center h-full px-40">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-[64px] font-black mb-12 text-center"
        >
          D'où viennent leurs liens ?
        </motion.h2>

        <div className="grid grid-cols-3 gap-8">
          {columns.map((col, i) => (
            <motion.div
              key={col.title}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + i * 0.2 }}
              className={`bg-[hsl(0,0%,9%)] rounded-[20px] p-8 border-2 ${col.border}`}
            >
              <span className={`text-[14px] font-black px-4 py-1.5 rounded-full inline-block ${col.badgeStyle}`}>
                {col.badge}
              </span>
              <h3 className="text-[30px] font-black mt-5 mb-5">{col.title}</h3>
              <ul className="space-y-2">
                {col.sources.map((s, j) => (
                  <motion.li
                    key={s}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.4 + i * 0.2 + j * 0.06 }}
                    className="text-[20px] font-medium"
                  >
                    • {s}
                  </motion.li>
                ))}
              </ul>
              <p className="text-[hsl(240,4%,65%)] text-[16px] mt-5">→ {col.note}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </SlideLayout>
  );
}
