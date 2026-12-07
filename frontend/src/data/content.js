export const THEMES = [
  { id: 'nature', label: 'Nature & Faune' },
  { id: 'culture', label: 'Culture & Histoire' },
  { id: 'plage', label: 'Plages & Mer' },
  { id: 'aventure', label: 'Aventure' },
];

export const destinations = [
  {
    slug: 'dakar-goree', name: 'Dakar & île de Gorée', region: 'Dakar', themes: ['culture', 'plage'],
    tagline: 'La capitale vibrante et la mémoire de l’Atlantique',
    description: 'Dakar mêle marchés colorés, street-art, musique et plages de surf. À 20 minutes en ferry, l’île de Gorée, classée UNESCO, raconte l’histoire de la traite atlantique entre ruelles fleuries et Maison des Esclaves.',
    highlights: ['Monument de la Renaissance africaine', 'Île de Gorée (UNESCO)', 'Marché Soumbédioune & HLM', 'Corniche et plages de Ngor'],
    activities: ['Visite guidée', 'Surf à Ngor', 'Gastronomie (thieboudienne)', 'Concerts live'],
    bestTime: 'Novembre à mai', coords: [14.6928, -17.4467], image: '/images/dakar.jpg',
  },
  {
    slug: 'lac-rose', name: 'Lac Rose (Retba)', region: 'Dakar', themes: ['nature', 'aventure'],
    tagline: 'Un lac aux reflets roses, bordé de dunes',
    description: 'Coloré par des micro-organismes et très salé, le lac Retba change de teinte selon la lumière. Les collecteurs de sel, les dunes en quad et les balades à dromadaire en font une escapade idéale.',
    highlights: ['Récolte du sel', 'Dunes en quad ou 4x4', 'Arrivée du Dakar (historique)'],
    activities: ['Quad', 'Balade à dromadaire', 'Photographie au coucher du soleil'],
    bestTime: 'Novembre à juin (couleur plus intense en saison sèche)', coords: [14.8386, -17.2331], image: '/images/lac-rose.jpg',
  },
  {
    slug: 'bandia', name: 'Réserve de Bandia', region: 'Thiès', themes: ['nature'],
    tagline: 'Safari à 1 h de Dakar',
    description: 'Girafes, rhinocéros, zèbres, buffles et antilopes évoluent parmi des baobabs millénaires. Un safari en véhicule ouvert, facile à combiner avec la Petite Côte.',
    highlights: ['Girafes & rhinocéros', 'Baobabs sacrés', 'Safari en 4x4'],
    activities: ['Safari photo', 'Observation d’oiseaux'],
    bestTime: 'Toute l’année (idéal : novembre–mai)', coords: [14.58, -17.0], image: '/images/bandia.jpg',
  },
  {
    slug: 'saint-louis', name: 'Saint-Louis', region: 'Saint-Louis', themes: ['culture', 'plage'],
    tagline: 'L’ancienne capitale coloniale sur le fleuve',
    description: 'Inscrite à l’UNESCO, l’île de Saint-Louis séduit par son architecture, son pont Faidherbe, son festival de jazz et la Langue de Barbarie, bande de sable entre fleuve et océan.',
    highlights: ['Pont Faidherbe', 'Quartier des pêcheurs de Guet Ndar', 'Langue de Barbarie', 'Festival de Jazz (mai)'],
    activities: ['Calèche', 'Pirogue sur le fleuve', 'Kitesurf'],
    bestTime: 'Novembre à mai', coords: [16.0179, -16.4896], image: '/images/saint-louis.jpg',
  },
  {
    slug: 'djoudj', name: 'Parc national des oiseaux du Djoudj', region: 'Saint-Louis', themes: ['nature'],
    tagline: 'Un des plus grands sanctuaires d’oiseaux au monde',
    description: 'Site UNESCO, le Djoudj accueille de novembre à avril des centaines de milliers d’oiseaux migrateurs : pélicans blancs, flamants roses, spatules, aigrettes…',
    highlights: ['Colonies de pélicans', 'Flamants roses', 'Balade en pirogue dans les bras du fleuve'],
    activities: ['Ornithologie', 'Pirogue', 'Photographie animalière'],
    bestTime: 'Novembre à avril', coords: [16.3667, -16.2333], image: '/images/djoudj.jpg',
  },
  {
    slug: 'saloum', name: 'Delta du Saloum', region: 'Fatick', themes: ['nature', 'aventure', 'culture'],
    tagline: 'Mangroves, bolongs et îles de coquillages',
    description: 'Le delta du Saloum (UNESCO) est un labyrinthe de mangroves, de bolongs et d’îlots. Pirogue au lever du soleil, villages sérères, îles de Fadiouth et Mar Lodj : un Sénégal paisible et authentique.',
    highlights: ['Pirogue dans la mangrove', 'Île de Fadiouth (coquillages)', 'Tumulus de Sine Ngayène', 'Écolodges de Toubacouta'],
    activities: ['Pirogue', 'Pêche traditionnelle', 'Kayak', 'Observation d’oiseaux'],
    bestTime: 'Novembre à mai', coords: [13.7833, -16.4833], image: '/images/saloum.jpg',
  },
  {
    slug: 'casamance', name: 'Casamance & Cap Skirring', region: 'Ziguinchor', themes: ['plage', 'nature', 'culture'],
    tagline: 'La verte Casamance : forêts, rizières et plages sauvages',
    description: 'Au sud, la Casamance est luxuriante : cases à étage Diola, forêts, rizières, fleuve et plages de Cap Skirring. Culture, gastronomie et hospitalité y sont très fortes.',
    highlights: ['Plages de Cap Skirring', 'Île de Carabane', 'Cases à impluvium de Mlomp', 'Marchés de Ziguinchor'],
    activities: ['Balade en pirogue', 'Randonnée', 'Rencontres villageoises', 'Détente à la plage'],
    bestTime: 'Novembre à mai', coords: [12.3939, -16.7458], image: '/images/casamance.jpg',
  },
  {
    slug: 'kedougou', name: 'Kédougou & Pays Bassari', region: 'Kédougou', themes: ['aventure', 'nature', 'culture'],
    tagline: 'Collines, cascades et cultures ancestrales',
    description: 'Au sud-est, le Pays Bassari (UNESCO) offre des paysages de collines, des chutes d’eau, des chimpanzés sauvages et des villages Bassari, Bédik et Peul aux traditions préservées.',
    highlights: ['Villages Bassari & Bédik', 'Chutes de Dindéfelo', 'Parc du Niokolo-Koba', 'Chimpanzés de Dindéfelo'],
    activities: ['Randonnée', 'Baignade en cascade', 'Rencontres culturelles'],
    bestTime: 'Novembre à février (plus frais)', coords: [12.5605, -12.1747], image: '/images/kedougou.jpg',
  },
];

