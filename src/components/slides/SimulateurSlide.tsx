import { motion } from "framer-motion";
import SlideLayout from "../SlideLayout";

const cards = [
  {
    title: "Page Prix",
    lines: [
      'Se positionne sur "cool roof prix",',
      '"peinture cool roof prix m2"',
      "Simulateur intégré.",
    ],
  },
  {
    title: "Page CEE / BAT-EN-112",
    lines: [
      "Simulateur de Prime CEE intégré.",
      '"Combien je paie, combien la CEE finance,',
      'quel est mon retour ?"',
    ],
  },
];

export default function SimulateurSlide() {
  return (
    <SlideLayout bg="noir">
      <div className="flex flex-col items-start justify-center h-full px-32">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-[20px] font-black tracking-[0.3em] uppercase text-[hsl(var(--paf-jaune))] mb-6"
        >
          REFONTE 3
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="text-[72px] font-black leading-[1.1] mb-2"
        >
          Un vrai simulateur.
        </motion.h2>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="text-[72px] font-black leading-[1.1] mb-8"
        >
          Le{" "}
          <span className="paf-marker paf-marker-light">
            lead form majeur
            <motion.span
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="paf-marker-animated"
            />
          </span>{" "}
          du site.
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="text-[22px] text-[hsl(var(--paf-gris-clair))] mb-4 max-w-[900px] leading-relaxed"
        >
          Le visiteur entre ses données, il obtient son estimation.
          <br />
          Formulaire connecté à HubSpot via API.
          <br />
          Chaque simulation = un lead qualifié dans votre CRM.
        </motion.p>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="text-[20px] text-[hsl(var(--paf-gris))] mb-12"
        >
          Rappelable sur plusieurs sections : home, produits, industries, villes.
        </motion.p>

        <div className="flex gap-8 w-full max-w-[1100px]">
          {cards.map((card, i) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, x: i === 0 ? -40 : 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.9 + i * 0.2 }}
              className="flex-1 bg-[hsl(var(--paf-card-dark))] border border-[hsl(var(--paf-card-border-dark))] rounded-2xl p-8"
            >
              <h3 className="text-[26px] font-black text-[hsl(var(--paf-jaune))] mb-4">{card.title}</h3>
              {card.lines.map((l, j) => (
                <p key={j} className="text-[20px] text-[hsl(var(--paf-gris-clair))] leading-relaxed">{l}</p>
              ))}
            </motion.div>
          ))}
        </div>
      </div>
    </SlideLayout>
  );
}
