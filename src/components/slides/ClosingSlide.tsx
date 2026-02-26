import { motion } from "framer-motion";
import SlideLayout from "../SlideLayout";

const steps = [
  "Validation de la stratégie et des priorités",
  "Chiffrage de la prestation",
  "Go 🚀",
];

export default function ClosingSlide() {
  return (
    <SlideLayout bg="blanc">
      <div className="flex flex-col items-center justify-center h-full px-40">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-[80px] font-black mb-16"
        >
          Prochaines{" "}
          <span className="paf-marker">
            étapes
            <motion.span
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="absolute bottom-[5%] -left-1 -right-1 h-[40%] bg-[hsl(51,100%,50%)] origin-left rounded-[4px] -z-10"
              style={{ transform: "rotate(-1deg)" }}
            />
          </span>
        </motion.h2>

        <div className="flex items-center gap-16 mb-16">
          {steps.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 + i * 0.25 }}
              className="flex flex-col items-center gap-5"
            >
              <div className="w-[80px] h-[80px] rounded-full bg-[hsl(51,100%,50%)] text-[hsl(0,0%,4%)] font-black text-[36px] flex items-center justify-center">
                {i + 1}
              </div>
              <p className="text-[24px] font-medium text-center max-w-[280px]">{s}</p>
            </motion.div>
          ))}
        </div>

        <motion.a
          href="https://paf-studio.fr"
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          className="bg-[hsl(51,100%,50%)] text-[hsl(0,0%,4%)] font-black text-[28px] px-14 py-5 rounded-[14px] hover:bg-[hsl(0,0%,4%)] hover:text-[hsl(51,100%,50%)] border-[3px] border-[hsl(51,100%,50%)] transition-colors"
        >
          Réserver un appel stratégique
        </motion.a>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.3 }}
          className="mt-20"
        >
          <p className="text-[hsl(51,100%,50%)] font-black text-[28px]">PAF Studio</p>
          <p className="text-[hsl(220,9%,46%)] text-[18px] mt-2">paf-studio.fr</p>
        </motion.div>
      </div>
    </SlideLayout>
  );
}
