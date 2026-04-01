import { motion } from "framer-motion";
import SlideLayout from "../SlideLayout";
import { ExternalLink, TrendingUp, Newspaper, Users } from "lucide-react";

const points = [
  { icon: ExternalLink, label: "Backlinks (liens entrants)", detail: "D'autres sites qui pointent vers le vôtre — signal de confiance pour Google" },
  { icon: TrendingUp, label: "Domain Rating (DR)", detail: "Score 0–100 qui mesure l'autorité globale d'un domaine — Technote DR ~0 aujourd'hui" },
  { icon: Newspaper, label: "Presse & médias", detail: "Articles de blog, interviews, publications sectorielles" },
  { icon: Users, label: "Partenaires & mentions", detail: "Annuaires pro, associations audiovisuelles, CNC, CST…" },
];

export default function PilierAutoriteSlide() {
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
            Pilier 03
          </motion.p>
        </div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-[64px] font-black mb-14 leading-tight"
        >
          <span className="paf-accent">Autorité</span>
        </motion.h2>

        <div className="grid grid-cols-1 gap-4">
          {points.map((p, i) => {
            const Icon = p.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.35 + i * 0.1 }}
                className="bg-[hsl(345,30%,6%)] border border-[hsl(345,40%,14%)] rounded-[16px] px-8 py-5 flex items-center gap-6"
              >
                <div className="w-11 h-11 rounded-[10px] bg-[#FF3366]/10 flex items-center justify-center flex-shrink-0">
                  <Icon className="w-5 h-5 text-[#FF3366]" />
                </div>
                <div className="flex items-center gap-4 flex-1">
                  <p className="text-[22px] font-black w-[400px]">{p.label}</p>
                  <p className="text-[19px] text-[hsl(240,4%,65%)]">{p.detail}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </SlideLayout>
  );
}
