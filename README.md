# Atelier Pointu

Boutique de T-shirts sur Marseille en **précommande** : un modèle n'est fabriqué que s'il atteint 50 précommandes avant sa date limite.

- `index.html` : la boutique (jauges en direct, formulaire de précommande, sans paiement en ligne)
- `admin.html` : l'app de stats, protégée par connexion (précommandes par modèle, jour, taille, couleur, export CSV)
- `config.js` : l'adresse et la clé publique Supabase
- `supabase.sql` : la base de données et ses règles de sécurité
- `visuels/` : les dessins en SVG (devant et dos)

Les modèles, prix, seuils et dates limites sont dans la constante `D.products` en haut du script de `index.html` et `admin.html`.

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
- `mentions-legales.html` et `conditions.html` : mentions légales, données personnelles et règles de précommande. Remplace les passages surlignés en jaune `[…]` (nom, adresse, SIRET, e-mail, médiateur) avant de vendre.

## Paiement par Stripe (liens de paiement)

Stripe est l'option la moins chère sans abonnement : 1,5 % + 0,25 € par carte européenne standard (environ 0,63 € sur un T-shirt à 25 €), rien à payer quand il n'y a pas de vente.

1. Crée un compte sur stripe.com (il faut le SIRET, une pièce d'identité et l'IBAN du compte où recevoir l'argent).
2. **Catalogue de produits > + Ajouter un produit** : un produit par modèle (Noailles, Carte, Ferry, Malmousque, Degun), au prix du site.
3. **Liens de paiement > + Nouveau** pour chaque produit. Dans les options, coche **Collecter l'adresse de livraison des clients** (France) et ajoute éventuellement des frais de livraison.
4. Copie chaque lien (`https://buy.stripe.com/...`) dans `config.js`, rubrique `stripeLinks`, en face du bon modèle.

Ce qui se passe ensuite, automatiquement :
- quand un modèle atteint son seuil, la fenêtre de précommande affiche **Payer maintenant**, avec l'e-mail du client déjà rempli ;
- sur la fiche, les personnes qui ont déjà précommandé depuis ce navigateur voient **Payer ma précommande** ;
- dans `admin.html`, chaque précommande d'un modèle lancé a un bouton **Copier** qui donne son lien de paiement personnel, à coller dans l'e-mail (l'export CSV contient aussi la colonne `lien_paiement`).

Dans Stripe, chaque paiement porte une référence `modele_couleur_taille` (champ « client_reference_id ») pour retrouver la précommande. Pense ensuite à passer la précommande en `confirmée` dans Supabase.
