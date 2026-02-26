import { motion } from "framer-motion";
import SlideLayout from "../SlideLayout";

const steps = [
  {
    label: "ÉTAPE 1 — Quick wins (0-3 mois)",
    dotStyle: "bg-[hsl(51,100%,50%)]",
    items: ["L'Usine Nouvelle → cible B2B parfaite", "CNews → bon rapport qualité/prix", "1 journal régional (Centre-Val de Loire)"],
    effect: "Boost immédiat d'autorité",
  },
  {
    label: "ÉTAPE 2 — Récurrent (3-12 mois)",
    dotStyle: "border-[3px] border-[hsl(51,100%,50%)] bg-transparent",
    items: ["3-5 liens/mois BTP (Batirama, Batiweb, Construction21, Le Moniteur)", "Cas clients comme contenu linkable"],
    effect: "Montée progressive et durable",
  },
  {
    label: "ÉTAPE 3 — Institutionnel (6-18 mois)",
    dotStyle: "border-[3px] border-[hsl(240,4%,65%)] bg-transparent",
    items: ["ADEME, Cerema", "CCI locales, pôles de compétitivité"],
    effect: "Crédibilité long terme",
  },
];

export default function StrategieSlide() {
  return (
    <SlideLayout bg="blanc">
      <div className="flex flex-col justify-center h-full px-40">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-[64px] font-black mb-4"
        >
          Comment gagner en{" "}
          <span className="relative inline-block">
            autorité
            <span className="absolute bottom-2 left-0 w-full h-[8px] bg-[hsl(51,100%,50%)]" />
          </span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.15 }}
          className="text-[hsl(220,9%,46%)] text-[24px] mb-12"
        >
          On ne rattrapera pas CoolRoof France à court terme. L'objectif : devenir le n°2 crédible.
        </motion.p>

        <div className="relative pl-12">
          {/* Timeline line */}
          <motion.div
            initial={{ height: 0 }}
            animate={{ height: "100%" }}
            transition={{ duration: 1.2 }}
            className="absolute left-4 top-0 w-[3px] bg-[hsl(51,100%,50%)]"
          />

          <div className="space-y-8">
            {steps.map((s, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + i * 0.3 }}
                className="relative"
              >
                <div className={`absolute -left-[26px] top-4 w-[22px] h-[22px] rounded-full ${s.dotStyle}`} />
                <div className="bg-white border-2 border-[hsl(220,14%,91%)] rounded-[16px] p-7">
                  <h4 className="text-[24px] font-black mb-4">{s.label}</h4>
                  <ul className="space-y-2 mb-4">
                    {s.items.map((item) => (
                      <li key={item} className="text-[20px] text-[hsl(220,9%,46%)]">• {item}</li>
                    ))}
                  </ul>
                  <p className="text-[18px] font-bold text-[hsl(51,100%,40%)]">→ {s.effect}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </SlideLayout>
  );
}
