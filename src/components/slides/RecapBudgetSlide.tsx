import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import SlideLayout from "../SlideLayout";

interface Row {
  label: string;
  amount: string;
  detail?: string;
  type?: "normal" | "subtotal" | "total-dark" | "total-yellow";
}

const refonteRows: Row[] = [
  { label: "Refonte WordPress", amount: "4 000€", detail: "Home CRO, pages produits, industries, types de toiture, simulateur prix/CEE, devenir applicateur" },
  { label: "Templates Payload", amount: "1 000€", detail: "2 templates × 500€ (blog + villes)" },
  { label: "Pages villes (260 pages)", amount: "1 350€", detail: "260 pages × 5 min = 21,7h = 2,7j × 500€/j" },
  { label: "Articles blog (122 articles)", amount: "650€", detail: "122 articles × 5 min = 10,2h = 1,3j × 500€/j" },
  { label: "SOUS-TOTAL REFONTE", amount: "7 000€", type: "subtotal" },
];

const autoriteRows: Row[] = [
  { label: "L'Usine Nouvelle", amount: "1 291€", detail: "Article sponsorisé — cible B2B parfaite" },
  { label: "CNews", amount: "826€", detail: "Article sponsorisé — bon rapport qualité/prix" },
  { label: "Le Dauphiné", amount: "1 162€", detail: "Article sponsorisé — presse régionale" },
  { label: "Temps homme publication", amount: "250€", detail: "Rédaction, optimisation, publication des 3 articles" },
  { label: "SOUS-TOTAL BOOST AUTORITÉ", amount: "3 529€", type: "subtotal" },
];

const totalOneShotRow: Row = { label: "TOTAL ONE SHOT", amount: "10 529€", type: "total-dark" };

const mensuelRows: Row[] = [
  { label: "Netlinking", amount: "400€/mois", detail: "Achat de liens sur sites sectoriels BTP et blogs thématiques. Budget déposé sur carte virtuelle Wise, achats et factures au nom de la société." },
  { label: "Temps homme 25%", amount: "100€/mois", detail: "Rédaction et optimisation des articles netlinking" },
  { label: "TOTAL MENSUEL (×12 mois)", amount: "6 000€/an", type: "subtotal" },
];

const totalAnneeRow: Row = { label: "TOTAL ANNÉE 1", amount: "16 529€", type: "total-yellow" };

const optionRows: Row[] = [
  { label: "Traduction 79 articles", amount: "250€", detail: "79 pages × 3 min = 4h = 0,5j × 500€/j" },
  { label: "Lead form simulateur HubSpot", amount: "500 à 1 000€", detail: "Estimation économies + prime CEE, selon complexité" },
];

const inclus = [
  "Rapport personnalisé interactif",
  "Rapport mensuel par email",
  "Point oral tous les 3 mois",
  "Engagement 12 mois",
];

function TableRow({ row }: { row: Row }) {
  const [open, setOpen] = useState(false);
  const isClickable = !!row.detail && !row.type;

  const bgClass = row.type === "subtotal" ? "bg-[#F5F5F5]" : row.type === "total-dark" ? "bg-[hsl(var(--paf-noir))]" : row.type === "total-yellow" ? "bg-[hsl(var(--paf-jaune))]" : "";
  const textClass = row.type === "total-dark" ? "text-white" : row.type === "total-yellow" ? "text-[hsl(var(--paf-noir))]" : "";
  const fontClass = row.type ? "font-black" : "font-medium";

  return (
    <>
      <tr
        className={`${bgClass} ${textClass} ${isClickable ? "cursor-pointer hover:bg-[#F0F0F0] transition-colors" : ""}`}
        onClick={() => isClickable && setOpen(!open)}
      >
        <td className={`py-3 px-5 text-[18px] ${fontClass}`}>
          {isClickable && <span className="mr-2 inline-block w-4 text-center">{open ? "▾" : "▸"}</span>}
          {row.label}
        </td>
        <td className={`py-3 px-5 text-[18px] ${fontClass} text-right`}>{row.amount}</td>
      </tr>
      <AnimatePresence>
        {open && row.detail && (
          <tr>
            <td colSpan={2} className="px-5 pb-3">
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="overflow-hidden"
              >
                <p className="text-[16px] text-[hsl(var(--paf-gris))] pl-9 py-2 leading-relaxed">{row.detail}</p>
              </motion.div>
            </td>
          </tr>
        )}
      </AnimatePresence>
    </>
  );
}

export default function RecapBudgetSlide() {
  const [optionsOpen, setOptionsOpen] = useState(false);

  return (
    <SlideLayout bg="blanc">
      <div className="flex h-full">
        {/* Left: table */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="flex-1 flex flex-col justify-center px-20 overflow-y-auto"
        >
          <p className="text-[20px] font-black tracking-[0.3em] uppercase text-[hsl(var(--paf-jaune))] mb-4">
            INVESTISSEMENT
          </p>
          <h2 className="text-[56px] font-black leading-[1.1] mb-8">
            Ce qu'on va{" "}
            <span className="paf-marker">construire</span>.
          </h2>

          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="bg-[hsl(var(--paf-noir))] text-white">
                <th className="py-3 px-5 text-[16px] font-bold rounded-tl-lg">Poste</th>
                <th className="py-3 px-5 text-[16px] font-bold text-right rounded-tr-lg">Montant</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[hsl(var(--border))]">
              {refonteRows.map((r) => <TableRow key={r.label} row={r} />)}
              {autoriteRows.map((r) => <TableRow key={r.label} row={r} />)}
              <TableRow row={totalOneShotRow} />
              {mensuelRows.map((r) => <TableRow key={r.label} row={r} />)}
              <TableRow row={totalAnneeRow} />
            </tbody>
          </table>

          {/* Options badge */}
          <div className="mt-6">
            <button
              onClick={() => setOptionsOpen(!optionsOpen)}
              className="bg-[hsl(var(--paf-jaune))] text-[hsl(var(--paf-noir))] font-black text-[16px] px-6 py-2 rounded-full"
            >
              OPTIONS {optionsOpen ? "▾" : "▸"}
            </button>
            <AnimatePresence>
              {optionsOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden mt-3"
                >
                  <table className="w-full border-collapse">
                    <tbody className="divide-y divide-[hsl(var(--border))]">
                      {optionRows.map((r) => <TableRow key={r.label} row={r} />)}
                    </tbody>
                  </table>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>

        {/* Right: callout */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.6 }}
          className="w-[380px] flex items-center pr-16"
        >
          <div className="border-l-4 border-[hsl(var(--paf-jaune))] bg-[hsl(var(--paf-callout))] px-8 py-8 rounded-r-xl">
            {inclus.map((item) => (
              <p key={item} className="text-[18px] mb-3 flex items-start gap-2">
                <span className="text-[hsl(var(--paf-success))]">✓</span> {item}
              </p>
            ))}
          </div>
        </motion.div>
      </div>
    </SlideLayout>
  );
}
