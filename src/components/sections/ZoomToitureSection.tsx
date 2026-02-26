import { motion } from "framer-motion";

const Dot = ({ color }: { color: string }) => (
  <span className={`inline-block w-2.5 h-2.5 rounded-full ${color}`} />
);

const tableToiture = [
  { kw: "bac acier", vol: "50", pos: "P16", color: "bg-paf-warning" },
  { kw: "toiture plate", vol: "70", pos: "Absent", color: "bg-paf-danger" },
  { kw: "fibrociment", vol: "50", pos: "P10", color: "bg-paf-warning" },
  { kw: "membrane bitumineuse", vol: "70", pos: "P4", color: "bg-paf-success" },
  { kw: "tuiles ciment", vol: "50", pos: "P63", color: "bg-paf-danger" },
];

const tableSecteur = [
  { kw: "bâtiment industriel", vol: "70", pos: "Absent", color: "bg-paf-danger" },
  { kw: "bâtiment tertiaire", vol: "70", pos: "P3", color: "bg-paf-success" },
  { kw: "bâtiment logistique", vol: "70", pos: "P11", color: "bg-paf-warning" },
  { kw: "agricole", vol: "50", pos: "P38", color: "bg-paf-danger" },
  { kw: "ERP", vol: "50", pos: "P25", color: "bg-paf-danger" },
];

function DataTable({ title, data, direction }: { title: string; data: typeof tableToiture; direction: "left" | "right" }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: direction === "left" ? -30 : 30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      className="flex-1"
    >
      <h4 className="text-paf-noir font-bold text-sm mb-3">{title}</h4>
      <div className="border border-[hsl(220,14%,91%)] rounded-xl overflow-hidden">
        <div className="grid grid-cols-3 bg-[hsl(0,0%,96%)] text-xs font-semibold text-paf-gris px-4 py-2">
          <span>Mot-clé</span><span>Vol.</span><span>Position</span>
        </div>
        {data.map((r, i) => (
          <motion.div
            key={r.kw}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="grid grid-cols-3 text-sm px-4 py-2.5 border-t border-[hsl(220,14%,91%)]"
          >
            <span className="text-paf-noir">{r.kw}</span>
            <span className="text-paf-gris">{r.vol}</span>
            <span className="flex items-center gap-1.5"><Dot color={r.color} /> <span className="text-paf-noir text-xs">{r.pos}</span></span>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

export default function ZoomToitureSection() {
  return (
    <section className="py-24 px-6 bg-paf-blanc">
      <div className="max-w-5xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-5xl font-black text-paf-noir mb-4"
        >
          Cœur de{" "}
          <span className="relative inline-block">
            cible B2B
            <span className="absolute bottom-1 left-0 w-full h-[5px] bg-paf-jaune" />
          </span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-paf-gris text-sm mb-10"
        >
          Ces recherches sont faites par des professionnels avec un budget. 600 recherches/mois de leads ultra qualifiés.
        </motion.p>

        <div className="flex flex-col md:flex-row gap-6 mb-4">
          <p className="text-xs text-paf-gris">🟢 Top 5 &nbsp; 🟠 P6-P20 &nbsp; 🔴 P20+ ou absent</p>
        </div>

        <div className="flex flex-col md:flex-row gap-6">
          <DataTable title="Type de toiture" data={tableToiture} direction="left" />
          <DataTable title="Secteur B2B" data={tableSecteur} direction="right" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="mt-8 bg-paf-callout border-l-4 border-paf-jaune rounded-lg p-5"
        >
          <p className="text-paf-noir text-sm">
            💡 Solution : créer 10 landing pages CRO dédiées (5 types de toiture + 5 secteurs) avec formulaire de devis, cas clients et zone d'intervention.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
