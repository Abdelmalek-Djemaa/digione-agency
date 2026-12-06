# Site DigiOne — guide de reprise et de déploiement

Ce document s'adresse à l'ingénieur qui vérifie et met en ligne le site.
La documentation technique complète (en anglais) est dans [README.md](README.md) ;
le backend optionnel est décrit dans [supabase/README.md](supabase/README.md).

## 1. Le projet en bref

- Site vitrine multilingue de DigiOne Agency : **français** (à la racine), **arabe** (`/ar/`, mise en page de droite à gauche) et **anglais** (`/en/`).
- **React 19 + TypeScript + Vite + Tailwind CSS 4.** Chaque page est **pré-générée en HTML statique** (223 pages : titres, descriptions, Open Graph, données structurées), puis rendue interactive dans le navigateur.
- Hébergement **statique** : aucun serveur Node n'est nécessaire en production.
- **Backend optionnel** (Supabase) pour enregistrer les demandes et utiliser l'espace d'administration `/admin/`. Sans backend, les formulaires orientent vers WhatsApp.

## 2. Prérequis

- Node.js **22.18 ou plus récent** (Node 24 LTS conseillé ; le projet a été construit et testé avec Node 26) et npm. Les scripts de build sont en TypeScript (`scripts/*.ts`) et exécutés directement par Node, ce qui demande au moins la version 22.18.

## 3. Vérifier en local

```bash
npm install          # installe les dépendances (package-lock.json fourni)
npm run dev          # site en développement : http://localhost:5173
npm run demo         # même chose + backend de démonstration : essayer /admin/ et le formulaire
npm run build        # contrôle TypeScript, build et pré-rendu de toutes les pages dans dist/
npm run preview      # version de production : http://localhost:4173
npm run check:links  # vérifie qu'aucun lien interne de dist/ n'est cassé
```

En mode démo, le mot de passe de l'admin s'affiche sur l'écran de connexion ; les données restent dans le navigateur. Ce mode n'existe pas dans le build de production.

Points à contrôler : les trois langues et le passage de l'une à l'autre, l'affichage mobile, la recherche du catalogue (`/services/`), le formulaire `/demande/` (validation, envoi), les pages services et la page 404.

## 4. À compléter avant la mise en ligne

Tout se règle dans **un seul fichier : `src/config/site.ts`**. Aucune coordonnée n'a été inventée : tant qu'un champ est vide, le site affiche « Bientôt disponible ».

| Champ | Exemple | Rôle |
| --- | --- | --- |
| `whatsappNumber` | `213550123456` (chiffres uniquement) | Tous les boutons WhatsApp |
| `siteUrl` | `https://www.domaine-de-l-agence.dz` | URL canoniques, hreflang, `sitemap.xml`, aperçus sur les réseaux sociaux |
| `email`, `phone` | — | Page Contact, pied de page |
| `social.*` | URL complètes | Instagram, Facebook, TikTok, LinkedIn |
| `location`, `hours` | par langue | Page Contact |
| `address.locality` | facultatif | Référencement local (Google) |

Autres points :

- **Tarifs** : tous les services sont « Sur devis ». Pour afficher un prix, voir `price` dans `src/data/catalog.ts` (ou l'admin si le backend est activé).
- **Textes** : ils sont dans `src/locales/{fr,ar,en}/`. Quelques affirmations sont à faire confirmer par l'agence (liste dans le README, section *Points to confirm*).
- **Juridique** : faire relire la politique de confidentialité et les conditions générales, et vérifier les obligations de la loi 18-07 (déclaration auprès de l'ANPDP, données hébergées hors d'Algérie si un backend étranger est utilisé).

Après toute modification : `npm run build`.

## 5. Déployer

Paramètres communs à tous les hébergeurs :

- commande de build : `npm run build` ;
- dossier à publier : `dist` ;
- version de Node : 22.18 ou plus (24 conseillé).

**Option A — Netlify (gratuit, recommandé).** Importer le dépôt Git (*Add new site → Import an existing project*) avec les paramètres ci-dessus. Sans dépôt Git, on peut aussi glisser le dossier `dist/` sur Netlify Drop. Les en-têtes de sécurité et de cache sont déjà fournis (`public/_headers`).

**Option B — Cloudflare Pages ou Vercel.** Mêmes paramètres ; la page 404 (`dist/404.html`) est utilisée automatiquement.

**Option C — Hébergement mutualisé (Apache / cPanel).** Exécuter `npm run build` en local, puis envoyer **le contenu** de `dist/` (y compris le fichier caché `.htaccess`) à la racine du site, par FTP ou par le gestionnaire de fichiers.

**Option D — cPanel (Application Node.js / Phusion Passenger).**
Le fichier de démarrage `server.js` sert directement le build pré-rendu (`dist/`). Dans **cPanel → Setup Node.js App → Create Application** :
- **Node.js version** : `22.23.5` (ou toute version `>= 22.18`)
- **Application mode** : `Production`
- **Application root** : dossier du projet sur le serveur (ex. `digione-agency`)
- **Application URL** : votre domaine (ex. `digione-dz.com`)
- **Application startup file** : `server.js`

Ensuite, dans le terminal cPanel (ou l'environnement virtuel de l'app) :
```bash
npm install --include=dev
npm run build
```
(`--include=dev` est nécessaire si `NODE_ENV=production` est actif, afin d'installer Vite et TypeScript pour le build.) Enfin, cliquer sur **Restart** dans cPanel.

Ensuite :

1. Brancher le nom de domaine et activer le HTTPS (automatique sur Netlify, Cloudflare et Vercel).
2. Renseigner `siteUrl` dans `src/config/site.ts`, reconstruire et redéployer : `sitemap.xml`, les URL canoniques et les liens hreflang sont alors générés.
3. Déclarer le site dans Google Search Console et y soumettre `https://<domaine>/sitemap.xml`.

## 6. Backend optionnel (demandes enregistrées + espace admin)

Suivre [supabase/README.md](supabase/README.md) (en français) : création du projet Supabase, migration SQL, premier administrateur, notifications Telegram / e-mail. Puis définir chez l'hébergeur, et dans `.env.local` pour le développement :

```bash
VITE_SUPABASE_URL=https://<projet>.supabase.co
VITE_SUPABASE_ANON_KEY=<clé anon / publishable>
```

Reconstruire et redéployer. La clé `service_role` ne doit **jamais** être mise dans le site.

Le backend n'a pas encore été exécuté sur un vrai projet Supabase (le schéma SQL a été relu, pas exécuté) : prévoir un test de bout en bout (envoi d'une demande avec pièce jointe, connexion admin, changement de statut) avant d'annoncer le site.

## 7. Bonnes pratiques de passation

- Créer les comptes (nom de domaine, hébergeur, Supabase) **au nom de l'agence**, puis inviter l'ingénieur comme collaborateur ; ne jamais échanger de mots de passe par e-mail ou WhatsApp.
- Versionner le projet avec Git (un fichier `.gitignore` est fourni) et déployer depuis le dépôt : chaque modification est alors tracée et mise en ligne automatiquement.
