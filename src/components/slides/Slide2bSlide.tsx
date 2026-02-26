import { motion } from "framer-motion";
import SlideLayout from "../SlideLayout";

export default function Slide2bSlide() {
  return (
    <SlideLayout bg="noir">
      <div className="flex items-center justify-center h-full px-40">
        <div className="text-center">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="text-[64px] font-black leading-[1.2] mb-2"
          >
            Google évalue votre site
          </motion.div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="text-[64px] font-black leading-[1.2]"
          >
            sur{" "}
            <span className="paf-accent text-[72px]">
              3 dimensions
            </span>
            .
          </motion.div>
        </div>
      </div>
    </SlideLayout>
  );
}
