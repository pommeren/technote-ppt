import { motion } from "framer-motion";
import SlideLayout from "../SlideLayout";

export default function ClosingSlide() {
  return (
    <SlideLayout bg="noir">
      <div className="flex flex-col items-center justify-center h-full px-40">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-[90px] font-black mb-20"
        >
          Des{" "}
          <span className="paf-marker paf-marker-light">
            questions
            <motion.span
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="paf-marker-animated"
            />
          </span>{" "}
          ?
        </motion.h2>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="flex flex-col items-center"
        >
          <p className="text-[hsl(var(--paf-jaune))] font-black text-[32px]">PAF Studio</p>
          <p className="text-[hsl(var(--paf-gris))] text-[20px] mt-3">paf-studio.fr</p>
        </motion.div>
      </div>
    </SlideLayout>
  );
}
