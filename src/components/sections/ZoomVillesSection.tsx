import { motion } from "framer-motion";

const villes = [
  { ville: "Nantes", vol: "70/mois", kd: "KD 0", pos: "Absent", color: "bg-paf-danger", note: "Quick win absolu. Zéro concurrence." },
  { ville: "Lyon", vol: "50/mois", kd: "KD 26", pos: "P89", color: "bg-paf-danger" },
  { ville: "Bordeaux", vol: "40/mois", kd: "KD 19", pos: "P42", color: "bg-paf-danger" },
  { ville: "Paris", vol: "30/mois", kd: "KD 16", pos: "P48", color: "bg-paf-danger", aberration: "/blog/refroidir-data-center" },
  { ville: "Marseille", vol: "20/mois", kd: "KD 14", pos: "Absent", color: "bg-paf-danger" },
  { ville: "Toulouse", vol: "20/mois", kd: "KD 17", pos: "P9", color: "bg-paf-warning" },
  { ville: "Grenoble", vol: "20/mois", kd: "KD 14", pos: "P4", color: "bg-paf-success" },
  { ville: "Haute-Savoie", vol: "40/mois", kd: "KD 6", pos: "P3", color: "bg-paf-success" },
  { ville: "Savoie", vol: "50/mois", kd: "KD 6", pos: "P6", color: "bg-paf-warning" },
  { ville: "Montpellier", vol: "20/mois", kd: "KD 14", pos: "P90", color: "bg-paf-danger" },
  { ville: "Strasbourg", vol: "—", kd: "KD 19", pos: "P65", color: "bg-paf-danger", aberration: "/blog/cool-roof-la-reunion" },
  { ville: "Rouen", vol: "20/mois", kd: "KD 10", pos: "Absent", color: "bg-paf-danger" },
  { ville: "Lille", vol: "—", kd: "KD 18", pos: "Absent", color: "bg-paf-danger" },
];

export default function ZoomVillesSection() {
  return (
    <section className="py-24 px-6 bg-paf-noir">
      <div className="max-w-5xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-5xl font-black text-paf-blanc mb-4"
        >
          Cool roof +{" "}
          <span className="relative inline-block">
            ville
            <span className="absolute bottom-1 left-0 w-full h-[5px] bg-paf-jaune" />
          </span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-paf-gris-clair text-lg mb-10"
        >
          Des quick wins inexploités. KD souvent {"<"} 20. Certaines villes à KD 0.
        </motion.p>

        <div className="bg-paf-card-dark rounded-2xl border border-paf-card-border-dark overflow-hidden max-h-[500px] overflow-y-auto">
          {villes.map((v, i) => (
            <motion.div
              key={v.ville}
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="flex items-center gap-3 px-5 py-3 border-b border-paf-card-border-dark last:border-0"
            >
              <span className={`w-2.5 h-2.5 rounded-full ${v.color} ${v.color === "bg-paf-danger" ? "animate-pulse-soft" : ""}`} />
              <span className="text-paf-blanc font-semibold text-sm min-w-[100px]">{v.ville}</span>
              <span className="text-paf-gris-clair text-xs">{v.vol}</span>
              <span className="text-paf-gris-clair text-xs">{v.kd}</span>
              <span className="text-paf-blanc text-xs font-medium">{v.pos}</span>
              {v.aberration && (
                <span className="text-paf-jaune text-xs font-bold ml-auto">→ {v.aberration}</span>
              )}
              {v.note && (
                <span className="text-paf-jaune text-xs ml-auto">{v.note}</span>
              )}
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-6 bg-[hsl(0,0%,10%)] border-l-4 border-paf-jaune rounded-lg p-5 space-y-2"
        >
          <p className="text-paf-blanc text-sm">🚨 Strasbourg ranke via <span className="text-paf-jaune font-bold">"Cool roof La Réunion"</span>. Paris ranke via un article sur les <span className="text-paf-jaune font-bold">data centers</span>.</p>
          <p className="text-paf-blanc text-sm">💡 Solution : 13 landing pages CRO ville par ville. Cas clients locaux, zone d'intervention, formulaire de devis.</p>
        </motion.div>
      </div>
    </section>
  );
}
