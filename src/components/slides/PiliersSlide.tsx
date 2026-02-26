import { motion } from "framer-motion";
import SlideLayout from "../SlideLayout";

const piliers = [
  {
    icon: "</>",
    badge: "✅ OK",
    badgeBg: "bg-[hsl(142,71%,45%)]",
    title: "Technique",
    summary: "Donner à Google la possibilité d'accéder à vos pages, de les comprendre et de les indexer.",
    detail: "Vitesse, balisage HTML, sitemap, architecture... Le socle sera 100% optimisé avec la refonte.",
    highlight: false,
  },
  {
    icon: "✏️",
    badge: "⚠️ Problème majeur",
    badgeBg: "bg-[hsl(51,100%,50%)]",
    title: "Sémantique",
    summary: "Le bon contenu, au bon format, aligné avec l'intention de recherche.",
    detail: "→ C'est le problème central de Covalba. Un article de blog ne convertit pas quelqu'un qui cherche à acheter.",
    highlight: true,
  },
  {
    icon: "🔗",
    badge: "⚠️ Écart important",
    badgeBg: "bg-[hsl(51,100%,50%)]",
    title: "Autorité",
    summary: "1 lien = 1 vote. Mais certains votes pèsent 100x plus.",
    detail: "CoolRoof France a des liens de Libération, BFM, le gouvernement. Covalba a beaucoup moins.",
    highlight: false,
  },
];

export default function PiliersSlide() {
  return (
    <SlideLayout bg="noir">
      <div className="flex flex-col justify-center h-full px-40">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-[72px] font-black mb-4"
        >
          Les 3{" "}
          <span className="relative inline-block">
            piliers
            <span className="absolute bottom-2 left-0 w-full h-[8px] bg-[hsl(51,100%,50%)]" />
          </span>{" "}
          du SEO
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.15 }}
          className="text-[hsl(240,4%,65%)] text-[24px] mb-14"
        >
          Vos concurrents vous battent sur au moins 2 d'entre elles.
        </motion.p>

        <div className="grid grid-cols-3 gap-8">
          {piliers.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + i * 0.15 }}
              className={`bg-[hsl(0,0%,9%)] rounded-[20px] p-8 border-2 ${
                p.highlight ? "border-[hsl(51,100%,50%)]/60" : "border-[hsl(0,0%,16%)]"
              }`}
            >
              <div className="flex items-center justify-between mb-5">
                <span className="text-[hsl(51,100%,50%)] text-[36px]">{p.icon}</span>
                <span className={`${p.badgeBg} text-[14px] font-bold px-4 py-1.5 rounded-full ${
                  p.badgeBg.includes("142") ? "text-white" : "text-[hsl(0,0%,4%)]"
                }`}>
                  {p.badge}
                </span>
              </div>
              <h3 className="text-[36px] font-black mb-4">{p.title}</h3>
              <p className="text-[hsl(240,4%,65%)] text-[20px] leading-relaxed mb-4">{p.summary}</p>
              <p className="text-white/80 text-[18px] leading-relaxed border-t border-[hsl(0,0%,16%)] pt-4">{p.detail}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </SlideLayout>
  );
}
