import { motion } from "framer-motion";

const columns = [
  {
    title: "CoolRoof France",
    badge: "Earned media massif",
    badgeStyle: "bg-paf-jaune text-paf-noir",
    border: "border-paf-card-border-dark",
    sources: ["liberation.fr", "bfmtv.com", "economie.gouv.fr", "radiofrance.fr", "futura-sciences.com", "engie.com", "totalenergies.fr", "arkema.com", "Nations Unies"],
    note: "Stratégie RP/médias agressive. Plusieurs années.",
  },
  {
    title: "Enercool",
    badge: "Startup médiatisée",
    badgeStyle: "bg-[hsl(0,0%,20%)] text-paf-blanc",
    border: "border-paf-card-border-dark",
    sources: ["ouest-france.fr", "francetvinfo.fr", "idealista.com", "crunchbase.com", "sciencepost.fr"],
    note: "Startup qui communique bien.",
  },
  {
    title: "Covalba",
    badge: "À construire",
    badgeStyle: "border border-dashed border-paf-jaune text-paf-jaune bg-transparent",
    border: "border-dashed border-paf-jaune",
    sources: ["actu.fr (DR 87)", "mesinfos.fr (DR 76)", "batirama.com (DR 70)", "hardware.fr (DR 65)"],
    note: "Pas de RP nationale. Pas d'institutionnels.",
  },
];

export default function SourcesLiensSection() {
  return (
    <section className="py-24 px-6 bg-paf-noir">
      <div className="max-w-5xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-5xl font-black text-paf-blanc text-center mb-12"
        >
          D'où viennent leurs liens ?
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-6">
          {columns.map((col, i) => (
            <motion.div
              key={col.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className={`bg-paf-card-dark rounded-2xl p-6 border ${col.border} ${i === 0 ? "md:row-span-1" : ""}`}
            >
              <span className={`text-xs font-bold px-3 py-1 rounded-full ${col.badgeStyle}`}>
                {col.badge}
              </span>
              <h3 className="text-paf-blanc font-bold text-lg mt-4 mb-4">{col.title}</h3>
              <ul className="space-y-1.5">
                {col.sources.map((s, j) => (
                  <motion.li
                    key={s}
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + j * 0.08 }}
                    className="text-paf-blanc text-sm font-medium"
                  >
                    • {s}
                  </motion.li>
                ))}
              </ul>
              <p className="text-paf-gris-clair text-xs mt-4">→ {col.note}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
