import { motion } from "framer-motion";

const cards = [
  { icon: "🔍", title: "Constater", text: "Où en est Covalba vs ses concurrents sur les mots-clés qui génèrent des leads B2B." },
  { icon: "⚙️", title: "Comprendre", text: "Ce que les concurrents font de plus (ou de mieux) sur chaque pilier du SEO." },
  { icon: "🚀", title: "Définir", text: "Les actions concrètes pour les dépasser et générer plus de leads qualifiés." },
];

export default function ObjectifSection() {
  return (
    <section id="objectif" className="py-24 px-6 bg-paf-blanc">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-5xl font-black text-paf-noir text-center mb-4"
        >
          Pourquoi cet audit ?
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-paf-gris text-center text-lg mb-16 max-w-2xl mx-auto"
        >
          Pour dépasser vos concurrents en SEO, il faut comprendre ce qu'ils font de plus que vous. Sur chaque pilier.
        </motion.p>

        <div className="grid md:grid-cols-3 gap-6">
          {cards.map((c, i) => (
            <motion.div
              key={c.title}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="bg-paf-blanc border border-[hsl(220,14%,91%)] rounded-2xl p-8 text-center"
            >
              <div className="w-14 h-14 rounded-full bg-paf-jaune/20 flex items-center justify-center text-2xl mx-auto mb-5">
                {c.icon}
              </div>
              <h3 className="text-xl font-bold text-paf-noir mb-3">{c.title}</h3>
              <p className="text-paf-gris text-sm leading-relaxed">{c.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
