# SetupDesk — site statique autonome

Version **HTML / CSS / JavaScript** prête à déployer, **sans Node.js, pnpm ni Vite**.

## Contenu

| Fichier | Description |
|---------|-------------|
| `index.html` | Accueil |
| `article.html` | Guide d'achat SEO |
| `category.html` | Catalogue produits |
| `compare.html` | Comparatifs |
| `generator.html` | Générateur de setup |
| `about.html` | À propos |
| `contact.html` | Contact |
| `guide-*.html` (×10) | Guides SEO individuels |
| `article.html` | Hub — liste de tous les guides |
| `style.css` | Styles (design system dark / RGB) |
| `script.js` | Interactions (menu, recherche, favoris, FAQ, etc.) |
| `sitemap.xml` / `robots.txt` | SEO |
| `favicon.svg` | Icône |

## Prévisualisation locale

Ouvrez `index.html` dans le navigateur, ou lancez un serveur statique :

```powershell
cd "C:\Users\user\Documents\HTML site perso\SetupDesk\site"
python -m http.server 8080
```

Puis ouvrez http://localhost:8080

## Déploiement

Uploadez **tout le contenu** de ce dossier à la racine de votre hébergeur (Netlify, GitHub Pages, OVH, etc.).

- Les liens internes sont **relatifs** (`category.html`, `style.css`, …).
- Les polices et icônes passent par **CDN** (Google Fonts, jsDelivr).
- Aucune commande `npm` / `pnpm` n'est nécessaire.

## Source

Extrait depuis `artifacts/setupdesk/` du monorepo SetupDesk (version développement Replit / Vite).

Pour modifier le site en production, éditez les fichiers ici ou resynchronisez depuis `artifacts/setupdesk/` puis réappliquez les chemins relatifs.
