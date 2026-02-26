import { useState } from "react";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "Audit", href: "#objectif" },
  { label: "Sémantique", href: "#semantique" },
  { label: "Autorité", href: "#autorite" },
  { label: "Plan d'action", href: "#plan" },
];

export default function Navigation() {
  const [open, setOpen] = useState(false);

  return (
    <motion.nav
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.4 }}
      className="fixed top-0 left-0 right-0 z-50 bg-paf-noir/95 backdrop-blur-md border-b border-paf-card-border-dark"
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
        <a href="#hero" className="text-paf-jaune font-black text-xl tracking-tight">
          PAF Studio
        </a>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-paf-blanc/80 hover:text-paf-jaune text-sm font-medium transition-colors"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#closing"
            className="bg-paf-jaune text-paf-noir font-bold text-sm px-5 py-2.5 rounded-lg hover:bg-paf-jaune/90 transition-colors"
          >
            Réserver un appel
          </a>
        </div>

        {/* Mobile toggle */}
        <button onClick={() => setOpen(!open)} className="md:hidden text-paf-blanc">
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          className="md:hidden bg-paf-noir border-t border-paf-card-border-dark px-6 pb-6 flex flex-col gap-4"
        >
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="text-paf-blanc/80 hover:text-paf-jaune text-sm font-medium"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#closing"
            onClick={() => setOpen(false)}
            className="bg-paf-jaune text-paf-noir font-bold text-sm px-5 py-2.5 rounded-lg text-center"
          >
            Réserver un appel
          </a>
        </motion.div>
      )}
    </motion.nav>
  );
}
