import { motion } from "framer-motion";
import SlideLayout from "../SlideLayout";
import { FileText, ArrowRight, MousePointer } from "lucide-react";

export default function ConceptMotCleSlide() {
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
            Fondamental
          </motion.p>
        </div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-[64px] font-black mb-6 leading-tight"
        >
          1 page ={" "}
          <span className="paf-accent">1 mot-clé</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.35 }}
          className="text-[22px] text-[hsl(240,4%,65%)] mb-16 max-w-[900px]"
        >
          Chaque page de votre site cible une seule requête principale. On ne dilue pas — on concentre.
        </motion.p>

        {/* Visual concept */}
        <div className="flex items-center gap-6">
          {/* Keyword */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.45 }}
            className="bg-[hsl(51,100%,50%,0.1)] border border-[hsl(51,100%,50%,0.3)] rounded-[16px] px-8 py-6 flex items-center gap-4"
          >
            <MousePointer className="w-6 h-6 text-[hsl(51,100%,50%)]" />
            <div>
              <p className="text-[14px] text-[hsl(51,100%,50%)] font-black uppercase tracking-widest mb-1">Mot-clé cible</p>
              <p className="text-[24px] font-black">"logiciel note de frais audiovisuel"</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            <ArrowRight className="w-10 h-10 text-[hsl(240,4%,40%)]" />
          </motion.div>

          {/* Page */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.7 }}
            className="bg-[hsl(0,0%,9%)] border border-[hsl(0,0%,16%)] rounded-[16px] px-8 py-6 flex items-center gap-4"
          >
            <FileText className="w-6 h-6 text-[hsl(240,4%,65%)]" />
            <div>
              <p className="text-[14px] text-[hsl(240,4%,50%)] font-black uppercase tracking-widest mb-1">Page dédiée</p>
              <p className="text-[24px] font-black">technote.fr/logiciel-ndf-audiovisuel</p>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
          className="mt-10 bg-[hsl(0,0%,9%)] border border-[hsl(0,0%,16%)] rounded-[16px] px-8 py-5"
        >
          <p className="text-[19px] text-[hsl(240,4%,65%)]">
            <span className="text-white font-bold">Pourquoi ?</span> Google associe une URL à un sujet précis. Si une page parle de tout, elle se positionne sur rien.
            La stratégie : multiplier les pages ciblées plutôt que d'avoir une seule page générique.
          </p>
        </motion.div>
      </div>
    </SlideLayout>
  );
}
