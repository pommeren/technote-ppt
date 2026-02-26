

# PAF Studio — Présentation Interactive Audit SEO Covalba

Application web one-page scroll interactive présentant l'audit SEO de Covalba pour PAF Studio. 17 sections alternant fond noir/blanc, animations au scroll, navigation sticky.

---

## Design System

- **Fonds alternés** : Noir #0A0A0A / Blanc #FFFFFF selon le brief
- **Accent jaune** #FFD700 partout : soulignements épais décoratifs, boutons, bordures, icônes
- **Typo** : Inter Black titres (48-80px), Inter Regular corps (16-18px)
- **Cards** : border-radius 16px, fond #161616 sur noir, blanc bordure #E5E7EB sur blanc
- **Badges** : vert #22C55E, orange #F59E0B, rouge #FF3366
- **Animations** : Framer Motion + Intersection Observer pour triggers scroll

## Navigation

- Sticky top : fond noir, logo PAF gauche, liens sections, bouton jaune "Réserver un appel"
- Smooth scroll entre sections
- Responsive : empilé sur mobile

---

## Sections

### 1. Hero (NOIR)
Plein écran centré. Surtitre gris "AUDIT SEO — FÉVRIER 2026". Titre géant "Covalba : dépasser vos **concurrents** sur Google" (concurrents souligné jaune animé gauche→droite). Sous-titre gris. Flèche scroll bounce jaune.

### 2. Objectif de l'audit (BLANC)
Titre "Pourquoi cet audit ?". 3 cards horizontales : Constater 🔍, Comprendre ⚙️, Définir 🚀 avec icônes dans cercles jaunes. Stagger animation.

### 3. Les 3 piliers du SEO (NOIR)
3 cards expandables au clic (Technique ✅OK, Sémantique ⚠️Problème majeur, Autorité ⚠️Écart important). Hover = bordure jaune. Expand slide-down smooth.

### 4. Bonus GEO / IA (NOIR)
Card unique bordure jaune pointillée, badge "BONUS". Schéma SVG animé : Utilisateur → ChatGPT → Google → Votre site, flèches jaunes se dessinant progressivement.

### 5. Transition Sémantique (BLANC)
Surtitre jaune "PILIER SÉMANTIQUE". Grand titre "L'état des lieux" souligné jaune. Texte intro.

### 6. Volumes B2B vs B2C (BLANC)
3 barres horizontales animées (B2B jaune, Mixte noir, B2C gris). Texte explicatif + callout fond #FFFBEB bordure jaune.

### 7. Le problème central ⭐ (NOIR) — Section phare
Card URL centrale entourée de 8 pills colorés (vert/orange/rouge) reliés par lignes pointillées jaunes. Animation la plus élaborée : scale-in → pills un par un → pulse → texte → callout rouge.

### 8. Zoom Type toiture + Secteur B2B (BLANC)
2 tableaux côte à côte avec pastilles colorées 🟢🟠🔴. Callout solution landing pages. Tableaux slide-in, pastilles rouges pulsent.

### 9. Zoom Villes (NOIR)
Carte de France SVG avec 13 points colorés interactifs (tooltips). Liste scrollable à droite. Highlights aberrations en jaune. Sur mobile : liste seule.

### 10. Prix et CEE (BLANC)
Badge vert "FEATURED SNIPPET ✨". Check/cross liste. Tableau CEE + callout calculateur ROI.

### 11. Diagnostic sémantique (NOIR)
3 rangées Problème (card rouge) → flèche jaune → Solution (card verte). Animations stagger + slide-in.

### 12. Transition Autorité (BLANC)
Surtitre jaune "PILIER AUTORITÉ". Grand titre "Le poids des liens" souligné jaune. Fade-in dramatique.

### 13. Comparatif Backlinks (NOIR)
Tableau 4 concurrents + barres visuelles animées. Barre CoolRoof dominante visuellement. "canyon" souligné jaune.

### 14. Sources des liens (NOIR)
3 colonnes (CoolRoof France, Enercool, Covalba) avec noms médias en cascade. Colonne Covalba bordure pointillée "à construire".

### 15. Stratégie Autorité (BLANC)
Timeline verticale ligne jaune. 3 étapes : Quick wins (rempli), Récurrent (outline jaune), Institutionnel (outline gris). Cards expand au clic. Ligne se dessine au scroll.

### 16. Plan d'action récap (NOIR)
3 onglets interactifs (Sémantique, Autorité, GEO). Tab actif = fond jaune texte noir. Checkboxes visuelles. Slide horizontal entre tabs.

### 17. Closing (BLANC)
3 étapes numérotées dans cercles jaunes. Gros bouton CTA jaune "Réserver un appel stratégique" avec hover inversé. Logo PAF Studio centré.

---

## Technique

- **Framer Motion** pour toutes les animations (scroll-triggered, stagger, SVG path drawing)
- **Intersection Observer** via Framer Motion `whileInView`
- **Responsive** : layouts côte à côte desktop, empilé mobile, carte France → liste sur mobile
- **SVG inline** pour carte France et schéma GEO
- **Lazy sections** pour performance

