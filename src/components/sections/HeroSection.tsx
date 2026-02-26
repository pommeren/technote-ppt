import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

export default function HeroSection() {
  return (
    <section id="hero" className="min-h-screen flex items-center justify-center bg-paf-noir relative px-6">
      <div className="text-center max-w-4xl">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4 }}
          className="text-paf-gris-clair text-sm uppercase tracking-[3px] mb-6"
        >
          Audit SEO — Février 2026
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-4xl md:text-6xl lg:text-7xl font-black text-paf-blanc leading-tight mb-6"
        >
          Covalba : dépasser vos{" "}
          <span className="relative inline-block">
            concurrents
            <motion.span
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="absolute bottom-1 left-0 w-full h-[6px] bg-paf-jaune origin-left"
            />
          </span>{" "}
          sur Google
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-paf-gris-clair text-lg md:text-xl mb-12"
        >
          Analyse sémantique & autorité — 70+ mots-clés audités
        </motion.p>
      </div>

      <motion.a
        href="#objectif"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-paf-jaune animate-bounce"
      >
        <ChevronDown size={32} />
      </motion.a>
    </section>
  );
}
