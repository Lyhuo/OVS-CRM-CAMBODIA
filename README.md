# OVS CRM Cambodia - Agriculture Report

A full-stack web app with no build step.

| Layer | What | Where |
|---|---|---|
| Frontend | HTML, CSS and plain JavaScript (charts and maps drawn as SVG) | `index.html`, `assets/`, `src/` |
| Backend | Firebase Authentication (email and password) and Cloud Firestore | `src/js/services/`, `firebase/` |
| Hosting | GitHub Pages, deployed by GitHub Actions | `.github/workflows/pages.yml` |

## Folder map

```
ovs-crm/
├─ index.html                      Page shell: menu, header, filter bar, script order
├─ .nojekyll                       Tells GitHub Pages to serve files as they are
├─ .gitignore                      Keeps customer Excel/CSV files out of Git
├─ firebase.json  .firebaserc      Firebase CLI settings (project ovs-crm-cambodia-de299)
├─ firebase/
│  └─ firestore.rules              Database security rules (copy into the Firebase console)
├─ .github/workflows/pages.yml     Deploys the site to GitHub Pages on every push
├─ assets/
│  ├─ css/                         base, case-report, components, auth-nav, visuals
│  └─ img/                         Kubota logo, crop logo, favicon
├─ src/js/
│  ├─ config/firebase-config.js    Your Firebase web app settings
│  ├─ services/firebase.js         Sign-in, members, saving and loading records
│  ├─ core/                        utils, charts, table, shared components
│  ├─ data/                        sample data, Cambodia province map
│  ├─ pages/                       one file per report page (see below)
│  └─ app/                         state, sign-in and roles, edit, menu, export, upload, share
└─ docs/
   ├─ SETUP.md                     Step by step: Firebase and GitHub
   ├─ ROLES-AND-DATA.md            Roles, Firestore data model, security
   └─ ADD-A-PAGE.md                How to add or change a report page
```

## Pages (`src/js/pages/`)

| File | Menu group | Page |
|---|---|---|
| `1-usage.js` | Situation Customer | Product Usage Location |
| `2-hiring.js` | Situation Customer | Agricultural Hiring |
| `3-yield.js` | Situation Customer | Crop Price and Agriculture |
| `4-crop-price.js` | Agri - Price and goods | Crop Price 2018-Present |
| `5-fuel.js` | Agri - Price and goods | Fuel Price 2022-2025 |
| `6-fertilizer.js` | Agri - Price and goods | Fertilizer Price 2023-2026 |
| `7-area.js` | Agri - Price and goods | Agri-Cultivated Area 2024 |
| `8-kubota-app.js` | Kubota App | Competitor Location Area |
| `9-water.js` | Water Levels | Water Levels of Main Rivers |
| `10-case-report.js` | Report Salesforces | Case Report |

Start with `docs/SETUP.md`.
