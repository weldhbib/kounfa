# Mister Coif — Supabase + WhatsApp

Site vitrine et formulaire de demande de rendez-vous. Aucun compte client / login n'est demandé.
Une demande est enregistrée dans Supabase, puis WhatsApp s'ouvre avec un message prérempli.
Le client doit appuyer sur Envoyer dans WhatsApp. Le rendez-vous reste `pending` jusqu'à confirmation du salon.

## 1. Créer le projet Supabase
1. Créez un projet sur https://supabase.com/.
2. Dans SQL Editor, exécutez le contenu de `supabase-schema.sql`.
3. Dans Project Settings → API, copiez Project URL et la clé `anon` (ou publishable).

## 2. Configurer le site
Ouvrez `config.js` et remplacez :
- `YOUR_SUPABASE_PROJECT_URL`
- `YOUR_SUPABASE_ANON_OR_PUBLISHABLE_KEY`

N'utilisez jamais `service_role` dans le navigateur.

## 3. Numéro WhatsApp
Le numéro actuel dans `index.html` et `script.js` est `21625900001`.
Remplacez-le par le numéro WhatsApp du salon, au format international sans `+`, espaces ni zéros initiaux.

## 4. Publier
Publiez le dossier sur un hébergement statique (Netlify, Vercel ou votre serveur web).
Gardez `index.html`, `style.css`, `script.js`, `config.js`, `images/` ensemble.

## Structure utile
- `index.html` : contenu et formulaire
- `style.css` : design responsive
- `script.js` : horaires, validation, insertion Supabase et WhatsApp
- `config.js` : identifiants publics du projet Supabase
- `supabase-schema.sql` : table et politique RLS

## Sécurité et limites
- Aucun login client n'est utilisé.
- Les visiteurs peuvent uniquement insérer une demande en attente. Ils ne peuvent pas lire les réservations.
- Consultez les demandes dans Supabase Dashboard. Pas de dashboard admin public inclus.
- Les règles RLS protègent l'accès mais ne remplacent pas une protection anti-spam / rate limit.
- Les rendez-vous ne sont pas confirmés automatiquement : le salon doit les confirmer via WhatsApp.
