import { motion } from "framer-motion";
import SlideLayout from "../SlideLayout";

export default function HeroSlide() {
  return (
    <SlideLayout bg="noir">
      <div className="flex flex-col items-center justify-center h-full px-40">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-[hsl(240,4%,65%)] text-[22px] uppercase tracking-[6px] mb-10 font-medium"
        >
          Audit SEO — Février 2026
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="text-[96px] font-black leading-[1.05] text-center"
        >
          Covalba : dépasser vos
          <br />
          <span className="paf-marker">
            concurrents
            <motion.span
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="absolute bottom-[5%] -left-1 -right-1 h-[40%] bg-[hsl(51,100%,50%)] origin-left rounded-[4px] -z-10"
              style={{ transform: "rotate(-1deg)" }}
            />
          </span>{" "}
          sur Google
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="text-[hsl(240,4%,65%)] text-[28px] mt-12 text-center"
        >
          Analyse sémantique & autorité — 70+ mots-clés audités
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="absolute bottom-16 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-[hsl(51,100%,50%)] text-[16px] font-medium tracking-wider uppercase">→ Appuyez pour commencer</span>
        </motion.div>
      </div>
    </SlideLayout>
  );
}
