import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SlideLayout from "../SlideLayout";

const tabs = [
  {
    label: "Sémantique",
    groups: [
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
    groups: [
      { priority: "Court terme", items: ["2-3 articles sponsorisés (L'Usine Nouvelle, CNews, presse régionale)"] },
      { priority: "Moyen terme", items: ["Netlinking récurrent 3-5 liens/mois BTP", "Cas clients chiffrés (contenus linkables)"] },
      { priority: "Long terme", items: ["Relations institutionnelles (ADEME, Cerema, CCI)"] },
    ],
  },
  {
    label: "GEO (IA)",
    groups: [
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

export default function PlanActionSlide() {
  const [active, setActive] = useState(0);

  return (
    <SlideLayout bg="noir">
      <div className="flex flex-col justify-center h-full px-40">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-[72px] font-black mb-10 text-center"
        >
          Plan d'{" "}
          <span className="relative inline-block">
            action
            <span className="absolute bottom-2 left-0 w-full h-[8px] bg-[hsl(51,100%,50%)]" />
          </span>
        </motion.h2>

        {/* Tabs */}
        <div className="flex gap-3 justify-center mb-10">
          {tabs.map((t, i) => (
            <button
              key={t.label}
              onClick={() => setActive(i)}
              className={`px-8 py-3 rounded-[12px] text-[20px] font-black transition-colors ${
                active === i
                  ? "bg-[hsl(51,100%,50%)] text-[hsl(0,0%,4%)]"
                  : "bg-[hsl(0,0%,9%)] text-white border-2 border-[hsl(0,0%,16%)] hover:border-[hsl(51,100%,50%)]"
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
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -30 }}
            transition={{ duration: 0.25 }}
            className="bg-[hsl(0,0%,9%)] rounded-[20px] border-2 border-[hsl(0,0%,16%)] p-10"
          >
            {tabs[active].groups.map((g) => (
              <div key={g.priority} className="mb-8 last:mb-0">
                {g.priority && (
                  <p className="text-[hsl(240,4%,65%)] text-[16px] uppercase tracking-[4px] font-bold mb-4">{g.priority}</p>
                )}
                <div className="space-y-3">
                  {g.items.map((item, j) => (
                    <div key={j} className="flex items-start gap-4">
                      <span className="w-[22px] h-[22px] rounded-[6px] border-[3px] border-[hsl(51,100%,50%)] mt-0.5 shrink-0" />
                      <span className="text-[22px] leading-relaxed">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
            {tabs[active].highlight && (
              <p className="mt-6 text-[24px] font-black">
                <span className="relative inline-block">
                  {tabs[active].highlight}
                  <span className="absolute bottom-0 left-0 w-full h-[5px] bg-[hsl(51,100%,50%)]" />
                </span>
              </p>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </SlideLayout>
  );
}
