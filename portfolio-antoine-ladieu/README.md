# Portfolio — Antoine Ladieu

> Portfolio personnel · Développeur Full Stack & Data Scientist  
> Bachelor CPI option Dev · BTS SIO SLAM

---

## 🗂 Arborescence

```
portfolio-antoine-ladieu/
│
├── index.html                        ← Point d'entrée principal
│
└── assets/
    │
    ├── css/
    │   │
    │   ├── base/                     ← Fondations CSS (ordre de chargement important)
    │   │   ├── variables.css         ← Variables CSS (couleurs, fonts, spacing)
    │   │   ├── reset.css             ← Reset, classes globales (glass-card, btn, tag…)
    │   │   ├── animations.css        ← Keyframes & classes d'animation (reveal, fadeUp…)
    │   │   └── background.css        ← Effets de fond (mesh, grid, orbs, canvas, noise)
    │   │
    │   └── components/               ← Un fichier par section
    │       ├── nav.css               ← Navbar + curseur custom
    │       ├── hero.css              ← Section Hero + effet glitch
    │       ├── about.css             ← Section À propos + stats cards
    │       ├── skills.css            ← Compétences par catégorie + barres animées
    │       ├── experience.css        ← Timeline des expériences
    │       └── contact.css           ← Formulaire + liens + footer
    │
    └── js/
        ├── main.js                   ← Entry point — importe et initialise tous les modules
        ├── cursor.js                 ← Curseur custom avec anneau lag
        ├── particles.js              ← Réseau de particules (canvas)
        ├── reveal.js                 ← Apparition au scroll (IntersectionObserver)
        ├── skills.js                 ← Animation des barres de compétences
        └── nav.js                    ← Effet de fond de la navbar au scroll
```

---

## 🎨 Stack technique du site

| Technologie | Usage |
|-------------|-------|
| HTML5 sémantique | Structure |
| CSS3 (variables, backdrop-filter) | Glassmorphism, animations |
| JavaScript ES6 (modules) | Interactivité, canvas |
| Google Fonts (Syne + JetBrains Mono) | Typographie |

---

## 🚀 Lancer le projet

> ⚠️ Les modules ES6 (`type="module"`) nécessitent un serveur HTTP local.

```bash
# Option 1 — Extension VS Code : Live Server (clic droit → Open with Live Server)

# Option 2 — Python
python -m http.server 8080

# Option 3 — Node.js
npx serve .
```

Puis ouvrir `http://localhost:8080`

---

## ✏️ Personnaliser

- **LinkedIn / GitHub** → `index.html` section `#contact`
- **Ajouter une skill** → copier un bloc `.glass-card.skill-card` dans la bonne catégorie et ajuster `data-w` (0 à 1)
- **Couleurs** → `assets/css/base/variables.css`
- **Animations** → `assets/css/base/animations.css`

---

*Antoine Ladieu · Lyon, France · antoine.ladieu@gmail.com*
