export const boutique = {
  nom: 'Fleurs de Nancy',
  slogan: 'L\'art floral au cœur de la Lorraine',
  adresse: '12 rue Saint-Dizier, 54000 Nancy',
  retrait: ['Nancy — Boutique', 'Essey-lès-Nancy'],
  telephone: '03 83 00 00 00',
  email: 'bonjour@fleursdenancy.fr',
};

export const navLinks = [
  { label: 'Collections', href: '#collections' },
  { label: 'Livraison', href: '#livraison' },
  { label: 'Occasions', href: '#occasions' },
  { label: 'Atelier', href: '#atelier' },
];

export const produits = [
  {
    id: 1,
    nom: 'Bouquet Éclat Rose',
    prix: 49,
    categorie: 'Romantique',
    image:
      'https://images.unsplash.com/photo-1487530811176-3780de880c2d?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 2,
    nom: 'Composition Soleil',
    prix: 62,
    categorie: 'Saisonnier',
    image:
      'https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 3,
    nom: 'Blanc Céleste',
    prix: 55,
    categorie: 'Élégance',
    image:
      'https://images.unsplash.com/photo-1468327768560-75b778cbb551?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 4,
    nom: 'Roses de Lorraine',
    prix: 45,
    categorie: 'Classique',
    image:
      'https://images.unsplash.com/photo-1508610048659-a06b669e3321?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 5,
    nom: 'Jardin Secret',
    prix: 72,
    categorie: 'Prestige',
    image:
      'https://images.unsplash.com/photo-1526047932273-341f2a7631f9?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 6,
    nom: 'Tulipes Printanières',
    prix: 38,
    categorie: 'Saisonnier',
    image:
      'https://images.unsplash.com/photo-1582794543139-8ac9cb0f7b11?auto=format&fit=crop&w=900&q=80',
  },
];

export const occasions = [
  {
    titre: 'Saint-Valentin',
    desc: 'Bouquets passionnés livrés dans votre créneau',
    image:
      'https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&w=1200&q=80',
  },
  {
    titre: 'Fête des mères',
    desc: 'Tendresse florale pour un jour unique',
    image:
      'https://images.pexels.com/photos/931177/pexels-photo-931177.jpeg?auto=compress&cs=tinysrgb&w=1200',
  },
  {
    titre: 'Cérémonies',
    desc: 'Livraison à l\'heure précise pour les hommages',
    image:
      'https://images.unsplash.com/photo-1563241527-3004b7be0ffd?auto=format&fit=crop&w=1200&q=80',
  },
];

export const communes = [
  {
    nom: 'Nancy',
    min: 30,
    frais: 6,
    gratuit: 60,
  },
  {
    nom: 'Essey-lès-Nancy',
    min: 35,
    frais: 7,
    gratuit: 65,
  },
  {
    nom: 'Vandœuvre-lès-Nancy',
    min: 35,
    frais: 8,
    gratuit: 70,
  },
  {
    nom: 'Laxou',
    min: 40,
    frais: 9,
    gratuit: 75,
  },
  {
    nom: 'Saint-Max',
    min: 35,
    frais: 7,
    gratuit: 65,
  },
  {
    nom: 'Tomblaine',
    min: 40,
    frais: 8,
    gratuit: 70,
  },
];

export const creneaux = [
  { id: 'matin', label: '9h – 12h', limite: 'Commande jusqu\'à 10h', dispo: 4 },
  { id: 'apres', label: '14h – 19h', limite: 'Commande jusqu\'à 17h', dispo: 6 },
  { id: 'journee', label: 'Journée 9h – 19h', limite: 'Commande jusqu\'à 17h', dispo: 8 },
];

export const lots = [
  {
    num: '01',
    titre: 'Paiement Stripe',
    desc: 'Correction du webhook et du parcours carte refusée puis acceptée.',
  },
  {
    num: '02',
    titre: 'Migration 9.1',
    desc: 'Serveur neuf, performance sous 3 s, thème Grain et modules à jour.',
  },
  {
    num: '03',
    titre: 'Créneaux & tarifs',
    desc: 'Livraison par commune, heures limites et suivi livreur.',
  },
  {
    num: '04',
    titre: 'SEO & conformité',
    desc: 'Balises, GTM/GA4, consentement CNIL et Search Console.',
  },
];

export const heroImage =
  'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=2000&q=85';

export const atelierImage =
  'https://images.pexels.com/photos/1070850/pexels-photo-1070850.jpeg?auto=compress&cs=tinysrgb&w=1400';

export const socialLinks = [
  { label: 'Instagram', href: '#' },
  { label: 'Facebook', href: '#' },
  { label: 'Pinterest', href: '#' },
];
