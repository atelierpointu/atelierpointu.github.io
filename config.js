// Projet Supabase d'Atelier Pointu. La clé "publishable" est faite pour être publique :
// ce sont les règles SQL (supabase.sql) qui protègent les données.
window.POINTU_CONFIG = {
  supabaseUrl: 'https://kmgfkmnrukhnepzbuwhl.supabase.co',
  supabaseAnonKey: 'sb_publishable_sHkd-L1qbi1knR3T2xAWSw_qQmnFMzg',

  // Liens de paiement Stripe, un par modèle (Stripe > Liens de paiement > + Nouveau).
  // Colle l'adresse complète entre les guillemets, par exemple 'https://buy.stripe.com/abc123'.
  // Tant qu'un lien est vide, le site n'affiche pas de bouton de paiement pour ce modèle.
  // Le bouton n'apparaît que quand le modèle a atteint son seuil.
  stripeLinks: {
    noailles: '',
    carte: '',
    ferry: '',
    malmousque: '',
    degun: ''
  }
};
