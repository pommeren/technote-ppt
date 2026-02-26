import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const rows = [
  {
    problem: "1 article blog = toutes les requêtes",
    solution: "Pages dédiées par intention (type toiture, secteur, ville, prix, CEE)",
  },
  {
    problem: "Format blog = 0 conversion",
    solution: "Landing pages CRO (formulaires, simulateurs, cas clients, CTA)",
  },
  {
    problem: "Mauvaises URLs qui rankent (La Réunion pour Strasbourg, Data center pour Paris)",
    solution: "Nouvelles pages ciblées + redirections",
  },
];

export default function DiagnosticSemantiqueSection() {
  return (
    <section className="py-24 px-6 bg-paf-noir">
      <div className="max-w-5xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-5xl font-black text-paf-blanc text-center mb-16"
        >
          <span className="relative inline-block">
            Diagnostic
            <span className="absolute bottom-1 left-0 w-full h-[5px] bg-paf-jaune" />
          </span>{" "}
          sémantique
        </motion.h2>

        <div className="space-y-6">
          {rows.map((r, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="flex flex-col md:flex-row items-stretch gap-4"
            >
              <div className="flex-1 bg-[hsl(345,30%,10%)] border-l-4 border-paf-danger rounded-xl p-5">
                <p className="text-paf-danger text-xs font-bold mb-1">Problème</p>
                <p className="text-paf-blanc text-sm">{r.problem}</p>
              </div>
              <div className="flex items-center justify-center text-paf-jaune">
                <ArrowRight className="rotate-90 md:rotate-0" size={24} />
              </div>
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 + i * 0.2 }}
                className="flex-1 bg-[hsl(142,30%,10%)] border-l-4 border-paf-success rounded-xl p-5"
              >
                <p className="text-paf-success text-xs font-bold mb-1">Solution</p>
                <p className="text-paf-blanc text-sm">{r.solution}</p>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
