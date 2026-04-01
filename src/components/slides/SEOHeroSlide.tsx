import { motion } from "framer-motion";
import SlideLayout from "../SlideLayout";

export default function SEOHeroSlide() {
  return (
    <SlideLayout bg="noir">
      <div className="flex flex-col items-center justify-center h-full px-40 relative overflow-hidden">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 0.04, scale: 1 }}
          transition={{ duration: 1.2 }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full border-[2px] border-white"
        />
        <motion.div
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 0.03, scale: 1 }}
          transition={{ duration: 1.4, delay: 0.2 }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1100px] h-[1100px] rounded-full border-[1px] border-white"
        />

        <motion.div
          initial={{ opacity: 0, width: 0 }}
          animate={{ opacity: 1, width: 80 }}
          transition={{ duration: 0.6 }}
          className="h-[3px] bg-[hsl(51,100%,50%)] mb-10"
        />

        <motion.p
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-[hsl(240,4%,65%)] text-[22px] uppercase tracking-[6px] mb-8 font-medium"
        >
          Technote — Stratégie SEO
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.6 }}
          className="text-[96px] font-black leading-[1.05] text-center"
        >
          Mots-clés &{" "}
          <span className="paf-accent">contenu</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="text-[hsl(240,4%,65%)] text-[26px] mt-10 text-center max-w-[900px]"
        >
          Analyse des opportunités & architecture de contenu pour technote.fr
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="absolute bottom-16 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
            className="w-[2px] h-[40px] bg-gradient-to-b from-[hsl(51,100%,50%)] to-transparent"
          />
          <span className="text-[hsl(51,100%,50%)] text-[16px] font-medium tracking-[0.25em] uppercase">
            Appuyez pour commencer
          </span>
        </motion.div>
      </div>
    </SlideLayout>
  );
}
