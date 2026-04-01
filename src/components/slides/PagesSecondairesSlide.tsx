import { motion } from "framer-motion";
import SlideLayout from "../SlideLayout";
import { Smartphone, CheckSquare, BarChart2, GitCompare } from "lucide-react";

const categories = [
  {
    icon: Smartphone,
    titre: "Saisie & capture mobile",
    exemples: ["OCR note de frais (90/mois)", "photo justificatif application", "digitalisation note de frais", "note de frais sans papier"],
  },
  {
    icon: CheckSquare,
    titre: "Validation & workflow",
    exemples: ["justificatif note de frais (90/mois)", "avance sur frais (100/mois)", "circuit de validation note de frais", "approbation multi-niveaux dépenses"],
  },
  {
    icon: BarChart2,
    titre: "Export & suivi budgétaire",
    exemples: ["export FEC (40/mois)", "export comptable (100/mois)", "tableau de bord dépenses production", "contrôle budgétaire tournage"],
  },
  {
    icon: GitCompare,
    titre: "Comparatifs concurrents",
    exemples: ["comparatif logiciel note de frais (30/mois)", "Jenji vs N2F", "N2F comparatif", "Cleemy comparatif"],
  },
];

export default function PagesSecondairesSlide() {
  return (
    <SlideLayout bg="noir">
      <div className="flex flex-col justify-center h-full px-40">
        <div className="flex items-center gap-4 mb-6">
          <motion.div
            initial={{ opacity: 0, width: 0 }}
            animate={{ opacity: 1, width: 48 }}
            transition={{ duration: 0.4 }}
            className="h-[3px] bg-[hsl(142,71%,45%)]"
          />
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.15 }}
            className="text-[hsl(142,71%,45%)] text-[18px] font-black uppercase tracking-[0.3em]"
          >
            Niveau 02
          </motion.p>
        </div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-[56px] font-black mb-12 leading-tight"
        >
          Pages{" "}
          <span className="paf-accent">secondaires</span>
        </motion.h2>

        <div className="grid grid-cols-2 gap-6">
          {categories.map((cat, i) => {
            const Icon = cat.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35 + i * 0.12 }}
                className="bg-[hsl(0,0%,9%)] border border-[hsl(0,0%,16%)] rounded-[20px] p-7 flex items-start gap-5"
              >
                <div className="w-12 h-12 rounded-[12px] bg-[hsl(142,71%,45%,0.1)] flex items-center justify-center flex-shrink-0">
                  <Icon className="w-6 h-6 text-[hsl(142,71%,45%)]" />
                </div>
                <div>
                  <p className="text-[20px] font-black mb-3">{cat.titre}</p>
                  <ul className="space-y-1.5">
                    {cat.exemples.map((ex, j) => (
                      <li key={j} className="flex items-center gap-2.5 text-[17px] text-[hsl(240,4%,65%)]">
                        <span className="w-1.5 h-1.5 rounded-full bg-[hsl(142,71%,45%)] flex-shrink-0" />
                        {ex}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </SlideLayout>
  );
}
