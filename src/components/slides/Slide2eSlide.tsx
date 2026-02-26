import { motion } from "framer-motion";
import SlideLayout from "../SlideLayout";

export default function Slide2eSlide() {
  return (
    <SlideLayout bg="noir">
      <div className="flex flex-col items-center justify-center h-full px-40">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-[hsl(51,100%,50%)] text-[22px] font-black uppercase tracking-[6px] mb-6"
        >
          Pilier 3
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="text-[96px] font-black text-center mb-10"
        >
          Autorité
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.5 }}
          className="text-[26px] text-[hsl(240,4%,65%)] text-center max-w-[700px] leading-relaxed mb-12"
        >
          Les liens que d'autres sites font vers le vôtre.
          1 lien = 1 vote. Un article dans L'Usine Nouvelle
          vaut plus que 50 annuaires.
        </motion.p>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.4 }}
          className="px-6 py-3 rounded-full text-[22px] font-semibold"
          style={{ background: "hsl(38,92%,50%)", color: "hsl(0,0%,4%)" }}
        >
          ⚠️ Écart important
        </motion.div>
      </div>
    </SlideLayout>
  );
}
