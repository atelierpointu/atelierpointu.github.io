# Atelier Pointu

Boutique de T-shirts sur Marseille en **précommande** : un modèle n'est fabriqué que s'il atteint 50 précommandes avant sa date limite.

- `index.html` : la boutique (jauges en direct, formulaire de précommande, sans paiement en ligne)
- `admin.html` : l'app de stats, protégée par connexion (précommandes par modèle, jour, taille, couleur, export CSV)
- `config.js` : l'adresse et la clé publique Supabase
- `supabase.sql` : la base de données et ses règles de sécurité
- `visuels/` : les dessins en SVG (devant et dos)
- `assets/` : logo (versions été et automne), monogramme, favicon, grain, image de partage, maquettes produits
- `photos/` : vos vraies photos (voir `photos/LISEZMOI.md`)
- `marque/` : la charte graphique (`marque/index.html`) et les templates Instagram / TikTok (`marque/reseaux.html`), non indexés

Les modèles, prix, seuils et dates limites sont dans la constante `D.products` en haut du script de `index.html` et `admin.html`.

## Identité (refonte décembre 2026)

- **Logo** : « Atelier » en script fin entrelacé au-dessus de « pointu » en lettres rondes, l'étoile en guise de point du i. Les fichiers sont dans `assets/`.
- **Palette** : abricot `#DE9149`, crème `#F2D9A7`, pervenche `#6579EF` (été) · espresso `#342C2A`, orange `#DE6538`, lavande `#CACDE4` (automne). Fonds ivoire `#F7EEDD`.
- **Typos** (Google Fonts) : Fraunces (titres), Parisienne (signatures), Big Shoulders Display (affiches, prix), DM Mono (légendes), Instrument Sans (texte).
- **Réglages dans `config.js`** :
  - `POINTU_MARQUE.saison` : `'ete'` ou `'automne'` pour changer les couleurs de tout le site ;
  - `POINTU_MARQUE.photos` : vos photos (accueil, cartes postales, atelier), sinon des illustrations s'affichent ;
  - `POINTU_MARQUE.instagram` et `POINTU_MARQUE.retours` : lien Instagram et texte de retours (masqués tant qu'ils sont vides) ;
  - `POINTU_ENGAGEMENT` : l'association, le pourcentage et les versements. Tant que `valide` vaut `false`, le site affiche « en cours de choix » et « bientôt annoncée », rien n'est présenté comme acquis.

## Mise en ligne (gratuite)

### 1. Créer la base Supabase (5 minutes)
1. Va sur supabase.com, clique sur **Start your project** et connecte-toi avec GitHub.
2. **New project** : nom `atelier-pointu`, choisis un mot de passe, région **Paris (eu-west-3)**, plan **Free**.
3. Dans le menu de gauche, ouvre **SQL Editor**, colle tout le contenu de `supabase.sql` et clique sur **Run**.
4. Toujours dans SQL Editor, lance cette ligne avec ton e-mail :
   `insert into admins (email) values ('ton-email@exemple.fr');`
5. **Authentication > URL Configuration** : dans **Site URL**, mets `https://atelierpointu.github.io/admin.html`.
6. **Project Settings > API** (ou **API Keys**) : copie le **Project URL** et la clé **anon public**, puis colle-les dans `config.js`.
   La clé anon est faite pour être publique : ce sont les règles du fichier SQL qui protègent les données.

### 2. Publier le site sur GitHub Pages
1. Le dépôt est public dans l'organisation atelierpointu (GitHub Pages est gratuit pour les dépôts publics).
2. **Settings > Pages** : Source **Deploy from a branch**, branche **main**, dossier **/ (root)**, puis **Save**.
3. Après une minute ou deux, la boutique est sur `https://atelierpointu.github.io/` et les stats sur `.../admin.html`.

### Bon à savoir
- Un projet Supabase gratuit se met en pause après 7 jours sans aucune visite. Il se relance d'un clic dans le tableau de bord.
- Pour marquer une précommande « confirmée » ou « annulée », modifie la colonne `status` dans **Table Editor > preorders**. Les annulées ne comptent plus dans les jauges.
- Avant de vraiment vendre, il faudra ajouter des mentions légales et une courte politique de confidentialité, puisque le site collecte des e-mails.
