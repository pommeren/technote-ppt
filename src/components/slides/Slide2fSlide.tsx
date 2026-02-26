import { motion } from "framer-motion";
import SlideLayout from "../SlideLayout";

export default function Slide2fSlide() {
  return (
    <SlideLayout bg="blanc">
      <div className="flex items-center justify-center h-full px-40">
        <div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="text-[56px] font-black leading-[1.2]"
          >
            Covalba a du trafic.
          </motion.div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.5 }}
            className="text-[56px] font-black leading-[1.2] mb-10"
          >
            Mais il{" "}
            <span className="paf-marker paf-marker-light">
              <motion.span
                className="paf-marker-animated"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 1.2, duration: 0.4, ease: "easeOut" }}
              />
              ne convertit pas
            </span>
            .
          </motion.div>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.6, duration: 0.5 }}
            className="text-[30px] text-[hsl(220,9%,46%)] max-w-[700px] leading-relaxed"
          >
            Le site a besoin d'être optimisé sur tous les piliers.
            Mais la clé, c'est le CRO : transformer vos visiteurs en leads.
          </motion.p>
        </div>
      </div>
    </SlideLayout>
  );
}