// Prix indicatifs : à remplacer par vos tarifs réels
export const circuits = [
  {
    slug: 'senegal-essentiel', title: 'Le Sénégal Essentiel', days: 7, price: 890, level: 'Facile', theme: 'culture',
    destinations: ['dakar-goree', 'lac-rose', 'bandia', 'saint-louis', 'djoudj'],
    summary: 'De Dakar à Saint-Louis : culture, safari et oiseaux migrateurs.',
    image: '/images/circuit-essentiel.jpg',
    includes: ['Hébergement en hôtels/lodges de charme', 'Guide local francophone', 'Transport en 4x4/minibus climatisé', 'Entrées et activités au programme', 'Petits-déjeuners'],
    notIncluded: ['Vols internationaux', 'Boissons et repas non mentionnés', 'Assurance voyage', 'Pourboires'],
    itinerary: [
      { day: 1, title: 'Arrivée à Dakar', text: 'Accueil à l’aéroport AIBD, installation et premier repas sénégalais.' },
      { day: 2, title: 'Dakar & île de Gorée', text: 'Monument de la Renaissance, marchés puis ferry vers Gorée.' },
      { day: 3, title: 'Lac Rose & Bandia', text: 'Lac Retba le matin, safari à Bandia l’après-midi.' },
      { day: 4, title: 'Route vers Saint-Louis', text: 'Traversée du Ferlo, arrivée à l’île de Saint-Louis, balade en calèche.' },
      { day: 5, title: 'Parc du Djoudj', text: 'Pirogue au milieu des pélicans et des flamants.' },
      { day: 6, title: 'Langue de Barbarie', text: 'Pirogue vers l’océan, Guet Ndar, temps libre.' },
      { day: 7, title: 'Retour & départ', text: 'Retour sur Dakar et transfert à l’aéroport.' },
    ],
  },
  {
    slug: 'saloum-nature', title: 'Saloum, Mangroves & Baobabs', days: 4, price: 480, level: 'Facile', theme: 'nature',
    destinations: ['saloum'],
    summary: 'Pirogue, mangroves et villages sérères en écolodge.',
    image: '/images/circuit-saloum.jpg',
    includes: ['Écolodge en pension complète', 'Sorties en pirogue', 'Guide naturaliste', 'Transferts depuis Dakar'],
    notIncluded: ['Boissons', 'Vols', 'Assurance voyage'],
    itinerary: [
      { day: 1, title: 'Dakar → Toubacouta', text: 'Route vers le delta, installation en écolodge.' },
      { day: 2, title: 'Mangrove & oiseaux', text: 'Pirogue à l’aube, découverte des bolongs et des îlots.' },
      { day: 3, title: 'Fadiouth & Joal', text: 'Île de coquillages, cimetière mixte, marché de Joal.' },
      { day: 4, title: 'Retour', text: 'Pause à Mbour, retour à Dakar.' },
    ],
  },
  {
    slug: 'casamance-authentique', title: 'Casamance Authentique', days: 8, price: 1190, level: 'Modéré', theme: 'plage',
    destinations: ['casamance'],
    summary: 'Ziguinchor, Carabane, villages diolas et plages de Cap Skirring.',
    image: '/images/circuit-casamance.jpg',
    includes: ['Hébergement', 'Guide local', 'Pirogues et excursions', 'Petits-déjeuners'],
    notIncluded: ['Vols Dakar–Ziguinchor/Cap Skirring', 'Déjeuners & dîners non précisés', 'Assurance'],
    itinerary: [
      { day: 1, title: 'Arrivée à Ziguinchor', text: 'Accueil, marché et balade sur le fleuve.' },
      { day: 2, title: 'Île de Carabane', text: 'Pirogue, histoire coloniale et pêche.' },
      { day: 3, title: 'Villages diolas', text: 'Mlomp, Enampore : cases à étage et rencontres.' },
      { day: 4, title: 'Cap Skirring', text: 'Route vers la côte, installation et détente sur la plage.' },
      { day: 5, title: 'Plage & pirogue', text: 'Matinée libre, excursion en pirogue au coucher du soleil.' },
      { day: 6, title: 'Forêts & rizières', text: 'Randonnée douce dans la forêt et les rizières, déjeuner chez l’habitant.' },
      { day: 7, title: 'Retour à Ziguinchor', text: 'Dernières emplettes à l’artisanat et dîner d’adieu.' },
      { day: 8, title: 'Départ', text: 'Transfert vers l’aéroport ou le bateau.' },
    ],
  },
  {
    slug: 'kedougou-bassari', title: 'Kédougou & Pays Bassari', days: 6, price: 990, level: 'Sportif', theme: 'aventure',
    destinations: ['kedougou'],
    summary: 'Randonnées, cascades et rencontres Bassari et Bédik.',
    image: '/images/circuit-kedougou.jpg',
    includes: ['Hébergement en campement/lodge', 'Guides locaux', '4x4', 'Entrées'],
    notIncluded: ['Vols ou transport Dakar–Kédougou', 'Boissons', 'Assurance'],
    itinerary: [
      { day: 1, title: 'Arrivée à Kédougou', text: 'Installation et briefing.' },
      { day: 2, title: 'Chutes de Dindéfelo', text: 'Randonnée et baignade.' },
      { day: 3, title: 'Villages Bédik', text: 'Rencontres, artisanat, traditions.' },
      { day: 4, title: 'Niokolo-Koba', text: 'Safari et observation.' },
      { day: 5, title: 'Pays Bassari', text: 'Randonnée entre villages et collines, rencontre avec les habitants.' },
      { day: 6, title: 'Retour', text: 'Retour à Kédougou et départ.' },
    ],
  },
];

