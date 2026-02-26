import { motion } from "framer-motion";
import SlideLayout from "../SlideLayout";

export default function Slide2aSlide() {
  const lines = [
    { text: "Pour dépasser vos concurrents,", delay: 0 },
    { text: "il faut comprendre ce qu'ils ont", delay: 0.3 },
  ];

  return (
    <SlideLayout bg="blanc">
      <div className="flex items-center justify-center h-full px-40">
        <div>
          {lines.map((line, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: line.delay, duration: 0.5 }}
              className="text-[60px] font-black leading-[1.2]"
            >
              {line.text}
            </motion.div>
          ))}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.5 }}
            className="text-[60px] font-black leading-[1.2]"
          >
            <span className="paf-marker paf-marker-light">
              <motion.span
                className="paf-marker-animated"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 1.2, duration: 0.4, ease: "easeOut" }}
              />
              de plus
            </span>{" "}
            que vous.
          </motion.div>
        </div>
      </div>
    </SlideLayout>
  );
}
