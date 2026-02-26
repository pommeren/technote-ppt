import { motion } from "framer-motion";
import SlideLayout from "../SlideLayout";

export default function BonusGeoSlide() {
  return (
    <SlideLayout bg="noir">
      <div className="flex flex-col justify-center h-full px-40">
        <div className="bg-[hsl(0,0%,9%)] border-[3px] border-dashed border-[hsl(51,100%,50%)] rounded-[24px] p-14 max-w-[1400px] mx-auto">
          <span className="bg-[hsl(51,100%,50%)] text-[hsl(0,0%,4%)] text-[20px] font-black px-5 py-2 rounded-full">BONUS</span>
          <h3 className="text-[56px] font-black mt-6 mb-6">Les IA aussi utilisent Google</h3>
          <div className="text-[26px] leading-[1.7] text-[hsl(240,4%,65%)] space-y-4">
            <p>ChatGPT, Perplexity, Gemini... Ces IA recherchent des mots-clés sur Google pour répondre à leurs utilisateurs.</p>
            <p className="text-white text-[30px] font-bold">Être bien positionné en SEO = être recommandé par les IA.</p>
            <p>Les LLMs se basent aussi sur les <strong className="text-white">sites tiers</strong> (presse, comparatifs) et les <strong className="text-white">avis clients</strong>.</p>
          </div>

          {/* Flow diagram */}
          <div className="mt-10 flex items-center justify-center gap-6">
            {["Utilisateur", "ChatGPT", "Google", "Votre site"].map((label, i) => (
              <motion.div key={label} className="flex items-center gap-6">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.4 + i * 0.2 }}
                  className="w-[140px] h-[60px] border-2 border-[hsl(51,100%,50%)] rounded-[12px] flex items-center justify-center"
                >
                  <span className="text-[22px] font-bold text-white">{label}</span>
                </motion.div>
                {i < 3 && (
                  <motion.span
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.6 + i * 0.2 }}
                    className="text-[hsl(51,100%,50%)] text-[28px] font-bold"
                  >
                    →
                  </motion.span>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </SlideLayout>
  );
}
