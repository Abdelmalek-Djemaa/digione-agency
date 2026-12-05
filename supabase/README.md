# Backend Supabase (optionnel) — DigiOne Agency

> **English summary.** The website works without any backend: forms fall back to WhatsApp and `/admin/`
> only shows a "not configured" notice. To enable the admin dashboard (requests, testimonials, portfolio,
> FAQ, services, contact settings): create a Supabase project, run `migrations/20261126000000_init.sql`,
> disable public sign-ups, create an admin user and insert it into `public.admin_users`, then set
> `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` (publishable/anon key, never the service_role key) in
> `.env.local` and in your hosting provider, and rebuild. Optional: deploy `functions/notify-new-request`
> (`supabase functions deploy notify-new-request --no-verify-jwt`) and call it from a Database Webhook on
> `INSERT` into `requests`, with an `x-webhook-secret` header, to get Telegram and/or e-mail alerts.
> Personal data is involved: check your obligations under Algerian law 18-07 before going live.

Ce dossier contient tout le nécessaire pour activer l'espace d'administration du site :

| Fichier | Rôle |
| --- | --- |
| `migrations/20261126000000_init.sql` | Tables, sécurité (RLS), fonctions et espaces de stockage de fichiers. |
| `functions/notify-new-request/index.ts` | Fonction (facultative) qui prévient l'équipe à chaque nouvelle demande, par Telegram et/ou e-mail. |

