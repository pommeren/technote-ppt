import { motion } from "framer-motion";
import SlideLayout from "../SlideLayout";
import { Target, Eye, BookOpen, ArrowRightLeft } from "lucide-react";

const points = [
  { icon: Target, label: "1 page = 1 mot-clé cible", detail: "Chaque page est optimisée pour une seule requête principale" },
  { icon: Eye, label: "Intention de recherche", detail: "Informationnel, commercial, transactionnel — adapter le format" },
  { icon: BookOpen, label: "Qualité & profondeur", detail: "Répondre mieux que les concurrents sur le sujet" },
  { icon: ArrowRightLeft, label: "Maillage interne", detail: "Relier les pages entre elles pour transférer l'autorité" },
];

export default function PilierContenuSlide() {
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
            Pilier 02
          </motion.p>
        </div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-[64px] font-black mb-14 leading-tight"
        >
          <span className="paf-accent">Contenu</span>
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
                className="bg-[hsl(142,30%,6%)] border border-[hsl(142,30%,14%)] rounded-[16px] px-8 py-5 flex items-center gap-6"
              >
                <div className="w-11 h-11 rounded-[10px] bg-[hsl(142,71%,45%,0.1)] flex items-center justify-center flex-shrink-0">
                  <Icon className="w-5 h-5 text-[hsl(142,71%,45%)]" />
                </div>
                <div className="flex items-center gap-4 flex-1">
                  <p className="text-[22px] font-black w-[420px]">{p.label}</p>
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
