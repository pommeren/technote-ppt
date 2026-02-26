import { motion } from "framer-motion";
import SlideLayout from "../SlideLayout";

export default function TransitionAutoriteSlide() {
  return (
    <SlideLayout bg="blanc">
      <div className="flex flex-col items-center justify-center h-full px-40">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-[hsl(51,100%,40%)] text-[20px] font-black uppercase tracking-[8px] mb-8"
        >
          Pilier Autorité
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="text-[96px] font-black text-center"
        >
          Le poids des{" "}
          <span className="paf-marker">
            liens
            <motion.span
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="absolute bottom-[5%] -left-1 -right-1 h-[40%] bg-[hsl(51,100%,50%)] origin-left rounded-[4px] -z-10"
              style={{ transform: "rotate(-1deg)" }}
            />
          </span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="text-[hsl(220,9%,46%)] text-[30px] mt-10 text-center"
        >
          1 lien = 1 vote de confiance.<br />
          Mais certains votes pèsent <strong className="text-[hsl(0,0%,10%)]">100x plus</strong> que d'autres.
        </motion.p>
      </div>
    </SlideLayout>
  );
}
