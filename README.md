# Weld n' Rust 4X4  site vitrine

Refonte du site Weld n' Rust 4X4 en **React 19 + TypeScript + Vite**, avec **Tailwind CSS v4**, **React Router** et **lucide-react** pour les icônes.

## Démarrage

```bash
npm install
npm run dev
```

Le site est disponible sur `http://localhost:5173`.

## Scripts

| Commande | Description |
| --- | --- |
| `npm run dev` | Serveur de développement Vite (HMR) |
| `npm run build` | Vérification TypeScript + build de production dans `dist/` |
| `npm run preview` | Prévisualisation du build de production |
| `npm run typecheck` | Vérification TypeScript seule |

## Structure

```
src/
├─ components/
│  ├─ builds/        # Spotlight + galerie filtrable de la page Réalisations
│  ├─ home/          # Sections de la page d'accueil
│  ├─ layout/        # Header sticky, footer, layout racine, gestion des ancres
│  ├─ services/      # Forfaits, onglets « spécialités », matrice tarifaire
│  └─ ui/            # Kit réutilisable : Button, Badge, Container, PageBanner…
├─ data/             # Contenus typés (véhicules, prestations, coordonnées)
├─ hooks/            # usePageMeta (titre + meta description par page)
├─ lib/              # Helper `cn`
├─ pages/            # HomePage, BuildsPage, ServicesPage, NotFoundPage
├─ App.tsx           # Routes
├─ index.css         # Design tokens Tailwind v4 (@theme) + base
└─ main.tsx
```

## Pages

- `/`  accueil : hero, crédibilité, services, réalisations (bento), atelier, contact + formulaire.
- `/services`  forfaits de maintenance, prestations spécialisées (onglets accessibles), estimations par série.
- `/builds`  fiche véhicule (spotlight) pilotée par la galerie, filtres par série, lien profond `?build=fj40`.
- `*`  page 404.

## Visuels

Les photos sont stockées dans `public/images/` (Wikimedia Commons, licences libres) et remplacent les URL Stitch expirées. Voir [`CREDITS.md`](./CREDITS.md) pour les auteurs et licences.

## Points techniques

- **Design tokens** centralisés dans `src/index.css` via `@theme` (couleurs, typographies, échelle de texte, easing) : les classes `bg-charcoal`, `text-on-sand`, `text-display-lg`… restent identiques à la maquette.
- **Données séparées de l'UI** : tout le contenu éditable est dans `src/data/`.
- **Accessibilité** : navigation clavier des onglets, `aria-*` sur les filtres et les panneaux, lien d'évitement, focus visible, `prefers-reduced-motion`.
- **Navigation mobile** : menu déroulant (absent de la maquette statique).
- **Ancres inter-pages** : `/#models`, `/#workshop`, `/#contact` fonctionnent depuis n'importe quelle route grâce à `ScrollManager`.
