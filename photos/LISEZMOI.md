# Photos

Déposez ici vos vraies photos (JPG, 2000 px de large maximum, moins de 400 Ko si possible),
puis indiquez-les dans `config.js`, rubrique `POINTU_MARQUE.photos` :

```js
photos: {
  accueil: { src: 'photos/coucher-malmousque.jpg', alt: 'Coucher de soleil sur les rochers de Malmousque' },
  cartes: [
    { src: 'photos/rochers.jpg', alt: 'Des amis sur les rochers en fin de journée' },
    { src: 'photos/terrasse.jpg', alt: 'Deux verres en terrasse au soleil couchant' },
    { src: 'photos/goudes.jpg', alt: 'Un pointu amarré aux Goudes' }
  ],
  histoire: { src: 'photos/atelier.jpg', alt: 'Le T-shirt Noailles porté de dos' }
}
```

Tant qu'une photo n'est pas renseignée, le site affiche une illustration à la place.
Un léger filtre « argentique » (grain, couleurs patinées) est appliqué automatiquement.
Pas de photos de banque d'images ni de photos retouchées des produits : uniquement vos vraies prises de vue.
