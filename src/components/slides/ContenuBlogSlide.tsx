import { motion } from "framer-motion";
import SlideLayout from "../SlideLayout";
import { FileDown, Scale, UtensilsCrossed, Film } from "lucide-react";

const themes = [
  {
    icon: FileDown,
    num: "05",
    titre: "Templates & modèles",
    note: "Priorité haute — volume fort, difficulté 0",
    exemples: [
      "modèle note de frais — 600/mois",
      "exemple note de frais — 450/mois",
      "note de frais à imprimer — 250/mois",
      "modèle NDF audiovisuel — terrain vierge",
    ],
    color: "hsl(51,100%,50%)",
  },
  {
    icon: Scale,
    num: "06",
    titre: "Réglementation & comptabilité",
    note: "Faible concurrence, trafic qualifié",
    exemples: [
      "remboursement note de frais — 250/mois",
      "comptabilisation note de frais — 200/mois",
      "note de frais TVA — 100/mois",
      "délai remboursement note de frais",
    ],
    color: "hsl(142,71%,45%)",
  },
  {
    icon: UtensilsCrossed,
    num: "07",
    titre: "Types de frais",
    note: "Trafic connexe élevé — audience large",
    exemples: [
      "frais de repas — 1 000/mois",
      "frais de déplacement — 450/mois",
      "frais professionnels — 1 200/mois",
      "indemnité repas — 200/mois",
    ],
    color: "#FF3366",
  },
  {
    icon: Film,
    num: "08",
    titre: "Secteur audiovisuel",
    note: "Capter l'audience cible en amont",
    exemples: [
      "intermittent du spectacle — 7 100/mois",
      "production audiovisuelle — 900/mois",
      "tournage film — 400/mois",
      "défraiement plateau — terrain vierge",
    ],
    color: "hsl(240,4%,75%)",
  },
];

export default function ContenuBlogSlide() {
  return (
    <SlideLayout bg="noir">
      <div className="flex flex-col justify-center h-full px-40">
        <div className="flex items-center gap-4 mb-6">
          <motion.div
            initial={{ opacity: 0, width: 0 }}
            animate={{ opacity: 1, width: 48 }}
            transition={{ duration: 0.4 }}
            className="h-[3px] bg-[#FF3366]"
          />
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.15 }}
            className="text-[#FF3366] text-[18px] font-black uppercase tracking-[0.3em]"
          >
            Niveau 03
          </motion.p>
        </div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-[52px] font-black mb-10 leading-tight"
        >
          Contenu{" "}
          <span className="paf-accent">blog & ressources</span>
        </motion.h2>

        <div className="grid grid-cols-2 gap-5">
          {themes.map((t, i) => {
            const Icon = t.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35 + i * 0.12 }}
                className="bg-[hsl(0,0%,9%)] border border-[hsl(0,0%,16%)] rounded-[20px] p-6 flex items-start gap-4"
              >
                <div
                  className="w-11 h-11 rounded-[10px] flex items-center justify-center flex-shrink-0"
                  style={{ background: `${t.color}15` }}
                >
                  <Icon className="w-5 h-5" style={{ color: t.color }} />
                </div>
                <div>
                  <p className="text-[18px] font-black mb-1">{t.titre}</p>
                  <p className="text-[14px] mb-3" style={{ color: t.color }}>{t.note}</p>
                  <ul className="space-y-1">
                    {t.exemples.map((ex, j) => (
                      <li key={j} className="flex items-center gap-2 text-[15px] text-[hsl(240,4%,60%)]">
                        <span className="w-1 h-1 rounded-full flex-shrink-0" style={{ background: t.color }} />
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
