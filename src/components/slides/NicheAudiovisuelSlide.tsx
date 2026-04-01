import { motion } from "framer-motion";
import SlideLayout from "../SlideLayout";
import { MapPin } from "lucide-react";

const keywords = [
  "notes de frais audiovisuel",
  "note de frais tournage",
  "note de frais intermittent",
  "logiciel production audiovisuelle",
  "gestion dépenses film",
  "logiciel note de frais tournage",
  "note de frais cinéma",
  "gestion note de frais audiovisuel",
];

export default function NicheAudiovisuelSlide() {
  return (
    <SlideLayout bg="noir">
      <div className="flex flex-col justify-center h-full px-40">
        <div className="flex items-center gap-4 mb-6">
          <motion.div
            initial={{ opacity: 0, width: 0 }}
            animate={{ opacity: 1, width: 48 }}
            transition={{ duration: 0.4 }}
            className="h-[3px] bg-[hsl(51,100%,50%)]"
          />
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.15 }}
            className="text-[hsl(51,100%,50%)] text-[18px] font-black uppercase tracking-[0.3em]"
          >
            La niche cible
          </motion.p>
        </div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-[56px] font-black mb-4 leading-tight"
        >
          Audiovisuel —{" "}
          <span className="paf-accent">terrain vierge</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-[20px] text-[hsl(240,4%,65%)] mb-10"
        >
          Volume Ahrefs : <span className="text-white font-bold">0</span> sur tous les mots-clés spécifiques au secteur. Aucun concurrent ne crée ce contenu.
        </motion.p>

        <div className="grid grid-cols-2 gap-5">
          {keywords.map((kw, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4 + i * 0.07 }}
              className="bg-[hsl(0,0%,9%)] border border-[hsl(0,0%,16%)] rounded-[14px] px-6 py-4 flex items-center justify-between"
            >
              <div className="flex items-center gap-3">
                <MapPin className="w-4 h-4 text-[hsl(51,100%,50%)] flex-shrink-0" />
                <p className="text-[19px] font-medium">"{kw}"</p>
              </div>
              <span className="text-[15px] font-black text-[hsl(240,4%,40%)] bg-[hsl(0,0%,13%)] px-3 py-1 rounded-full ml-4 flex-shrink-0">
                Volume : 0
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </SlideLayout>
  );
}