Le backend est **facultatif**. Sans lui, le site fonctionne normalement (voir [Sans backend](#sans-backend)).

---

## Sommaire

1. [Créer le projet Supabase](#1-créer-le-projet-supabase)
2. [Appliquer la migration](#2-appliquer-la-migration)
3. [Désactiver les inscriptions publiques](#3-désactiver-les-inscriptions-publiques)
4. [Créer le premier administrateur](#4-créer-le-premier-administrateur)
5. [Connecter le site](#5-connecter-le-site)
6. [Vérifier](#6-vérifier)
7. [Notifications (optionnel)](#7-notifications-optionnel)
8. [Sécurité](#sécurité)
9. [Protection des données personnelles](#protection-des-données-personnelles)
10. [Exploitation courante](#exploitation-courante)
11. [Sans backend](#sans-backend) · [Mode démo](#mode-démo-développement) · [Dépannage](#dépannage)

> Les intitulés du tableau de bord Supabase évoluent régulièrement : si un menu cité ici a changé de nom,
> cherchez l'option équivalente.

---

## 1. Créer le projet Supabase

1. Créez un compte sur [supabase.com](https://supabase.com) puis un **nouveau projet**.
2. Choisissez un mot de passe de base de données robuste et conservez-le dans un gestionnaire de mots de passe.
3. Choisissez la **région** d'hébergement. Supabase n'a pas de région en Algérie : lisez la section
   [Protection des données personnelles](#protection-des-données-personnelles) avant de décider.

## 2. Appliquer la migration

**Option A — SQL Editor (le plus simple)**

1. Ouvrez **SQL Editor** → **New query**.
2. Collez tout le contenu de `migrations/20261126000000_init.sql`, puis cliquez sur **Run**.

Le script peut être relancé sans danger (il ne recrée pas les tables existantes).

**Option B — Supabase CLI**

```bash
npx supabase login
npx supabase init            # seulement si supabase/config.toml n'existe pas encore
npx supabase link --project-ref <REF_DU_PROJET>
npx supabase db push
```

Le script crée :

- les tables `requests`, `testimonials`, `portfolio_items`, `faqs`, `service_overrides`, `site_settings`
  et `admin_users`, avec la sécurité au niveau des lignes (RLS) activée partout ;
- la fonction `is_admin()` et la fonction `get_public_content()` lue par le site ;
- un déclencheur anti-abus sur les demandes (voir [Sécurité](#sécurité)) ;
- deux espaces de stockage : `request-attachments` (privé, 10 Mo max., PDF / JPG / PNG / WebP / DOC / DOCX)
  et `portfolio` (public, images de 5 Mo max.).

## 3. Désactiver les inscriptions publiques

Seule l'équipe doit pouvoir se connecter :

1. **Authentication** → **Sign In / Providers** (ou **Settings**, selon la version).
2. Désactivez **Allow new users to sign up**.

Même si un inconnu créait un compte, il n'aurait accès à rien : seuls les comptes listés dans
`admin_users` peuvent lire ou modifier des données. Désactiver les inscriptions reste indispensable.

## 4. Créer le premier administrateur

1. **Authentication** → **Users** → **Add user** → **Create new user**.
2. Saisissez l'adresse e-mail et un mot de passe long et unique, cochez **Auto Confirm User**.
3. Dans **SQL Editor**, exécutez (en remplaçant l'adresse) :

```sql
insert into public.admin_users (user_id)
select id from auth.users where email = 'admin@example.com'
on conflict (user_id) do nothing;
```

Répétez l'opération pour chaque membre de l'équipe. Un compte présent dans **Users** mais absent de
`admin_users` voit l'écran « Accès refusé ».

## 5. Connecter le site

1. Récupérez dans **Project Settings** :
   - l'**URL du projet** (`https://<ref>.supabase.co`, rubrique *Data API* ou bouton *Connect*) ;
   - la **clé publique** : *Publishable key* (`sb_publishable_…`) ou, sur les anciens projets, la clé
     *anon public* (rubrique *API Keys*).
2. À la racine du site, créez ou complétez le fichier `.env.local` :

   ```bash
   VITE_SUPABASE_URL=https://<ref>.supabase.co
   VITE_SUPABASE_ANON_KEY=<clé publishable ou anon>
   ```

3. Ajoutez **les mêmes variables** chez votre hébergeur (Netlify, Vercel, Cloudflare Pages… →
   *Environment variables*).
4. **Reconstruisez et redéployez le site** : les variables `VITE_*` sont intégrées au moment du build,
   les modifier sans reconstruire n'a aucun effet.

> **Attention :** n'utilisez **jamais** la clé `service_role` (ou *secret key* `sb_secret_…`) dans une
> variable `VITE_*` ni dans le code du site : elle contourne toute la sécurité et serait visible par tous
> les visiteurs.

## 6. Vérifier

1. Ouvrez `https://<votre-site>/admin/` et connectez-vous avec le compte créé à l'étape 4.
2. Envoyez une demande de test depuis le formulaire du site (avec une pièce jointe) : elle doit apparaître
   dans **Demandes**, et la pièce jointe doit s'ouvrir.
3. Changez son statut, ajoutez une note, puis supprimez-la.
4. Dans **Paramètres**, enregistrez votre numéro WhatsApp et vérifiez qu'il est utilisé par le site.

---

## 7. Notifications (optionnel)

La fonction `notify-new-request` envoie un court message (référence `DG-…`, source, nom, téléphone,
wilaya, service, moyen de contact préféré et les 500 premiers caractères du message) à chaque nouvelle
demande, par **Telegram** et/ou **e-mail** (via [Resend](https://resend.com)). Sans canal configuré, elle
répond simplement « aucun canal configuré ».

> Ces services sont des prestataires tiers : seules les informations nécessaires sont transmises et la
> fonction n'écrit jamais de données personnelles dans ses journaux (uniquement la référence).

### 7.1 Préparer les canaux

**Telegram**

1. Dans Telegram, écrivez à **@BotFather**, envoyez `/newbot` et suivez les instructions : vous obtenez un
   *token* (`123456:ABC…`).
2. Envoyez un message à votre bot (ou ajoutez-le à un groupe de l'équipe et écrivez dans le groupe).
3. Ouvrez `https://api.telegram.org/bot<TOKEN>/getUpdates` et relevez la valeur `chat.id`
   (négative pour un groupe).

**E-mail (Resend)**

1. Créez un compte Resend et **vérifiez votre domaine d'envoi**.
2. Créez une clé d'API.
3. L'adresse d'expédition doit appartenir au domaine vérifié, par ex. `DigiOne <notifications@votre-domaine.dz>`.

### 7.2 Déployer la fonction et ses secrets

```bash
npx supabase link --project-ref <REF_DU_PROJET>      # si ce n'est pas déjà fait
npx supabase functions deploy notify-new-request --no-verify-jwt

# Un secret partagé long et aléatoire, par exemple :
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"

npx supabase secrets set WEBHOOK_SECRET=<secret-généré>
# Telegram (facultatif)
npx supabase secrets set TELEGRAM_BOT_TOKEN=<token> TELEGRAM_CHAT_ID=<chat-id>
# E-mail via Resend (facultatif ; plusieurs destinataires séparés par des virgules)
npx supabase secrets set RESEND_API_KEY=<clé> NOTIFY_EMAIL_TO=equipe@votre-domaine.dz NOTIFY_EMAIL_FROM="DigiOne <notifications@votre-domaine.dz>"
# Lien direct vers la demande dans le message (facultatif)
npx supabase secrets set ADMIN_URL=https://<votre-site>/admin/
```

`--no-verify-jwt` est nécessaire car l'appel vient du webhook de la base, pas d'un utilisateur connecté :
la fonction se protège elle-même en vérifiant l'en-tête `x-webhook-secret` (réponse 401 sinon).

### 7.3 Créer le webhook de la base

1. **Database** → **Webhooks** (ou **Integrations** → *Database Webhooks*) → **Create a new hook**
   (activez les webhooks si Supabase le demande).
2. Renseignez :
   - **Table** : `requests` · **Events** : `Insert` uniquement ;
   - **Type** : *HTTP Request* (ou *Supabase Edge Functions* en choisissant `notify-new-request`) ;
   - **Méthode** : `POST` · **URL** : `https://<ref>.supabase.co/functions/v1/notify-new-request` ;
   - **HTTP Headers** : `Content-Type: application/json` et `x-webhook-secret: <secret-généré>`.
3. Enregistrez, puis envoyez une demande de test depuis le site. En cas de problème, consultez
   **Edge Functions** → `notify-new-request` → **Logs** (seule la référence `DG-…` y figure).

---

## Sécurité

- **RLS partout.** Les visiteurs (clé publique) peuvent uniquement : créer une demande (sans pouvoir la
  relire), déposer une pièce jointe dans `request-attachments/requests/<id>/`, et lire le contenu publié
  (témoignages, réalisations et questions publiés, réglages des services, coordonnées). Tout le reste
  exige un compte présent dans `admin_users`.
- **Clés.** La clé *publishable/anon* est publique par conception. La clé `service_role` / *secret* ne doit
  jamais quitter le tableau de bord Supabase (ni le site, ni un dépôt Git, ni un message).
- **Champs protégés.** Un visiteur ne peut pas choisir le statut, les notes internes ni les dates d'une
  demande : la base les impose.
- **Anti-abus.** Le déclencheur `requests_before_insert` refuse une demande (erreur HTTP 429) si le même
  numéro de téléphone en a déjà envoyé **5 dans l'heure**, ou si **60 demandes** ont été reçues en
  **10 minutes** au total. Ajustez ces valeurs dans la fonction si besoin. Les tentatives de connexion sont
  limitées par Supabase (**Authentication** → **Rate Limits**).
- **Pièces jointes.** Bucket privé, 10 Mo maximum, types limités. Les fichiers ne s'ouvrent que via des
  liens temporaires (15 minutes) générés pour les administrateurs. Supprimer une demande supprime aussi
  son fichier.
- **Comptes administrateurs.** Mots de passe longs et uniques, inscriptions désactivées, retrait immédiat
  des personnes qui quittent l'équipe. La double authentification (MFA) n'est pas encore gérée par l'écran
  de connexion du tableau de bord.
- **Spam.** Si des demandes indésirables arrivent malgré les limites, une vérification anti-robot (par
  exemple Cloudflare Turnstile, contrôlée par une Edge Function) pourra être ajoutée.

## Protection des données personnelles

Les demandes contiennent des **données personnelles** (nom, téléphone, e-mail, wilaya, message) et parfois
des **documents sensibles** (pièce d'identité, diplôme, relevé de notes…).

En Algérie, ces traitements relèvent notamment de la **loi n° 18-07 du 10 juin 2018** relative à la
protection des personnes physiques dans le traitement des données à caractère personnel (et de ses textes
modificatifs ou d'application éventuels), dont l'application est suivie par l'**ANPDP** (Autorité nationale
de protection des données à caractère personnel). Ce texte prévoit notamment des formalités préalables à
certains traitements et des règles particulières pour le **transfert de données vers l'étranger**.

Supabase héberge les projets dans des régions situées **hors d'Algérie** (Europe, Amérique, Asie…), et les
notifications passent par des prestataires étrangers (Telegram, Resend). Cette configuration **peut**
constituer un transfert transfrontalier soumis à des conditions spécifiques.

**Ce guide ne constitue pas un avis juridique.** Avant la mise en production, faites vérifier vos
obligations (déclaration ou autorisation, information des clients, transfert à l'étranger, durée de
conservation) par un professionnel du droit ou directement auprès de l'ANPDP.

Bonnes pratiques, quelle que soit la réponse :

- ne demander que les informations utiles et limiter l'accès au tableau de bord aux personnes concernées ;
- fixer une durée de conservation et supprimer régulièrement les demandes terminées ou annulées
  (bouton **Supprimer** : la demande et sa pièce jointe sont effacées) ;
- répondre rapidement aux demandes d'accès ou d'effacement des clients ;
- garder la politique de confidentialité du site cohérente avec ce qui est réellement fait (hébergement,
  prestataires, durée de conservation).

---

## Exploitation courante

**Ajouter ou retirer un administrateur** : voir l'étape 4, ou en SQL :

```sql
delete from public.admin_users
where user_id = (select id from auth.users where email = 'ancien.membre@example.com');
```

Pensez aussi à supprimer le compte dans **Authentication** → **Users**.

**Mot de passe oublié** : le tableau de bord n'a pas (encore) de page « nouveau mot de passe ». Le plus
simple est de supprimer le compte dans **Authentication** → **Users**, de le recréer avec un nouveau mot
de passe, puis de refaire l'insertion dans `admin_users` (l'ancienne ligne disparaît avec le compte).

**Fichiers sans demande** (dépôts abandonnés) : la requête suivante les liste ; supprimez-les ensuite
depuis **Storage** → `request-attachments` (la suppression directe en SQL n'est pas autorisée par Supabase).

```sql
select o.name, o.created_at
from storage.objects o
where o.bucket_id = 'request-attachments'
  and o.created_at < now() - interval '1 day'
  and not exists (select 1 from public.requests r where r.attachment_path = o.name)
order by o.created_at;
```

**Sauvegardes** : selon votre offre Supabase, des sauvegardes automatiques sont disponibles
(**Database** → **Backups**). Vous pouvez aussi exporter régulièrement les tables depuis le **Table Editor**.

---

## Sans backend

Si `VITE_SUPABASE_URL` / `VITE_SUPABASE_ANON_KEY` ne sont pas définies au moment du build :

- le site fonctionne normalement avec les valeurs de `src/config/site.ts` ;
- les formulaires de demande et de contact orientent le visiteur vers **WhatsApp** avec un message
  pré-rempli, au lieu d'enregistrer la demande ;
- la FAQ affiche les questions intégrées au site ;
- `/admin/` affiche « Espace d'administration non configuré », **sans formulaire de connexion**.

## Mode démo (développement)

`npm run demo` lance le site avec un backend fictif stocké **uniquement dans le navigateur**
(`localStorage`), pour essayer le formulaire et le tableau de bord sans Supabase :

- connexion avec n'importe quelle adresse e-mail et le mot de passe `demo1234` ;
- une adresse commençant par `noadmin` (ex. `noadmin@test.dz`) affiche l'écran « Accès refusé » ;
- quelques demandes d'exemple sont créées à la première ouverture si la liste est vide.

Ce mode n'existe pas dans les builds de production.

## Dépannage

| Symptôme | Cause probable |
| --- | --- |
| « Accès refusé » après connexion | Le compte n'est pas dans `admin_users` (vérifiez l'adresse utilisée dans l'insertion). |
| « E-mail ou mot de passe incorrect » | Mauvais mot de passe, ou compte non confirmé (cochez *Auto Confirm User* à la création). |
| `/admin/` affiche « non configuré » en production | Variables `VITE_*` absentes lors du build : ajoutez-les chez l'hébergeur et redéployez. |
| Le formulaire du site échoue avec une erreur 429 | Limite anti-abus atteinte (voir [Sécurité](#sécurité)). |
| Le site n'affiche pas le contenu publié | Migration non appliquée, ou cache de l'API : exécutez `notify pgrst, 'reload schema';` dans le SQL Editor. |
| Les images des réalisations ne s'affichent pas | Le bucket `portfolio` doit être public (la migration le configure ainsi). |
| Le webhook répond 401 | L'en-tête `x-webhook-secret` ne correspond pas au secret `WEBHOOK_SECRET` de la fonction. |
| Aucune notification reçue | Consultez les logs de la fonction : canal non configuré, token Telegram ou domaine Resend invalide. |
