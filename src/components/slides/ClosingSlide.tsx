import { motion } from "framer-motion";
import SlideLayout from "../SlideLayout";
import pafLogo from "@/assets/paf-logo-black.png";

export default function ClosingSlide() {
  return (
    <SlideLayout bg="noir">
      <div className="flex flex-col items-center justify-center h-full px-40 relative">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-[90px] font-black mb-24"
        >
          Des <span className="paf-accent">questions</span> ?
        </motion.h2>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="flex flex-col items-center"
        >
          <img src={pafLogo} alt="PAF Studio" className="w-[180px] invert mb-4" />
          <p className="text-[hsl(var(--paf-gris))] text-[20px]">paf-studio.fr</p>
        </motion.div>
      </div>
    </SlideLayout>
  );
}
