import { motion } from "framer-motion";

const data = [
  { name: "Covalba", total: 62, domaines: 48, dr: 28.5, dr70: 9, actifs: 44, pct: 17, color: "bg-paf-jaune" },
  { name: "CoolRoof FR", total: 354, domaines: 217, dr: 44.4, dr70: 99, actifs: 288, pct: 100, color: "bg-paf-blanc" },
  { name: "Enercool", total: 172, domaines: 122, dr: 43.0, dr70: 30, actifs: 150, pct: 49, color: "bg-paf-gris-clair" },
  { name: "MonToitFrais", total: 32, domaines: 24, dr: 19.8, dr70: 1, actifs: 15, pct: 9, color: "bg-[hsl(0,0%,33%)]" },
];

export default function ComparatifBacklinksSection() {
  return (
    <section className="py-24 px-6 bg-paf-noir">
      <div className="max-w-5xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-5xl font-black text-paf-blanc text-center mb-12"
        >
          Covalba <span className="text-paf-jaune">vs</span> concurrents
        </motion.h2>

        {/* Table */}
        <div className="bg-paf-card-dark rounded-2xl border border-paf-card-border-dark overflow-x-auto mb-10">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-paf-gris-clair text-xs border-b border-paf-card-border-dark">
                <th className="p-4 text-left font-medium" />
                {data.map(d => <th key={d.name} className="p-4 text-right font-medium">{d.name}</th>)}
              </tr>
            </thead>
            <tbody className="text-paf-blanc">
              {[
                { label: "Total backlinks", key: "total" as const },
                { label: "Domaines uniques", key: "domaines" as const },
                { label: "DR moyen", key: "dr" as const },
                { label: "Liens DR ≥ 70", key: "dr70" as const },
                { label: "Liens actifs (200)", key: "actifs" as const },
              ].map((row, i) => (
                <motion.tr
                  key={row.label}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="border-b border-paf-card-border-dark last:border-0"
                >
                  <td className="p-4 text-paf-gris-clair text-xs">{row.label}</td>
                  {data.map(d => <td key={d.name} className="p-4 text-right font-medium">{d[row.key]}</td>)}
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Bars */}
        <div className="space-y-3">
          {data.map((d, i) => (
            <div key={d.name} className="flex items-center gap-3">
              <span className="text-paf-blanc text-xs w-28 text-right">{d.name}</span>
              <div className="flex-1 h-5 bg-paf-card-dark rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${d.pct}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.2, ease: "easeOut", delay: i * 0.15 }}
                  className={`h-full ${d.color} rounded-full`}
                />
              </div>
              <span className="text-paf-gris-clair text-xs w-10">{d.total}</span>
            </div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 1 }}
          className="text-paf-gris-clair text-sm mt-10 text-center"
        >
          CoolRoof France a un profil 6x supérieur en volume et incomparablement meilleur en qualité. Ce n'est pas un fossé, c'est un{" "}
          <span className="relative inline-block text-paf-blanc font-bold">
            canyon
            <span className="absolute bottom-0 left-0 w-full h-[4px] bg-paf-jaune" />
          </span>
          .
        </motion.p>
      </div>
    </section>
  );
}
