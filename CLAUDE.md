# Projet - Site Asymis (Johan Brun, pentester web senior)

Site vitrine statique (HTML/CSS/JS, sans build). Importé depuis le projet
Claude Design « Site web pentesting senior ».

## Structure

Site multi-pages statique, URLs propres (dossier + `index.html`). Assets liés en
racine-absolu (`/styles.css`, `/main.js`) → servir depuis la racine du projet.

- `index.html` - accueil (maquette `7a`)
- `prestations/index.html` - index prestations
- `prestations/pentest-web-api/` - Pentest web & API (maquette `4a`, thème **sombre**)
- `prestations/appsec-externalisee/` - AppSec externalisée (`5a`)
- `prestations/mid-hack/` - Mid'Hack / atelier (`5b`)
- `prestations/audit-sur-mesure/` - Audit sur mesure (`5h`)
- `methode/` - Méthode (`5c`)
- `a-propos/` - À propos, Johan Brun (`5d`)
- `blog/` - Blog (`5e`)
- `contact/` - Contact / RDV + formulaire (`5f`) - **à brancher** (backend/Formspree)
- `pentest-web-nantes/` - landing SEO local (`5i`)
- `mentions-legales/` - mentions légales (`5g`)
- `styles.css` - système de styles global (grille suisse, filets 1px, tokens,
  nav/footer, primitives `.band`/`.rows`/`.chips`/`.breadcrumb`, variante `main.dark`)
- `main.js` - menu mobile
- `robots.txt`, `sitemap.xml`

Le CSS spécifique à une page vit dans un `<style>` inline de cette page (réutilise
les tokens de `styles.css`, ne les redéfinit pas).

### À compléter avant prod

- Formulaire `contact/` : brancher un backend (Formspree/serverless) - actuellement `action="#"`.
- `mentions-legales/` : renseigner l'hébergeur (placeholders `[nom]`, `[adresse]`).
- Le blog liste des articles mais les pages d'articles ne sont pas encore créées.

## Règles de copywriting

- **Ne jamais utiliser le pronom « on »** dans le contenu. Préférer « je »,
  « vous », ou l'impératif « nous » (ex. « Cadrons », « Prenons »).

## Direction retenue

- Style : « 3a » - grille suisse, filets fins, index numéroté.
- Police : Chakra Petch (titres/UI) + Instrument Sans (corps).
- Palette : ambre `#E69700`, ink `#161310`, fond crème `#f2ead4` (pages),
  `#f4f2ed` clair pour la page Pentest (4a) afin de la faire ressortir.

## Source

Toutes les pages sont dérivées du design canvas Claude Design
(`Accueil Asymis.dc.html`, projet « Site web pentesting senior »). Les options
non retenues du canvas (1a–3c, 6a–6e, 7b : explorations de style/police) ne sont
pas implémentées ; la direction retenue est `3a`/`7a`.
