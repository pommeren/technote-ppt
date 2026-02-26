import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { ChevronRight, ChevronDown } from "lucide-react";
import SlideLayout from "../SlideLayout";
import pafLogo from "@/assets/paf-logo-black.png";

interface Row {
  label: string;
  amount: string;
  detail?: string;
  type?: "normal" | "subtotal" | "total-dark" | "total-yellow" | "spacer";
}

const rows: Row[] = [
  { label: "Refonte WordPress", amount: "4 000€", detail: "Home CRO, pages produits, industries, types de toiture, simulateur prix/CEE, devenir applicateur" },
  { label: "Templates Payload", amount: "1 000€", detail: "2 templates × 500€ (blog + villes)" },
  { label: "Pages villes (260 pages)", amount: "1 350€", detail: "260 pages × 5 min = 21,7h = 2,7j × 500€/j" },
  { label: "Articles blog (122 articles)", amount: "650€", detail: "122 articles × 5 min = 10,2h = 1,3j × 500€/j" },
  { label: "SOUS-TOTAL REFONTE", amount: "7 000€", type: "subtotal" },
  { label: "", amount: "", type: "spacer" },
  { label: "L'Usine Nouvelle", amount: "1 291€", detail: "Article sponsorisé — cible B2B parfaite" },
  { label: "CNews", amount: "826€", detail: "Article sponsorisé — bon rapport qualité/prix" },
  { label: "Le Dauphiné", amount: "1 162€", detail: "Article sponsorisé — presse régionale" },
  { label: "Temps homme publication", amount: "250€", detail: "Rédaction, optimisation, publication des 3 articles" },
  { label: "SOUS-TOTAL BOOST AUTORITÉ", amount: "3 529€", type: "subtotal" },
  { label: "", amount: "", type: "spacer" },
  { label: "TOTAL ONE SHOT", amount: "10 529€", type: "total-dark" },
  { label: "", amount: "", type: "spacer" },
  { label: "Netlinking", amount: "400€/mois", detail: "Achat de liens sur sites sectoriels BTP et blogs thématiques. Budget déposé sur carte virtuelle Wise, achats et factures au nom de la société." },
  { label: "Temps homme 25%", amount: "100€/mois", detail: "Rédaction et optimisation des articles netlinking" },
  { label: "TOTAL MENSUEL", amount: "500€/mois", type: "subtotal" },
  { label: "TOTAL ANNUEL (×12 mois)", amount: "6 000€/an", type: "subtotal" },
  { label: "", amount: "", type: "spacer" },
  { label: "TOTAL ANNÉE 1", amount: "16 529€", type: "total-yellow" },
];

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

function ExpandableRow({ row }: { row: Row }) {
  const [open, setOpen] = useState(false);
  const isClickable = !!row.detail && !row.type;

  if (row.type === "spacer") {
    return <tr><td colSpan={2} className="h-2" /></tr>;
  }

  const styles: Record<string, string> = {
    subtotal: "bg-[#F5F5F5] font-black text-[hsl(var(--paf-noir))]",
    "total-dark": "bg-[hsl(var(--paf-noir))] text-white font-black text-[20px]",
    "total-yellow": "bg-[hsl(var(--paf-jaune))] text-[hsl(var(--paf-noir))] font-black text-[22px]",
  };
  const rowStyle = row.type ? styles[row.type] || "" : "";

  return (
    <>
      <tr
        className={`${rowStyle} ${isClickable ? "cursor-pointer group hover:bg-[#FAFAFA] transition-colors" : ""} border-b border-[hsl(var(--border))]`}
        onClick={() => isClickable && setOpen(!open)}
      >
        <td className={`py-3.5 px-6 text-[17px] ${row.type ? "" : "font-medium"}`}>
          <span className="flex items-center gap-2">
            {isClickable && (
              <span className="text-[hsl(var(--paf-gris))] transition-transform duration-200 inline-flex" style={{ transform: open ? "rotate(90deg)" : "rotate(0deg)" }}>
                <ChevronRight size={16} />
              </span>
            )}
            {row.label}
          </span>
        </td>
        <td className={`py-3.5 px-6 text-[17px] text-right whitespace-nowrap ${row.type ? "" : "font-medium"}`}>{row.amount}</td>
      </tr>
      <AnimatePresence>
        {open && row.detail && (
          <tr>
            <td colSpan={2} className="bg-[#FAFAFA]">
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="overflow-hidden"
              >
                <p className="text-[15px] text-[hsl(var(--paf-gris))] pl-12 pr-6 py-3 leading-relaxed">{row.detail}</p>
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
        {/* Left column */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="flex-[3] flex flex-col justify-start px-16 pt-14 overflow-y-auto"
        >
          <p className="text-[18px] font-black tracking-[0.3em] uppercase text-[hsl(var(--paf-jaune))] mb-3">
            INVESTISSEMENT
          </p>
          <h2 className="text-[48px] font-black leading-[1.1] mb-6">
            Ce qu'on va <span className="paf-marker">construire</span>.
          </h2>

          <div className="rounded-xl overflow-hidden border border-[hsl(var(--border))] shadow-sm">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="bg-[hsl(var(--paf-noir))]">
                  <th className="py-3 px-6 text-[15px] font-bold text-white tracking-wide">Poste</th>
                  <th className="py-3 px-6 text-[15px] font-bold text-white text-right tracking-wide">Montant</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r, i) => <ExpandableRow key={`${r.label}-${i}`} row={r} />)}
              </tbody>
            </table>
          </div>

          {/* Options */}
          <div className="mt-4 mb-4">
            <button
              onClick={() => setOptionsOpen(!optionsOpen)}
              className="bg-[hsl(var(--paf-jaune))] text-[hsl(var(--paf-noir))] font-black text-[15px] px-5 py-2 rounded-full flex items-center gap-2 hover:brightness-95 transition-all"
            >
              OPTIONS
              <span className="transition-transform duration-200 inline-flex" style={{ transform: optionsOpen ? "rotate(90deg)" : "rotate(0deg)" }}>
                <ChevronRight size={14} />
              </span>
            </button>
            <AnimatePresence>
              {optionsOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden mt-2"
                >
                  <div className="rounded-xl overflow-hidden border border-[hsl(var(--border))]">
                    <table className="w-full border-collapse">
                      <tbody>
                        {optionRows.map((r) => <ExpandableRow key={r.label} row={r} />)}
                      </tbody>
                    </table>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>

        {/* Right column */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.6 }}
          className="flex-1 flex flex-col items-center justify-center pr-12"
        >
          <div className="border-l-4 border-[hsl(var(--paf-jaune))] bg-[hsl(var(--paf-callout))] px-7 py-7 rounded-r-xl mb-10">
            {inclus.map((item) => (
              <p key={item} className="text-[17px] mb-2.5 flex items-start gap-2">
                <span className="text-[hsl(var(--paf-success))] font-bold">✓</span> {item}
              </p>
            ))}
          </div>

          <img src={pafLogo} alt="PAF Studio" className="w-[120px] opacity-10" />
        </motion.div>
      </div>
    </SlideLayout>
  );
}
