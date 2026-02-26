import { motion } from "framer-motion";
import SlideLayout from "../SlideLayout";

const Dot = ({ color }: { color: string }) => (
  <span className="inline-block w-[14px] h-[14px] rounded-full" style={{ background: color }} />
);

const tableToiture = [
  { kw: "bac acier", vol: "50", pos: "P16", color: "#F59E0B" },
  { kw: "toiture plate", vol: "70", pos: "Absent", color: "#FF3366" },
  { kw: "fibrociment", vol: "50", pos: "P10", color: "#F59E0B" },
  { kw: "membrane bitumineuse", vol: "70", pos: "P4", color: "#22C55E" },
  { kw: "tuiles ciment", vol: "50", pos: "P63", color: "#FF3366" },
];

const tableSecteur = [
  { kw: "bâtiment industriel", vol: "70", pos: "Absent", color: "#FF3366" },
  { kw: "bâtiment tertiaire", vol: "70", pos: "P3", color: "#22C55E" },
  { kw: "bâtiment logistique", vol: "70", pos: "P11", color: "#F59E0B" },
  { kw: "agricole", vol: "50", pos: "P38", color: "#FF3366" },
  { kw: "ERP", vol: "50", pos: "P25", color: "#FF3366" },
];

function DataTable({ title, data, delay }: { title: string; data: typeof tableToiture; delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      className="flex-1"
    >
      <h4 className="text-[28px] font-black mb-5">{title}</h4>
      <div className="border-2 border-[hsl(220,14%,91%)] rounded-[16px] overflow-hidden">
        <div className="grid grid-cols-3 bg-[hsl(0,0%,96%)] text-[16px] font-bold text-[hsl(220,9%,46%)] px-6 py-3">
          <span>Mot-clé</span><span>Vol.</span><span>Position</span>
        </div>
        {data.map((r) => (
          <div key={r.kw} className="grid grid-cols-3 text-[20px] px-6 py-4 border-t border-[hsl(220,14%,91%)]">
            <span className="font-medium">{r.kw}</span>
            <span className="text-[hsl(220,9%,46%)]">{r.vol}</span>
            <span className="flex items-center gap-2"><Dot color={r.color} /> {r.pos}</span>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

export default function ZoomToitureSlide() {
  return (
    <SlideLayout bg="blanc">
      <div className="flex flex-col justify-center h-full px-40">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-[64px] font-black mb-4"
        >
          Cœur de{" "}
          <span className="relative inline-block">
            cible B2B
            <span className="absolute bottom-2 left-0 w-full h-[8px] bg-[hsl(51,100%,50%)]" />
          </span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.15 }}
          className="text-[hsl(220,9%,46%)] text-[24px] mb-12"
        >
          600 recherches/mois de leads ultra qualifiés avec un budget.
        </motion.p>

        <div className="flex gap-12">
          <DataTable title="Type de toiture" data={tableToiture} delay={0.3} />
          <DataTable title="Secteur B2B" data={tableSecteur} delay={0.5} />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="mt-10 bg-[hsl(48,100%,96%)] border-l-[6px] border-[hsl(51,100%,50%)] rounded-[16px] p-7"
        >
          <p className="text-[22px]">💡 Solution : créer <strong>10 landing pages CRO dédiées</strong> (5 types de toiture + 5 secteurs) avec formulaire de devis, cas clients et zone d'intervention.</p>
        </motion.div>
      </div>
    </SlideLayout>
  );
}
