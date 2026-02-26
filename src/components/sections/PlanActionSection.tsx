import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const tabs = [
  {
    label: "Sémantique",
    content: [
      {
        priority: "Priorité haute",
        items: [
          "5 pages par type de toiture (bac acier, plate, fibrociment, membrane, tuiles)",
          "5 pages par secteur B2B (industriel, tertiaire, logistique, agricole, ERP)",
          "Page prix/devis avec simulateur",
          "Page CEE/financement avec calculateur ROI",
        ],
      },
      {
        priority: "Priorité moyenne",
        items: [
          "13 pages par ville (landing pages CRO)",
          "Optimisation pages existantes (étanchéité, avis, comparatif)",
          "Redirections mauvaises URLs",
        ],
      },
    ],
    highlight: "~25 pages à créer",
  },
  {
    label: "Autorité",
    content: [
      {
        priority: "Court terme",
        items: ["2-3 articles sponsorisés (L'Usine Nouvelle, CNews, presse régionale)"],
      },
      {
        priority: "Moyen terme",
        items: ["Netlinking récurrent 3-5 liens/mois BTP", "Cas clients chiffrés (contenus linkables)"],
      },
      {
        priority: "Long terme",
        items: ["Relations institutionnelles (ADEME, Cerema, CCI)"],
      },
    ],
  },
  {
    label: "GEO (IA)",
    content: [
      {
        priority: "",
        items: [
          "Maîtriser la e-réputation (avis Google, réponses)",
          "Les articles sponsorisés servent aussi le GEO",
          "Publier des données chiffrées (les IA adorent les sources)",
        ],
      },
    ],
  },
];

export default function PlanActionSection() {
  const [active, setActive] = useState(0);

  return (
    <section id="plan" className="py-24 px-6 bg-paf-noir">
      <div className="max-w-4xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-5xl font-black text-paf-blanc text-center mb-12"
        >
          Plan d'{" "}
          <span className="relative inline-block">
            action
            <span className="absolute bottom-1 left-0 w-full h-[5px] bg-paf-jaune" />
          </span>
        </motion.h2>

        {/* Tabs */}
        <div className="flex gap-2 mb-8 justify-center">
          {tabs.map((t, i) => (
            <button
              key={t.label}
              onClick={() => setActive(i)}
              className={`px-5 py-2.5 rounded-lg text-sm font-bold transition-colors ${
                active === i
                  ? "bg-paf-jaune text-paf-noir"
                  : "bg-paf-card-dark text-paf-blanc border border-paf-card-border-dark hover:border-paf-jaune"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.25 }}
            className="bg-paf-card-dark rounded-2xl border border-paf-card-border-dark p-6 md:p-8"
          >
            {tabs[active].content.map((group) => (
              <div key={group.priority} className="mb-6 last:mb-0">
                {group.priority && (
                  <p className="text-paf-gris-clair text-xs uppercase tracking-widest mb-3">{group.priority}</p>
                )}
                <div className="space-y-2.5">
                  {group.items.map((item, j) => (
                    <motion.div
                      key={j}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: j * 0.08 }}
                      className="flex items-start gap-3"
                    >
                      <span className="w-4 h-4 rounded border-2 border-paf-jaune mt-0.5 shrink-0" />
                      <span className="text-paf-blanc text-sm">{item}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            ))}
            {tabs[active].highlight && (
              <p className="mt-4 text-paf-blanc font-bold text-sm">
                <span className="relative inline-block">
                  {tabs[active].highlight}
                  <span className="absolute bottom-0 left-0 w-full h-[4px] bg-paf-jaune" />
                </span>
              </p>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
