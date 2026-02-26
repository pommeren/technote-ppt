import { motion } from "framer-motion";
import { CheckCircle, AlertTriangle } from "lucide-react";
import SlideLayout from "../SlideLayout";

const pillars = [
  { word: "Technique", Icon: CheckCircle, iconColor: "hsl(142,71%,45%)", label: "OK après la refonte" },
  { word: "Sémantique", Icon: AlertTriangle, iconColor: "hsl(38,92%,50%)", label: "Problème majeur" },
  { word: "Autorité", Icon: AlertTriangle, iconColor: "hsl(38,92%,50%)", label: "Écart important" },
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
            className="text-[60px] font-black leading-[1.2] mb-24"
          >
            sur <span className="paf-accent">3 dimensions</span>.
          </motion.div>

          <div className="flex items-start justify-center gap-28">
            {pillars.map((p, i) => (
              <motion.div
                key={p.word}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.0 + i * 0.2, duration: 0.4 }}
                className="flex flex-col items-center gap-4"
              >
                <span className="text-[32px] font-medium text-[hsl(240,4%,75%)]">
                  {p.word}
                </span>
                <motion.div
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 1.6 + i * 0.2, duration: 0.3 }}
                >
                  <p.Icon size={40} color={p.iconColor} strokeWidth={2.5} />
                </motion.div>
                <motion.span
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 2.0 + i * 0.2, duration: 0.3 }}
                  className="text-[18px] text-[hsl(240,4%,55%)]"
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
