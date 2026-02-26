import { motion } from "framer-motion";

const pills = [
  { label: '"cool roof"', vol: "1 900/mois", color: "bg-paf-danger", pos: "Absent", angle: -45 },
  { label: '"peinture cool roof"', vol: "480/mois", color: "bg-paf-warning", pos: "P13", angle: 0 },
  { label: '"cool roofing"', vol: "720/mois", color: "bg-paf-warning", pos: "P25", angle: 45 },
  { label: '"cool roof prix"', vol: "170/mois", color: "bg-paf-success", pos: "P1 FS !", angle: -90 },
  { label: '"cool roof avis"', vol: "140/mois", color: "bg-paf-success", pos: "P2", angle: 90 },
  { label: '"cool roof bât. industriel"', vol: "70/mois", color: "bg-paf-danger", pos: "Absent", angle: -135 },
  { label: '"cool roof bac acier"', vol: "50/mois", color: "bg-paf-warning", pos: "P16", angle: 180 },
  { label: '"cool roof lyon"', vol: "50/mois", color: "bg-paf-danger", pos: "P89", angle: 135 },
];

export default function ProblemeCentralSection() {
  return (
    <section className="py-24 px-6 bg-paf-noir">
      <div className="max-w-5xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-5xl font-black text-paf-blanc text-center mb-16"
        >
          Le{" "}
          <span className="relative inline-block">
            problème
            <span className="absolute bottom-1 left-0 w-full h-[5px] bg-paf-jaune" />
          </span>{" "}
          central
        </motion.h2>

        {/* Central card + pills - simplified layout for mobile */}
        <div className="relative max-w-2xl mx-auto mb-12">
          {/* Central card */}
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="bg-paf-card-dark border-2 border-paf-danger rounded-2xl p-6 md:p-8 text-center"
          >
            <p className="text-paf-gris-clair text-xs mb-2">📄 covalba.fr/blog/avantages-et-inconvenients-peintures-reflectives-coolroof</p>
            <p className="text-paf-blanc text-sm font-semibold mt-3">Un article de blog généraliste</p>
            <p className="text-paf-gris-clair text-xs mt-1">Pas de formulaire. Pas de CTA. Pas de pricing. Pas de simulateur.</p>
          </motion.div>

          {/* Pills grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-6">
            {pills.map((p, i) => (
              <motion.div
                key={p.label}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 + i * 0.1 }}
                className={`${p.color} rounded-xl px-3 py-2.5 text-center`}
              >
                <p className="text-paf-blanc text-xs font-bold truncate">{p.label}</p>
                <p className="text-paf-blanc/80 text-[10px]">{p.vol}</p>
                <p className="text-paf-blanc font-black text-xs mt-1">{p.pos}</p>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 1.5 }}
          className="text-paf-gris-clair text-sm leading-relaxed max-w-2xl mx-auto text-center space-y-3"
        >
          <p>Tous vos mots-clés stratégiques sont représentés par ce seul article de blog. Un article informatif sans aucun mécanisme de conversion.</p>
          <p>Quelqu'un qui cherche "cool roof prix" tombe sur un article de 2 000 mots. Quelqu'un qui cherche "cool roof lyon" tombe sur ce même article.</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 1.8 }}
          className="mt-6 max-w-2xl mx-auto bg-[hsl(345,50%,8%)] border-l-4 border-paf-danger rounded-lg p-5"
        >
          <p className="text-paf-blanc text-sm">🚨 Résultat : du trafic qui ne convertit pas.</p>
        </motion.div>
      </div>
    </section>
  );
}
