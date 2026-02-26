import { motion } from "framer-motion";
import SlideLayout from "../SlideLayout";

const pillars = [
  { word: "Technique", emoji: "✅", label: "OK après la refonte" },
  { word: "Sémantique", emoji: "⚠️", label: "Problème majeur" },
  { word: "Autorité", emoji: "⚠️", label: "Écart important" },
];

export default function Slide2bSlide() {
  return (
    <SlideLayout bg="noir">
      <div className="flex items-center justify-center h-full px-40">
        <div className="text-center">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="text-[60px] font-black leading-[1.2] mb-2"
          >
            Google évalue votre site
          </motion.div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="text-[60px] font-black leading-[1.2] mb-20"
          >
            sur{" "}
            <span className="paf-marker paf-marker-dark">
              <motion.span
                className="paf-marker-animated"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 0.8, duration: 0.4, ease: "easeOut" }}
              />
              3 dimensions
            </span>
            .
          </motion.div>

          <div className="flex items-start justify-center gap-24">
            {pillars.map((p, i) => (
              <motion.div
                key={p.word}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.0 + i * 0.2, duration: 0.4 }}
                className="flex flex-col items-center gap-3"
              >
                <span className="text-[28px] font-medium text-[hsl(240,4%,75%)]">
                  {p.word}
                </span>
                <motion.span
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.6 + i * 0.2, duration: 0.3 }}
                  className="text-[28px]"
                >
                  {p.emoji}
                </motion.span>
                <motion.span
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 2.0 + i * 0.2, duration: 0.3 }}
                  className="text-[16px] text-[hsl(240,4%,55%)]"
                >
                  {p.label}
                </motion.span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </SlideLayout>
  );
}
