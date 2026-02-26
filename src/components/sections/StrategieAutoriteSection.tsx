import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const steps = [
  {
    label: "ÉTAPE 1 — Quick wins (0-3 mois)",
    filled: true,
    color: "bg-paf-jaune",
    borderColor: "border-paf-jaune",
    detail: "2-3 articles sponsorisés ciblés :\n• L'Usine Nouvelle → cible B2B parfaite\n• CNews → bon rapport qualité/prix\n• 1 journal régional (Centre-Val de Loire)\n\nEffet : boost immédiat d'autorité",
  },
  {
    label: "ÉTAPE 2 — Récurrent (3-12 mois)",
    filled: false,
    color: "border-2 border-paf-jaune",
    borderColor: "border-paf-jaune",
    detail: "Netlinking mensuel : 3-5 liens/mois BTP\n• Batirama, Batiweb, Construction21, Le Moniteur\n• Cas clients comme contenu linkable\n\nEffet : montée progressive et durable",
  },
  {
    label: "ÉTAPE 3 — Institutionnel (6-18 mois)",
    filled: false,
    color: "border-2 border-paf-gris",
    borderColor: "border-paf-gris",
    detail: "• ADEME, Cerema\n• CCI locales, pôles de compétitivité\n\nEffet : crédibilité long terme",
  },
];

export default function StrategieAutoriteSection() {
  const [expanded, setExpanded] = useState<number | null>(null);

  return (
    <section className="py-24 px-6 bg-paf-blanc">
      <div className="max-w-3xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-5xl font-black text-paf-noir text-center mb-4"
        >
          Comment gagner en{" "}
          <span className="relative inline-block">
            autorité
            <span className="absolute bottom-1 left-0 w-full h-[5px] bg-paf-jaune" />
          </span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-paf-gris text-center text-lg mb-14"
        >
          On ne rattrapera pas CoolRoof France à court terme. L'objectif : devenir le n°2 crédible.
        </motion.p>

        <div className="relative pl-8">
          {/* Timeline line */}
          <motion.div
            initial={{ height: 0 }}
            whileInView={{ height: "100%" }}
            viewport={{ once: true }}
            transition={{ duration: 1.5 }}
            className="absolute left-3 top-0 w-0.5 bg-paf-jaune"
          />

          <div className="space-y-8">
            {steps.map((s, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 + i * 0.3 }}
                className="relative"
              >
                {/* Dot */}
                <div className={`absolute -left-5 top-1 w-4 h-4 rounded-full ${s.filled ? s.color : s.color}`} />

                <div
                  onClick={() => setExpanded(expanded === i ? null : i)}
                  className={`bg-paf-blanc border ${s.borderColor} rounded-xl p-5 cursor-pointer hover:shadow-md transition-shadow`}
                >
                  <h4 className="text-paf-noir font-bold text-sm">{s.label}</h4>
                  <AnimatePresence>
                    {expanded === i && (
                      <motion.p
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="text-paf-gris text-sm mt-3 whitespace-pre-line overflow-hidden"
                      >
                        {s.detail}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
