import { motion } from "framer-motion";
import SlideLayout from "../SlideLayout";
import { Trophy, LayoutGrid, BookOpen } from "lucide-react";

const niveaux = [
  {
    num: "01",
    icon: Trophy,
    titre: "Pages piliers",
    subtitle: "Enjeu commercial direct",
    exemples: ["Produit généraliste", "Niche audiovisuel par secteur"],
    color: "hsl(51,100%,50%)",
    colorBg: "hsl(51,100%,50%,0.08)",
    border: "hsl(51,100%,50%,0.2)",
  },
  {
    num: "02",
    icon: LayoutGrid,
    titre: "Pages secondaires",
    subtitle: "Fonctionnalités & comparatifs",
    exemples: ["Saisie mobile, export comptable", "Comparatifs concurrents"],
    color: "hsl(142,71%,45%)",
    colorBg: "hsl(142,71%,45%,0.08)",
    border: "hsl(142,30%,16%)",
  },
  {
    num: "03",
    icon: BookOpen,
    titre: "Blog & ressources",
    subtitle: "Informationnel & trafic connexe",
    exemples: ["Templates, modèles NDF", "Réglementation, types de frais"],
    color: "#FF3366",
    colorBg: "hsl(345,100%,60%,0.08)",
    border: "hsl(345,40%,16%)",
  },
];

export default function ArchitectureContenuSlide() {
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
            Architecture de contenu
          </motion.p>
        </div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-[56px] font-black mb-14 leading-tight"
        >
          3 niveaux{" "}
          <span className="paf-accent">de pages</span>
        </motion.h2>

        <div className="grid grid-cols-3 gap-8">
          {niveaux.map((n, i) => {
            const Icon = n.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35 + i * 0.15 }}
                className="rounded-[20px] p-8 relative overflow-hidden"
                style={{ background: n.colorBg, border: `1px solid ${n.border}` }}
              >
                <span className="absolute top-4 right-6 text-[72px] font-black text-white opacity-[0.03] leading-none">
                  {n.num}
                </span>
                <div className="relative z-10">
                  <div
                    className="w-14 h-14 rounded-[14px] flex items-center justify-center mb-5"
                    style={{ background: `${n.color}15` }}
                  >
                    <Icon className="w-7 h-7" style={{ color: n.color }} />
                  </div>
                  <p className="text-[24px] font-black mb-1" style={{ color: n.color }}>{n.titre}</p>
                  <p className="text-[16px] text-[hsl(240,4%,55%)] mb-5 font-medium">{n.subtitle}</p>
                  <ul className="space-y-2">
                    {n.exemples.map((ex, j) => (
                      <li key={j} className="flex items-center gap-2.5 text-[17px] text-[hsl(240,4%,75%)]">
                        <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: n.color }} />
                        {ex}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </SlideLayout>
  );
}
