import { motion } from "framer-motion";

export default function BonusGeoSection() {
  return (
    <section className="pb-24 px-6 bg-paf-noir">
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-paf-card-dark border-2 border-dashed border-paf-jaune rounded-2xl p-8 md:p-10"
        >
          <span className="bg-paf-jaune text-paf-noir text-xs font-bold px-3 py-1 rounded-full">BONUS</span>
          <h3 className="text-2xl font-black text-paf-blanc mt-4 mb-4">Les IA aussi utilisent Google</h3>
          <div className="text-paf-gris-clair text-sm leading-relaxed space-y-3">
            <p>ChatGPT, Perplexity, Gemini... Ces IA recherchent des mots-clés sur Google et Bing pour répondre à leurs utilisateurs.</p>
            <p className="text-paf-blanc font-semibold">Être bien positionné en SEO = être recommandé par les IA.</p>
            <p>Les LLMs se basent aussi sur :</p>
            <ul className="list-disc list-inside space-y-1">
              <li>Les sites tiers (presse, comparatifs, articles sponsorisés)</li>
              <li>Les avis clients et la e-réputation</li>
            </ul>
            <p>→ Levier : être bien référencé + acheter des articles dans les bons médias + maîtriser votre e-réputation.</p>
          </div>

          {/* SVG schema */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="mt-8"
          >
            <svg viewBox="0 0 600 120" className="w-full max-w-lg mx-auto" fill="none">
              {/* Nodes */}
              {[
                { x: 60, label: "Utilisateur" },
                { x: 220, label: "ChatGPT" },
                { x: 380, label: "Google" },
                { x: 540, label: "Votre site" },
              ].map((n, i) => (
                <g key={n.label}>
                  <motion.circle
                    cx={n.x} cy={50} r={28}
                    stroke="hsl(51, 100%, 50%)" strokeWidth={2} fill="none"
                    initial={{ pathLength: 0 }}
                    whileInView={{ pathLength: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.3 }}
                  />
                  <text x={n.x} y={54} textAnchor="middle" fill="white" fontSize="10" fontWeight="600">
                    {n.label}
                  </text>
                </g>
              ))}
              {/* Arrows */}
              {[
                { x1: 90, x2: 190 },
                { x1: 250, x2: 350 },
                { x1: 410, x2: 510 },
              ].map((a, i) => (
                <motion.line
                  key={i}
                  x1={a.x1} y1={50} x2={a.x2} y2={50}
                  stroke="hsl(51, 100%, 50%)" strokeWidth={2}
                  initial={{ pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.8 + i * 0.3 }}
                  markerEnd="url(#arrow)"
                />
              ))}
              <defs>
                <marker id="arrow" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
                  <path d="M0,0 L8,3 L0,6" fill="hsl(51, 100%, 50%)" />
                </marker>
              </defs>
            </svg>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
