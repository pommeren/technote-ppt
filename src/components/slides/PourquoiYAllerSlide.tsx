import { motion } from "framer-motion";
import SlideLayout from "../SlideLayout";
import { Flag, Star, Share2, Building } from "lucide-react";

const raisons = [
  {
    icon: Flag,
    titre: "Terrain 100% vierge",
    detail: "Aucun concurrent ne crée ce contenu. Technote peut devenir la seule référence et capter 100% d'un trafic qui existe mais n'est pas encore mesuré par Google.",
  },
  {
    icon: Star,
    titre: "Qualité > volume",
    detail: "Un régisseur qui trouve Technote via un article ciblé est un prospect parfait. Un visiteur générique sur \"note de frais\" ne l'est pas.",
  },
  {
    icon: Share2,
    titre: "L'effet réseau du secteur",
    detail: "L'audiovisuel français est un milieu dense où les recommandations circulent vite. Être LA référence NDF du secteur génère un bouche-à-oreille que le SEO généraliste ne peut pas reproduire.",
  },
  {
    icon: Building,
    titre: "Des précédents valident ce choix",
    detail: "Procore (BTP), Clio (juridique), Toast (restauration) ont tous suivi ce pattern : partir d'une niche ignorée pour en devenir le leader, puis s'élargir.",
  },
];

export default function PourquoiYAllerSlide() {
  return (
    <SlideLayout bg="noir">
      <div className="flex flex-col justify-center h-full px-40">
        <div className="flex items-center gap-4 mb-6">
          <motion.div
            initial={{ opacity: 0, width: 0 }}
            animate={{ opacity: 1, width: 48 }}
            transition={{ duration: 0.4 }}
            className="h-[3px] bg-[hsl(142,71%,45%)]"
          />
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.15 }}
            className="text-[hsl(142,71%,45%)] text-[18px] font-black uppercase tracking-[0.3em]"
          >
            La décision stratégique
          </motion.p>
        </div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-[56px] font-black mb-12 leading-tight"
        >
          Pourquoi y aller{" "}
          <span className="paf-accent">quand même</span>
        </motion.h2>

        <div className="grid grid-cols-2 gap-6">
          {raisons.map((r, i) => {
            const Icon = r.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35 + i * 0.12 }}
                className="bg-[hsl(142,20%,5%)] border border-[hsl(142,30%,13%)] rounded-[20px] p-7 flex items-start gap-5 relative overflow-hidden"
              >
                <span className="absolute top-4 right-6 text-[72px] font-black text-white opacity-[0.03] leading-none">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="w-12 h-12 rounded-[12px] bg-[hsl(142,71%,45%,0.1)] flex items-center justify-center flex-shrink-0">
                  <Icon className="w-6 h-6 text-[hsl(142,71%,45%)]" />
                </div>
                <div className="relative z-10">
                  <p className="text-[20px] font-black mb-3 text-[hsl(142,71%,45%)]">{r.titre}</p>
                  <p className="text-[17px] text-[hsl(240,4%,65%)] leading-relaxed">{r.detail}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </SlideLayout>
  );
}