// 0 = déconseillé (pluies) … 3 = idéal
export const SEASON = [3, 3, 3, 3, 2, 1, 0, 0, 1, 2, 3, 3];
export const MONTHS = ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Juin', 'Juil', 'Août', 'Sep', 'Oct', 'Nov', 'Déc'];

export const guide = [
  { q: 'Formalités d’entrée', a: 'Passeport valide. Les conditions de visa dépendent de votre nationalité : vérifiez-les auprès de l’ambassade/consulat du Sénégal avant le départ.' },
  { q: 'Meilleure période', a: 'De novembre à mai, la saison sèche est idéale (températures agréables, ciel dégagé). L’ornithologie au Djoudj est excellente de novembre à avril. La saison des pluies (juillet–septembre) est verdoyante mais plus humide.' },
  { q: 'Santé', a: 'Consultez votre médecin ou un centre de vaccination avant le départ (fièvre jaune, paludisme, rappels usuels). Prévoyez anti-moustiques, crème solaire et trousse de base.' },
  { q: 'Monnaie & paiement', a: 'Franc CFA (XOF), arrimé à l’euro (1 € = 655,957 XOF). Les distributeurs sont courants en ville ; prévoyez du liquide en brousse. Wave et Orange Money sont très répandus.' },
  { q: 'Langues', a: 'Français (langue officielle) et wolof. Quelques mots : « Salaam aleikum » (bonjour), « Jërëjëf » (merci), « Nanga def ? » (comment vas-tu ?).' },
  { q: 'Transport', a: 'Aéroport international Blaise Diagne (AIBD). Sur place : minibus/4x4 privés, taxis, ferries (Gorée) et vols intérieurs vers la Casamance.' },
  { q: 'Électricité', a: '220 V / 50 Hz. Prises de type C, D, E et K : prévoyez un adaptateur.' },
  { q: 'Voyager responsable', a: 'Privilégiez les hébergements locaux, achetez l’artisanat auprès des artisans, demandez avant de photographier et limitez le plastique : c’est l’esprit de la Teranga.' },
];

