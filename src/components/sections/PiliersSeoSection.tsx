import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const piliers = [
  {
    icon: "</>",
    badge: "✅ OK",
    badgeColor: "bg-paf-success",
    title: "Technique",
    summary: "Donner à Google la possibilité d'accéder à vos pages, de les comprendre et de les indexer.",
    detail: "Vitesse de chargement, balisage HTML, sitemap, architecture... C'est le socle invisible. Nous allons refondre le site. Toute la partie technique sera 100% optimisée.",
    highlight: false,
  },
  {
    icon: "✏️",
    badge: "⚠️ Problème majeur",
    badgeColor: "bg-paf-warning",
    title: "Sémantique",
    summary: "Rédiger des pages qui répondent à ce que cherchent vos clients. Le bon contenu, au bon format.",
    detail: "Ce n'est pas juste du texte. C'est la bonne page, avec le bon format, aligné avec l'intention de recherche. Un article de blog ne convertit pas quelqu'un qui cherche à acheter.\n→ C'est le problème central de Covalba.",
    highlight: true,
  },
  {
    icon: "🔗",
    badge: "⚠️ Écart important",
    badgeColor: "bg-paf-warning",
    title: "Autorité",
    summary: "Les liens que d'autres sites font vers le vôtre. 1 lien = 1 vote. Mais certains votes pèsent 100x plus.",
    detail: "Un article dans L'Usine Nouvelle vaut plus que 50 annuaires. CoolRoof France a des liens de Libération, BFM, le gouvernement. Covalba a beaucoup moins.\n→ Fossé important à combler progressivement.",
    highlight: false,
  },
];

export default function PiliersSeoSection() {
  const [expanded, setExpanded] = useState<number | null>(null);

  return (
    <section className="py-24 px-6 bg-paf-noir">
      <div className="max-w-5xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-5xl font-black text-paf-blanc text-center mb-4"
        >
          Les 3{" "}
          <span className="relative inline-block">
            piliers
            <span className="absolute bottom-1 left-0 w-full h-[5px] bg-paf-jaune" />
          </span>{" "}
          du SEO
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-paf-gris-clair text-center text-lg mb-16 max-w-2xl mx-auto"
        >
          Google évalue votre site sur 3 dimensions. Vos concurrents vous battent sur au moins 2 d'entre elles.
        </motion.p>

        <div className="grid gap-4">
          {piliers.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              onClick={() => setExpanded(expanded === i ? null : i)}
              className={`bg-paf-card-dark rounded-2xl p-6 md:p-8 cursor-pointer border transition-colors ${
                p.highlight ? "border-paf-jaune/50" : "border-paf-card-border-dark"
              } hover:border-paf-jaune`}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-4">
                  <span className="text-paf-jaune text-2xl">{p.icon}</span>
                  <div>
                    <h3 className="text-xl font-bold text-paf-blanc">{p.title}</h3>
                    <p className="text-paf-gris-clair text-sm mt-1">{p.summary}</p>
                  </div>
                </div>
                <span className={`${p.badgeColor} text-xs font-semibold px-3 py-1 rounded-full whitespace-nowrap ${
                  p.badgeColor === "bg-paf-success" ? "text-paf-blanc" : "text-paf-noir"
                }`}>
                  {p.badge}
                </span>
              </div>
              <AnimatePresence>
                {expanded === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <p className="text-paf-gris-clair text-sm mt-4 pt-4 border-t border-paf-card-border-dark whitespace-pre-line leading-relaxed">
                      {p.detail}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
