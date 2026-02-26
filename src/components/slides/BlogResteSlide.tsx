import { motion } from "framer-motion";
import SlideLayout from "../SlideLayout";

const cards = [
  {
    title: "Blog",
    lines: ["122 articles améliorés.", "79 traduits (65% du total)."],
  },
  {
    title: 'Page "Devenir applicateur"',
    lines: ["Refonte pour recruter", "de nouveaux applicateurs partenaires."],
  },
];

export default function BlogResteSlide() {
  return (
    <SlideLayout bg="noir">
      <div className="flex flex-col items-start justify-center h-full px-32">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-[20px] font-black tracking-[0.3em] uppercase text-[hsl(var(--paf-jaune))] mb-6"
        >
          REFONTE 5
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="text-[72px] font-black leading-[1.1] mb-12"
        >
          Le{" "}
          <span className="paf-marker paf-marker-light">
            reste
            <motion.span
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="paf-marker-animated"
            />
          </span>{" "}
          du site
        </motion.h2>

        <div className="flex gap-8 w-full max-w-[1100px]">
          {cards.map((card, i) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, x: i === 0 ? -40 : 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.7 + i * 0.2 }}
              className="flex-1 bg-[hsl(var(--paf-card-dark))] border border-[hsl(var(--paf-card-border-dark))] rounded-2xl p-10"
            >
              <h3 className="text-[28px] font-black text-[hsl(var(--paf-jaune))] mb-5">{card.title}</h3>
              {card.lines.map((l, j) => (
                <p key={j} className="text-[22px] text-[hsl(var(--paf-gris-clair))] leading-relaxed">{l}</p>
              ))}
            </motion.div>
          ))}
        </div>
      </div>
    </SlideLayout>
  );
}