// Expériences proposées à titre indicatif.
// Les conditions, horaires et disponibilités sont à confirmer avec l'équipe.
export const excursions = [
  {
    title: 'Dakar et île de Gorée',
    category: 'Culture',
    description: 'Une découverte de la capitale, de ses quartiers emblématiques et de l’île de Gorée.',
    image: '/images/dakar.jpg',
  },
  {
    title: 'Lac Rose et dunes',
    category: 'Aventure',
    description: 'Une escapade autour du lac Retba, de ses paysages et des activités locales.',
    image: '/images/lac-rose.jpg',
  },
  {
    title: 'Safari à Bandia',
    category: 'Nature',
    description: 'Une sortie de découverte de la faune et des paysages de la réserve de Bandia.',
    image: '/images/bandia.jpg',
  },
  {
    title: 'Oiseaux du Djoudj',
    category: 'Observation',
    description: 'Une découverte du parc et de son avifaune, particulièrement pendant la saison des migrations.',
    image: '/images/djoudj.jpg',
  },
  {
    title: 'Pirogue dans le Saloum',
    category: 'Nature',
    description: 'Une exploration des bolongs, des mangroves et des paysages du delta du Saloum.',
    image: '/images/saloum.jpg',
  },
  {
    title: 'Paysages de Casamance',
    category: 'Découverte',
    description: 'Une découverte des paysages, villages, rizières et plages de la Casamance.',
    image: '/images/casamance.jpg',
  },
];
