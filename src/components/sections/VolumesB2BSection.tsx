import { motion } from "framer-motion";

const bars = [
  { label: "Recherches purement B2B", sub: "(type toiture, secteur)", volume: "~600/mois", qualifier: "Ultra qualifié", pct: 7, color: "bg-paf-jaune" },
  { label: "Recherches mixtes B2B/B2C", sub: "(cool roof, peinture cool roof)", volume: "~8 650/mois", qualifier: "Croisement des demandes", pct: 100, color: "bg-paf-noir" },
  { label: "Recherches B2C", sub: "(peinture isolante thermique)", volume: "~3 000/mois", qualifier: "Particuliers, pas la cible", pct: 35, color: "bg-[hsl(220,14%,83%)]" },
];

export default function VolumesB2BSection() {
  return (
    <section className="py-24 px-6 bg-paf-blanc">
      <div className="max-w-4xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-5xl font-black text-paf-noir mb-4"
        >
          Les recherches B2B existent... mais sont limitées
        </motion.h2>

        <div className="space-y-6 mt-12">
          {bars.map((b, i) => (
            <motion.div
              key={b.label}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
            >
              <div className="flex justify-between text-sm mb-1">
                <span className="text-paf-noir font-semibold">{b.label} <span className="text-paf-gris font-normal">{b.sub}</span></span>
                <span className="text-paf-gris">{b.volume} · {b.qualifier}</span>
              </div>
              <div className="h-6 bg-[hsl(220,14%,91%)] rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${b.pct}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, ease: "easeOut", delay: 0.3 + i * 0.15 }}
                  className={`h-full ${b.color} rounded-full`}
                />
              </div>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8 }}
          className="text-paf-noir text-sm mt-8 leading-relaxed"
        >
          Un responsable de site industriel ne tape pas "peinture cool roof pour bâtiment industriel". Il tape "cool roof" ou "peinture cool roof". Il y a un croisement des demandes. Vu le faible volume global et la longueur du cycle d'achat B2B, il faut capter un maximum de ces recherches mixtes.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 1 }}
          className="mt-6 bg-paf-callout border-l-4 border-paf-jaune rounded-lg p-5"
        >
          <p className="text-paf-noir text-sm">
            💡 Même 600 recherches/mois B2B restent très rentables vu le panier moyen d'un chantier cool roof (15 000-80 000€).
          </p>
        </motion.div>
      </div>
    </section>
  );
}
