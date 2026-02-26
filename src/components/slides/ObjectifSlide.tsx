import { motion } from "framer-motion";
import SlideLayout from "../SlideLayout";

const cards = [
  { icon: "🔍", title: "Constater", text: "Où en est Covalba vs ses concurrents sur les mots-clés qui génèrent des leads B2B." },
  { icon: "⚙️", title: "Comprendre", text: "Ce que les concurrents font de plus (ou de mieux) sur chaque pilier du SEO." },
  { icon: "🚀", title: "Définir", text: "Les actions concrètes pour les dépasser et générer plus de leads qualifiés." },
];

export default function ObjectifSlide() {
  return (
    <SlideLayout bg="blanc">
      <div className="flex flex-col justify-center h-full px-40">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-[72px] font-black mb-6"
        >
          Pourquoi cet audit ?
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-[hsl(220,9%,46%)] text-[26px] mb-16 max-w-[1100px] leading-relaxed"
        >
          Pour dépasser vos concurrents en SEO, il faut comprendre ce qu'ils font de plus que vous. Sur chaque pilier.
        </motion.p>

        <div className="grid grid-cols-3 gap-10">
          {cards.map((c, i) => (
            <motion.div
              key={c.title}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + i * 0.15 }}
              className="bg-white border-2 border-[hsl(220,14%,91%)] rounded-[20px] p-10"
            >
              <div className="w-[72px] h-[72px] rounded-full bg-[hsl(51,100%,50%)]/20 flex items-center justify-center text-[36px] mb-6">
                {c.icon}
              </div>
              <h3 className="text-[32px] font-black mb-4">{c.title}</h3>
              <p className="text-[hsl(220,9%,46%)] text-[22px] leading-relaxed">{c.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </SlideLayout>
  );
}
