import { motion } from "framer-motion";
import SlideLayout from "../SlideLayout";

export default function StrategieSlide() {
  return (
    <SlideLayout bg="blanc">
      <div className="flex flex-col justify-center h-full px-40">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-[64px] font-black mb-4"
        >
          Comment gagner en{" "}
          <span className="paf-marker">autorité</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.15 }}
          className="text-[hsl(220,9%,46%)] text-[26px] mb-14 max-w-[900px]"
        >
          On ne rattrapera pas CoolRoof France à court terme.<br />
          L'objectif : devenir le <strong>n°2 crédible</strong>.
        </motion.p>

        <div className="relative pl-14">
          {/* Timeline line */}
          <motion.div
            initial={{ height: 0 }}
            animate={{ height: "100%" }}
            transition={{ duration: 1.2 }}
            className="absolute left-[22px] top-0 w-[3px] bg-[hsl(51,100%,50%)]"
          />

          <div className="space-y-10">
            {/* ÉTAPE 1 */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="relative"
            >
              <div className="absolute -left-[36px] top-6 w-[24px] h-[24px] rounded-full bg-[hsl(51,100%,50%)]" />
              <div className="bg-white border-2 border-[hsl(220,14%,91%)] rounded-[16px] p-8">
                <h4 className="text-[28px] font-black mb-5">ÉTAPE 1 — Boost initial</h4>
                <p className="text-[24px] text-[hsl(220,9%,36%)] mb-4">
                  Articles sponsorisés sur des gros médias :
                </p>
                <ul className="space-y-2 mb-5">
                  <li className="text-[24px] text-[hsl(220,9%,36%)]">• <strong>L'Usine Nouvelle</strong> → cible B2B parfaite</li>
                  <li className="text-[24px] text-[hsl(220,9%,36%)]">• <strong>CNews</strong> → bon rapport qualité/prix</li>
                  <li className="text-[24px] text-[hsl(220,9%,36%)]">• 1 journal régional</li>
                </ul>
                <p className="text-[24px] font-bold text-[hsl(51,100%,38%)]">
                  → Boost immédiat d'autorité + boost GEO (les IA citent ces sources)
                </p>
              </div>
            </motion.div>

            {/* ÉTAPE 2 */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6 }}
              className="relative"
            >
              <div className="absolute -left-[36px] top-6 w-[24px] h-[24px] rounded-full border-[3px] border-[hsl(51,100%,50%)] bg-white" />
              <div className="bg-white border-2 border-[hsl(220,14%,91%)] rounded-[16px] p-8">
                <h4 className="text-[28px] font-black mb-5">ÉTAPE 2 — Netlinking récurrent <span className="text-[hsl(220,9%,46%)] font-medium">(~500€/mois)</span></h4>
                <p className="text-[24px] text-[hsl(220,9%,36%)] mb-2">
                  Achat de liens sur des sites sectoriels BTP
                </p>
                <p className="text-[24px] text-[hsl(220,9%,36%)] mb-5">
                  et des blogs thématiques, tous les mois.
                </p>
                <p className="text-[24px] font-bold text-[hsl(51,100%,38%)]">
                  → Montée progressive et durable
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </SlideLayout>
  );
}
