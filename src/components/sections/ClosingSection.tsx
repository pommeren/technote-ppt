import { motion } from "framer-motion";

const steps = [
  "Validation de la stratégie et des priorités",
  "Chiffrage de la prestation",
  "Go 🚀",
];

export default function ClosingSection() {
  return (
    <section id="closing" className="py-24 px-6 bg-paf-blanc">
      <div className="max-w-3xl mx-auto text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-5xl font-black text-paf-noir mb-14"
        >
          Prochaines{" "}
          <span className="relative inline-block">
            étapes
            <span className="absolute bottom-1 left-0 w-full h-[6px] bg-paf-jaune" />
          </span>
        </motion.h2>

        <div className="flex flex-col md:flex-row items-center justify-center gap-8 mb-14">
          {steps.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.3 }}
              className="flex flex-col items-center gap-3"
            >
              <div className="w-12 h-12 rounded-full bg-paf-jaune text-paf-noir font-black text-lg flex items-center justify-center">
                {i + 1}
              </div>
              <p className="text-paf-noir text-sm font-medium max-w-[200px]">{s}</p>
            </motion.div>
          ))}
        </div>

        <motion.a
          href="https://paf-studio.fr"
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 1 }}
          className="inline-block bg-paf-jaune text-paf-noir font-bold text-lg px-8 py-4 rounded-lg hover:bg-paf-noir hover:text-paf-jaune border-2 border-paf-jaune transition-colors animate-pulse-soft"
        >
          Réserver un appel stratégique
        </motion.a>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 1.3 }}
          className="mt-16"
        >
          <p className="text-paf-jaune font-black text-xl">PAF Studio</p>
          <p className="text-paf-gris text-sm mt-1">paf-studio.fr</p>
        </motion.div>
      </div>
    </section>
  );
}
