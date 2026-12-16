// Projet Supabase d'Atelier Pointu. La clé "publishable" est faite pour être publique :
// ce sont les règles SQL (supabase.sql) qui protègent les données.
window.POINTU_CONFIG = {
  supabaseUrl: 'https://kmgfkmnrukhnepzbuwhl.supabase.co',
  supabaseAnonKey: 'sb_publishable_sHkd-L1qbi1knR3T2xAWSw_qQmnFMzg'
};

// Réglages de la marque (voir README, section « Identité »).
window.POINTU_MARQUE = {
  // 'ete' (abricot, crème, bleu pervenche) ou 'automne' (espresso, orange, lavande)
  saison: 'ete',
  // Vos vraies photos (dossier photos/). Tant qu'une photo vaut null, une illustration est affichée à la place.
  // Exemple : accueil: { src: 'photos/coucher-malmousque.jpg', alt: 'Coucher de soleil sur les rochers de Malmousque' }
  photos: {
    accueil: null,               // grande image d'accueil (paysage, au moins 2000 px de large)
    cartes: [null, null, null],  // les trois cartes postales du « carnet d'été » (portrait 4:5)
    histoire: null               // l'image de la section « L'atelier » (portrait 4:5)
  },
  instagram: '',                 // ex. 'atelierpointu' : ajoute le lien dans le pied de page
  retours: ''                    // texte de votre politique de retours, à valider avant de le remplir
};

// Engagement associatif. Rien n'est présenté comme acquis tant que valide vaut false :
// le site affiche « en cours de choix » et « bientôt annoncée ».
// Passez valide à true seulement quand l'association a confirmé le partenariat et que le pourcentage est fixé.
window.POINTU_ENGAGEMENT = {
  afficher: true,      // false pour masquer toute la section
  valide: false,
  pourcentage: null,   // ex. 5 (pour 5 %)
  association: {
    nom: '',           // ex. 'Clean My Calanques'
    site: '',          // ex. 'https://...'
    description: '',   // 1 ou 2 phrases sur l'association, relues par elle
    usage: ''          // à quoi serviront concrètement les dons
  },
  // Un objet par versement, ajouté au fur et à mesure :
  // { date: 'mars 2027', libelle: 'Série Noailles', montant: 120, preuve: 'https://lien-vers-le-recu' }
  versements: []
};
