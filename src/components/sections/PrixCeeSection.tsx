import { motion } from "framer-motion";

const ceeData = [
  { kw: "prime cee toiture", vol: "90", pos: "P11", color: "bg-paf-warning" },
  { kw: "bat en 112", vol: "50", pos: "P5", color: "bg-paf-success" },
  { kw: "peinture cool roof cee", vol: "50", pos: "P3", color: "bg-paf-success" },
  { kw: "décret tertiaire", vol: "50", pos: "P42 (page Réunion!)", color: "bg-paf-danger" },
  { kw: "RE2020", vol: "70", pos: "P29", color: "bg-paf-danger" },
];

export default function PrixCeeSection() {
  return (
    <section className="py-24 px-6 bg-paf-blanc">
      <div className="max-w-4xl mx-auto">
        {/* Prix bloc */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-5xl font-black text-paf-noir mb-6"
        >
          Prix : une position{" "}
          <span className="relative inline-block">
            en or
            <span className="absolute bottom-1 left-0 w-full h-[5px] bg-paf-jaune" />
          </span>
          ...
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="inline-block"
        >
          <span className="bg-paf-success text-paf-blanc text-xs font-bold px-3 py-1.5 rounded-full animate-pulse-soft">
            FEATURED SNIPPET ✨
          </span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-6 space-y-2 text-paf-noir text-sm"
        >
          <p className="font-semibold">"cool roof prix" — 170/mois — Position 1</p>
          <p className="font-semibold">"peinture cool roof prix m2" — 170/mois — Position 1</p>
          <p className="mt-4 text-paf-gris leading-relaxed">
            Covalba détient le Featured Snippet (la réponse directe de Google) sur les requêtes prix. C'est exceptionnel. MAIS la page qui ranke est toujours le même article blog.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-6 space-y-2 text-sm"
        >
          <p className="text-paf-noir">Quelqu'un qui cherche un prix veut :</p>
          {[
            { icon: "✗", text: "Pas un article de 2 000 mots", bad: true },
            { icon: "✓", text: "Un simulateur / estimateur", bad: false },
            { icon: "✓", text: "Un formulaire de devis rapide", bad: false },
            { icon: "✓", text: "Un lien vers votre grille tarifaire", bad: false },
          ].map((item, i) => (
            <motion.p
              key={i}
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 + i * 0.1 }}
              className={item.bad ? "text-paf-gris" : "text-paf-noir font-medium"}
            >
              <span className={item.bad ? "text-paf-danger" : "text-paf-success"}>{item.icon}</span> {item.text}
            </motion.p>
          ))}
        </motion.div>

        {/* CEE bloc */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-16"
        >
          <h3 className="text-2xl font-black text-paf-noir mb-6">CEE et financement : faire rêver le client</h3>
          <div className="border border-[hsl(220,14%,91%)] rounded-xl overflow-hidden">
            <div className="grid grid-cols-3 bg-[hsl(0,0%,96%)] text-xs font-semibold text-paf-gris px-4 py-2">
              <span>Mot-clé</span><span>Vol.</span><span>Position</span>
            </div>
            {ceeData.map((r) => (
              <div key={r.kw} className="grid grid-cols-3 text-sm px-4 py-2.5 border-t border-[hsl(220,14%,91%)]">
                <span className="text-paf-noir">{r.kw}</span>
                <span className="text-paf-gris">{r.vol}</span>
                <span className="flex items-center gap-1.5">
                  <span className={`w-2.5 h-2.5 rounded-full ${r.color}`} />
                  <span className="text-paf-noir text-xs">{r.pos}</span>
                </span>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-6 bg-paf-callout border-l-4 border-paf-jaune rounded-lg p-5"
        >
          <p className="text-paf-noir text-sm">💡 Il manque un calculateur ROI : "Combien je paie, combien la CEE finance, quel est mon retour ?"</p>
        </motion.div>
      </div>
    </section>
  );
}
