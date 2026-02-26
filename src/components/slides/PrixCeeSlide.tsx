import { motion } from "framer-motion";
import SlideLayout from "../SlideLayout";

const ceeData = [
  { kw: "prime cee toiture", vol: "90", pos: "P11", color: "#F59E0B" },
  { kw: "bat en 112", vol: "50", pos: "P5", color: "#22C55E" },
  { kw: "peinture cool roof cee", vol: "50", pos: "P3", color: "#22C55E" },
  { kw: "décret tertiaire", vol: "50", pos: "P42", color: "#FF3366", note: "page Réunion !" },
  { kw: "RE2020", vol: "70", pos: "P29", color: "#FF3366" },
];

export default function PrixCeeSlide() {
  return (
    <SlideLayout bg="blanc">
      <div className="flex h-full px-40 py-16">
        {/* Left: Prix */}
        <div className="flex-1 flex flex-col justify-center pr-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-[56px] font-black mb-6"
          >
            Prix : une position{" "}
            <span className="relative inline-block">
              en or
              <span className="absolute bottom-1 left-0 w-full h-[8px] bg-[hsl(51,100%,50%)]" />
            </span>
          </motion.h2>

          <motion.span
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="inline-block w-fit bg-[#22C55E] text-white text-[18px] font-black px-5 py-2 rounded-full mb-8"
          >
            FEATURED SNIPPET ✨
          </motion.span>

          <div className="text-[22px] space-y-2 mb-8">
            <p className="font-bold">"cool roof prix" — 170/mois — <span className="text-[#22C55E]">Position 1</span></p>
            <p className="font-bold">"peinture cool roof prix m2" — 170/mois — <span className="text-[#22C55E]">Position 1</span></p>
          </div>

          <p className="text-[hsl(220,9%,46%)] text-[20px] mb-6 leading-relaxed">
            Covalba détient le Featured Snippet sur les requêtes prix. C'est exceptionnel.<br />
            <strong className="text-[hsl(0,0%,10%)]">MAIS</strong> la page qui ranke est toujours le même article blog.
          </p>

          <div className="space-y-2 text-[20px]">
            <p className="text-[#FF3366]">✗ Pas un article de 2 000 mots</p>
            <p className="font-medium">✓ Un simulateur / estimateur</p>
            <p className="font-medium">✓ Un formulaire de devis rapide</p>
            <p className="font-medium">✓ Un lien vers votre grille tarifaire</p>
          </div>
        </div>

        {/* Right: CEE */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
          className="w-[650px] flex flex-col justify-center"
        >
          <h3 className="text-[36px] font-black mb-6">CEE & financement</h3>
          <div className="border-2 border-[hsl(220,14%,91%)] rounded-[16px] overflow-hidden mb-8">
            <div className="grid grid-cols-3 bg-[hsl(0,0%,96%)] text-[16px] font-bold text-[hsl(220,9%,46%)] px-6 py-3">
              <span>Mot-clé</span><span>Vol.</span><span>Position</span>
            </div>
            {ceeData.map((r) => (
              <div key={r.kw} className="grid grid-cols-3 text-[20px] px-6 py-4 border-t border-[hsl(220,14%,91%)]">
                <span className="font-medium">{r.kw}</span>
                <span className="text-[hsl(220,9%,46%)]">{r.vol}</span>
                <span className="flex items-center gap-2">
                  <span className="w-[12px] h-[12px] rounded-full" style={{ background: r.color }} />
                  {r.pos} {r.note && <span className="text-[#FF3366] text-[14px] font-bold">{r.note}</span>}
                </span>
              </div>
            ))}
          </div>

          <div className="bg-[hsl(48,100%,96%)] border-l-[6px] border-[hsl(51,100%,50%)] rounded-[16px] p-6">
            <p className="text-[20px]">💡 Il manque un <strong>calculateur ROI</strong> : "Combien je paie, combien la CEE finance, quel est mon retour ?"</p>
          </div>
        </motion.div>
      </div>
    </SlideLayout>
  );
}
