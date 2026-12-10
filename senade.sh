#!/usr/bin/env bash
set -euo pipefail
cd /root/projets/senade
[ -f frontend/src/main.jsx ] || { echo "frontend/src/main.jsx introuvable : mauvais dossier ?"; exit 1; }

STAMP=$(date +%Y%m%d-%H%M%S)
mkdir -p backup "backup/src-$STAMP"
cp -r frontend/src/. "backup/src-$STAMP/"
[ -f frontend/src/data/credits.json ] && cp frontend/src/data/credits.json /tmp/senade-credits.json || true
rm -rf frontend/src
mkdir -p frontend/src/components frontend/src/pages frontend/src/data frontend/public/images tools
if [ -f /tmp/senade-credits.json ]; then cp /tmp/senade-credits.json frontend/src/data/credits.json; else echo '{}' > frontend/src/data/credits.json; fi

grep -q "src/" frontend/tailwind.config.js 2>/dev/null || echo "ATTENTION: verifie que tailwind.config.js scanne ./src/**/*.{js,jsx}"

# Cache long uniquement pour /assets (les photos peuvent etre remplacees)
sed -i 's#path /assets/\* /images/\*#path /assets/*#' frontend/Caddyfile

cat > frontend/src/main.jsx <<'__END__'
import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import App from './App.jsx';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <HelmetProvider>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </HelmetProvider>
  </React.StrictMode>
);
__END__

cat > frontend/src/index.css <<'__END__'
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  html { scroll-behavior: smooth; }
  body { @apply bg-stone-50 text-stone-800 antialiased; font-family: system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif; }
  h1, h2, h3 { font-family: Georgia, 'Times New Roman', serif; @apply text-stone-900; }
}

@layer components {
  .btn { @apply inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition; }
  .btn-primary { @apply bg-amber-500 text-stone-900 hover:bg-amber-400; }
  .btn-dark { @apply bg-emerald-900 text-white hover:bg-emerald-800; }
  .btn-ghost { @apply border border-white/60 text-white hover:bg-white/10; }
  .btn-outline { @apply border border-emerald-900 text-emerald-900 hover:bg-emerald-900 hover:text-white; }
  .chip { @apply inline-block rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-900; }
  .field { @apply w-full rounded-xl border border-stone-300 bg-white px-4 py-3 text-sm outline-none focus:border-emerald-700 focus:ring-2 focus:ring-emerald-200; }
}
__END__

cat > frontend/src/config.js <<'__END__'
export const SITE = {
  name: 'Sénégal Nature & Découverte',
  short: 'SENADE',
  url: 'https://senegalnature.com',
  email: 'contact@orognisconsulting.com',
  phone: '+221 77 000 00 00',
  whatsapp: '221770000000',
  address: 'Dakar, Sénégal',
};
__END__

cat > frontend/src/data/content.js <<'__END__'
export const img = (f) => `/images/${f}`;

export const categories = [
  {
    slug: 'villes-histoire', name: 'Villes & Histoire', icon: '🏛️', cover: 'saint-louis.jpg',
    tagline: 'Mémoire, architecture et vie urbaine',
    description: 'Dakar la vibrante, Saint-Louis l’ancienne capitale coloniale, l’île de Gorée : ici, chaque rue raconte l’histoire du Sénégal, de la traite atlantique à l’indépendance. Des villes à parcourir à pied, en calèche ou en pirogue, entre marchés, musées et ruelles colorées.',
    bestFor: 'Curieux, amateurs d’histoire et de photographie, escapades courtes.',
    activities: ['Visites guidées', 'Musées et mémoriaux', 'Marchés', 'Architecture coloniale'],
  },
  {
    slug: 'nature-faune', name: 'Nature & Faune', icon: '🦒', cover: 'bandia.jpg',
    tagline: 'Safaris, oiseaux et paysages sauvages',
    description: 'Girafes et rhinocéros en réserve, pélicans par milliers au Djoudj, lac aux eaux roses, forêts et savanes de l’est : le Sénégal offre une nature étonnamment variée, accessible sans longs trajets depuis Dakar.',
    bestFor: 'Familles, observateurs d’oiseaux, photographes animaliers.',
    activities: ['Safari en 4x4', 'Observation d’oiseaux', 'Balades en pirogue', 'Randonnées'],
  },
  {
    slug: 'plages-detente', name: 'Plages & Détente', icon: '🏖️', cover: 'casamance.jpg',
    tagline: 'Sable, océan et douceur de vivre',
    description: 'De la Petite-Côte aux plages sauvages de Casamance, le littoral sénégalais mêle grandes étendues de sable, villages de pêcheurs et lodges au bord de l’eau. Parfait pour ralentir après un circuit.',
    bestFor: 'Couples, séjours de repos, fin de circuit.',
    activities: ['Baignade', 'Pêche', 'Sports nautiques', 'Couchers de soleil'],
  },
  {
    slug: 'fleuves-mangroves', name: 'Fleuves & Mangroves', icon: '🛶', cover: 'saloum.jpg',
    tagline: 'Delta, bolongs et îles secrètes',
    description: 'Le delta du Saloum et la Casamance se découvrent au fil de l’eau : bolongs bordés de palétuviers, îles de coquillages, villages accessibles uniquement en pirogue. Un Sénégal calme, riche en oiseaux et en rencontres.',
    bestFor: 'Voyageurs en quête de calme, nature et authenticité.',
    activities: ['Pirogue dans la mangrove', 'Pêche traditionnelle', 'Nuit en campement', 'Visites de villages'],
  },
  {
    slug: 'aventure-terroirs', name: 'Aventure & Terroirs', icon: '🥾', cover: 'kedougou.jpg',
    tagline: 'Cascades, collines et villages d’altitude',
    description: 'À l’est, le pays de Kédougou offre reliefs, cascades, forêts-galeries et villages aux traditions préservées. On y marche, on y dort chez l’habitant, on y rencontre des paysages que peu de visiteurs connaissent.',
    bestFor: 'Marcheurs, aventuriers, voyageurs en quête de rencontres.',
    activities: ['Randonnée', 'Baignade en cascade', 'Nuit chez l’habitant', 'Quad et buggy'],
  },
  {
    slug: 'culture-traditions', name: 'Culture & Traditions', icon: '🥁', cover: 'dakar.jpg',
    tagline: 'Musique, artisanat et teranga',
    description: 'La teranga, l’hospitalité sénégalaise, n’est pas un slogan : c’est un art de vivre. Musique, mbalax et jazz, artisanat, tissus, cuisine du thieboudienne au yassa, ateliers et fêtes de village rythment tous les voyages.',
    bestFor: 'Tous les voyageurs, surtout ceux qui aiment rencontrer et goûter.',
    activities: ['Cuisine et dégustations', 'Ateliers d’artisanat', 'Concerts et festivals', 'Visites de villages'],
  },
];

export const destinations = [
  {
    slug: 'dakar', name: 'Dakar', region: 'Dakar', image: 'dakar.jpg', coords: [14.7167, -17.4677],
    categories: ['villes-histoire', 'culture-traditions'],
    tagline: 'La capitale créative de l’Afrique de l’Ouest',
    description: 'Presqu’île du Cap-Vert, Dakar est une ville de contrastes : marchés bruyants, corniche face à l’Atlantique, scène artistique foisonnante et plages de surf. C’est la porte d’entrée idéale, à explorer au moins deux jours.',
    highlights: ['Monument de la Renaissance africaine', 'Musée des Civilisations noires', 'Marché Kermel et marchés artisanaux', 'Corniche et village de Ngor', 'Fresques murales et galeries d’art'],
    activities: ['Visite de la ville', 'Surf à Ngor et Ouakam', 'Soirées musicales', 'Cuisine de rue'],
    bestPeriod: 'Novembre à mai', duration: '2 à 3 jours', access: 'Aéroport international Blaise Diagne',
  },
  {
    slug: 'goree', name: 'Île de Gorée', region: 'Dakar', image: 'goree.jpg', coords: [14.6672, -17.398],
    categories: ['villes-histoire'],
    tagline: 'L’île-mémoire aux ruelles colorées',
    description: 'À vingt minutes en bateau de Dakar, Gorée est classée à l’UNESCO. On y visite la Maison des Esclaves, on flâne dans des ruelles sans voiture, entre maisons ocre, bougainvilliers et ateliers d’artistes.',
    highlights: ['Maison des Esclaves', 'Ruelles et places coloniales', 'Ateliers d’artistes', 'Plage et fort d’Estrées'],
    activities: ['Visite guidée', 'Déjeuner de poisson', 'Photographie'],
    bestPeriod: 'Toute l’année', duration: '1/2 journée à 1 jour', access: 'Chaloupe depuis le port de Dakar (environ 20 min)',
  },
  {
    slug: 'lac-rose', name: 'Lac Rose', region: 'Dakar', image: 'lac-rose.jpg', coords: [14.8386, -17.2322],
    categories: ['nature-faune', 'aventure-terroirs'],
    tagline: 'Un lac salé aux reflets roses',
    description: 'Le lac Retba doit sa couleur à des micro-organismes et à sa forte salinité. Les sauniers y récoltent le sel à la main, entre dunes et océan. Une sortie facile, à combiner avec du quad ou du buggy dans les dunes.',
    highlights: ['Récolte du sel', 'Dunes de sable', 'Quad et buggy', 'Ancienne arrivée du Paris-Dakar'],
    activities: ['Balade en pirogue', 'Quad et buggy', 'Photographie'],
    bestPeriod: 'Saison sèche (couleur plus intense)', duration: '1/2 journée', access: 'Environ 35 km de Dakar',
  },
  {
    slug: 'bandia', name: 'Réserve de Bandia', region: 'Thiès', image: 'bandia.jpg', coords: [14.58, -17.0],
    categories: ['nature-faune'],
    tagline: 'Safari à portée de Dakar',
    description: 'Dans une savane parsemée de baobabs, la réserve de Bandia permet d’approcher girafes, rhinocéros, zèbres et antilopes en véhicule 4x4. Un vrai safari de quelques heures, idéal en famille.',
    highlights: ['Girafes et rhinocéros', 'Baobabs centenaires', 'Crocodiles et tortues', 'Safari en 4x4'],
    activities: ['Safari en véhicule', 'Observation d’animaux', 'Balade photographique'],
    bestPeriod: 'Novembre à mai', duration: '1/2 journée', access: 'Environ 65 km de Dakar',
  },
  {
    slug: 'saint-louis', name: 'Saint-Louis', region: 'Saint-Louis', image: 'saint-louis.jpg', coords: [16.0179, -16.4896],
    categories: ['villes-histoire', 'culture-traditions'],
    tagline: 'L’ancienne capitale coloniale du fleuve',
    description: 'Posée sur une île du fleuve Sénégal, Saint-Louis est classée à l’UNESCO. Ses maisons à balcons de fer forgé, son pont Faidherbe et sa Langue de Barbarie en font l’une des villes les plus photogéniques du pays, célèbre aussi pour son festival de jazz.',
    highlights: ['Pont Faidherbe', 'Quartier de l’île et architecture coloniale', 'Langue de Barbarie', 'Festival international de jazz'],
    activities: ['Calèche', 'Pirogue sur le fleuve', 'Concerts', 'Visite des quartiers de pêcheurs'],
    bestPeriod: 'Novembre à mai', duration: '1 à 2 jours', access: 'Environ 260 km de Dakar',
  },
  {
    slug: 'djoudj', name: 'Parc des oiseaux du Djoudj', region: 'Saint-Louis', image: 'djoudj.jpg', coords: [16.35, -16.25],
    categories: ['nature-faune'],
    tagline: 'Un sanctuaire pour les oiseaux migrateurs',
    description: 'Classé à l’UNESCO, le Djoudj accueille chaque hiver des centaines de milliers d’oiseaux venus d’Europe : pélicans blancs, flamants, spatules, hérons. On l’explore en pirogue sur les bras du delta.',
    highlights: ['Colonies de pélicans blancs', 'Flamants et hérons', 'Pirogue dans les chenaux', 'Phacochères et reptiles'],
    activities: ['Observation d’oiseaux', 'Pirogue', 'Photographie'],
    bestPeriod: 'Novembre à avril', duration: '1 journée', access: 'Environ 60 km au nord de Saint-Louis',
  },
  {
    slug: 'saloum', name: 'Delta du Saloum', region: 'Fatick', image: 'saloum.jpg', coords: [13.78, -16.49],
    categories: ['fleuves-mangroves', 'plages-detente', 'nature-faune'],
    tagline: 'Labyrinthe d’îles, de bolongs et de mangroves',
    description: 'Le delta du Saloum, classé à l’UNESCO, est un monde d’eau et de palétuviers. On glisse en pirogue entre les îles de coquillages, on observe les oiseaux et on dort dans des campements au bord de l’eau.',
    highlights: ['Pirogue dans la mangrove', 'Îles et villages de pêcheurs', 'Plage de Palmarin', 'Observation d’oiseaux'],
    activities: ['Pirogue', 'Pêche', 'Nuit en campement', 'Vélo et marche'],
    bestPeriod: 'Novembre à mai', duration: '2 à 3 jours', access: 'Environ 150 à 200 km de Dakar',
  },
  {
    slug: 'casamance', name: 'Casamance', region: 'Ziguinchor', image: 'casamance.jpg', coords: [12.5833, -16.2719],
    categories: ['fleuves-mangroves', 'plages-detente', 'culture-traditions'],
    tagline: 'Le sud vert, entre forêts, fleuve et océan',
    description: 'La Casamance est le Sénégal le plus vert : rizières, forêts, bolongs et plages presque désertes autour de Cap Skirring. Villages diola, cases à étages et accueil chaleureux en font une destination à part. Renseigne-toi sur les conditions de voyage avant le départ.',
    highlights: ['Plages de Cap Skirring', 'Ziguinchor et son marché', 'Île de Carabane', 'Cases à étages de Mlomp'],
    activities: ['Pirogue', 'Plage', 'Visites de villages', 'Cuisine locale'],
    bestPeriod: 'Novembre à mai', duration: '4 à 6 jours', access: 'Vol Dakar–Ziguinchor, route ou bateau',
  },
  {
    slug: 'kedougou', name: 'Pays de Kédougou', region: 'Kédougou', image: 'kedougou.jpg', coords: [12.5579, -12.1743],
    categories: ['aventure-terroirs', 'nature-faune', 'culture-traditions'],
    tagline: 'Collines, cascades et traditions bassari',
    description: 'À l’extrême est, le pays de Kédougou offre des paysages inattendus : plateaux, cascades, forêts-galeries et villages bassari, peul et bédik. C’est le terrain de jeu des randonneurs, à proximité du parc national du Niokolo-Koba.',
    highlights: ['Cascade et village de Dindéfélo', 'Villages bassari et bédik', 'Randonnées sur les plateaux', 'Parc du Niokolo-Koba à proximité'],
    activities: ['Randonnée', 'Baignade en cascade', 'Nuit chez l’habitant'],
    bestPeriod: 'Novembre à février', duration: '3 à 5 jours', access: 'Environ 700 km de Dakar (route ou vol)',
  },
];

export const circuits = [
  {
    slug: 'senegal-essentiel', name: 'Sénégal essentiel', days: 7, level: 'Facile', season: 'Novembre à mai', image: 'circuit-essentiel.jpg',
    categories: ['villes-histoire', 'nature-faune', 'culture-traditions'],
    destinations: ['dakar', 'goree', 'lac-rose', 'bandia', 'saint-louis', 'djoudj'],
    summary: 'Le meilleur du nord et de la capitale : villes, safari, lac rose et oiseaux migrateurs.',
    itinerary: [
      { title: 'Arrivée à Dakar', text: 'Accueil à l’aéroport, installation et premier dîner sénégalais.' },
      { title: 'Dakar et Gorée', text: 'Matinée en ville, après-midi sur l’île de Gorée et sa Maison des Esclaves.' },
      { title: 'Lac Rose et Bandia', text: 'Récolte du sel au lac Rose, puis safari en 4x4 dans la réserve.' },
      { title: 'Route vers Saint-Louis', text: 'Traversée du pays, installation dans l’île coloniale, coucher de soleil sur le fleuve.' },
      { title: 'Parc du Djoudj', text: 'Pirogue au milieu des pélicans et flamants, déjeuner au bord du delta.' },
      { title: 'Saint-Louis', text: 'Calèche dans la vieille ville, Langue de Barbarie, temps libre.' },
      { title: 'Retour et départ', text: 'Retour à Dakar, derniers achats d’artisanat, transfert à l’aéroport.' },
    ],
  },
  {
    slug: 'saloum-mangroves', name: 'Saloum, delta et mangroves', days: 4, level: 'Facile', season: 'Novembre à mai', image: 'circuit-saloum.jpg',
    categories: ['fleuves-mangroves', 'plages-detente'],
    destinations: ['saloum'],
    summary: 'Un court séjour au fil de l’eau, entre îles, oiseaux et campements au bord du delta.',
    itinerary: [
      { title: 'Dakar vers le Saloum', text: 'Route vers le delta, installation dans un campement au bord de l’eau.' },
      { title: 'Pirogue dans la mangrove', text: 'Journée sur les bolongs : oiseaux, pêche traditionnelle, île de coquillages.' },
      { title: 'Villages et plage', text: 'Visite de villages, vélo, plage de Palmarin, coucher de soleil.' },
      { title: 'Retour à Dakar', text: 'Matinée libre puis retour en début d’après-midi.' },
    ],
  },
  {
    slug: 'casamance-secrete', name: 'Casamance secrète', days: 6, level: 'Modéré', season: 'Novembre à mai', image: 'circuit-casamance.jpg',
    categories: ['fleuves-mangroves', 'plages-detente', 'culture-traditions'],
    destinations: ['casamance'],
    summary: 'Villages diola, fleuve, forêts et plages quasi désertes de Cap Skirring.',
    itinerary: [
      { title: 'Arrivée à Ziguinchor', text: 'Accueil, marché et premier repas casamançais.' },
      { title: 'Villages diola', text: 'Cases à étages, rizières, rencontres avec les habitants.' },
      { title: 'Fleuve et Carabane', text: 'Pirogue vers l’île de Carabane, histoire coloniale et ostréiculture.' },
      { title: 'Vers Cap Skirring', text: 'Route au milieu des forêts, installation près de l’océan.' },
      { title: 'Plage et détente', text: 'Journée libre : baignade, pêche, balade sur la plage.' },
      { title: 'Retour', text: 'Transfert à Ziguinchor et retour vers Dakar.' },
    ],
  },
  {
    slug: 'kedougou-aventure', name: 'Kédougou, aventure et terroirs', days: 7, level: 'Sportif', season: 'Novembre à février', image: 'circuit-kedougou.jpg',
    categories: ['aventure-terroirs', 'nature-faune', 'culture-traditions'],
    destinations: ['kedougou'],
    summary: 'Randonnées, cascades et nuits chez l’habitant dans l’est du Sénégal.',
    itinerary: [
      { title: 'Arrivée à Kédougou', text: 'Installation et préparation des randonnées.' },
      { title: 'Plateaux et villages', text: 'Première marche vers un village bédik, rencontre et nuit chez l’habitant.' },
      { title: 'Cascade de Dindéfélo', text: 'Randonnée vers la cascade et baignade.' },
      { title: 'Forêt-galerie', text: 'Observation de la faune, échanges avec les guides locaux.' },
      { title: 'Villages bassari', text: 'Traditions, artisanat et repas partagé.' },
      { title: 'Journée libre ou Niokolo-Koba', text: 'Option safari dans le parc ou repos.' },
      { title: 'Retour', text: 'Départ vers Dakar par la route ou par avion.' },
    ],
  },
];

export const seasons = [
  { name: 'Saison sèche fraîche', months: 'Novembre → février', rating: 'Idéale', note: 'Ciel dégagé, températures agréables, oiseaux migrateurs au Djoudj. C’est la haute saison.' },
  { name: 'Saison sèche chaude', months: 'Mars → mai', rating: 'Bonne', note: 'Chaleur plus forte à l’intérieur, très agréable sur la côte. Festival de jazz de Saint-Louis.' },
  { name: 'Hivernage', months: 'Juin → octobre', rating: 'Verte', note: 'Pluies et nature luxuriante, moins de visiteurs. Certaines pistes sont difficiles (Casamance, Kédougou).' },
];

export const guide = [
  { title: 'Avant de partir', items: ['Passeport valide : vérifie les conditions d’entrée et de visa sur le site officiel de l’ambassade ou du ministère concerné.', 'Vaccin contre la fièvre jaune : recommandé et parfois exigé selon la provenance. Consulte un médecin ou un centre de voyageurs.', 'Souscris une assurance voyage avec rapatriement.'] },
  { title: 'Meilleure période', items: ['De novembre à mai pour la plupart des circuits.', 'L’hivernage (juin à octobre) convient aux voyageurs qui aiment la nature verte et le calme.'] },
  { title: 'Argent', items: ['Monnaie : le franc CFA (XOF).', 'Retraits possibles dans les grandes villes ; prévois du liquide pour les villages et les campements.', 'Les pourboires aux guides et chauffeurs sont d’usage et toujours appréciés.'] },
  { title: 'Langues', items: ['Le français est la langue officielle ; le wolof est la langue la plus parlée.', 'Quelques mots : « Salaam aleikum » (bonjour), « Jërëjëf » (merci), « Teranga » (hospitalité).'] },
  { title: 'Se déplacer', items: ['Taxis, minibus et « Dakar Dem Dikk » en ville.', 'Voitures avec chauffeur pour les circuits ; liaisons aériennes et maritimes vers la Casamance.', 'Prévois des temps de route généreux : les distances paraissent courtes sur la carte.'] },
  { title: 'Santé', items: ['Protection solaire, chapeau et eau en bouteille.', 'Antipaludique : à discuter avec un médecin.', 'Une trousse de première nécessité est utile pour les circuits en brousse.'] },
  { title: 'Valise', items: ['Vêtements légers en coton, un pull pour le soir en saison fraîche.', 'Bonnes chaussures de marche pour Kédougou et les réserves.', 'Adaptateur électrique (prises de type C, D, E ou K), lampe frontale, jumelles.'] },
  { title: 'Savoir-vivre', items: ['Salue toujours avant de demander quelque chose.', 'Tenue décente dans les villages et lieux religieux.', 'Demande l’autorisation avant de photographier une personne.'] },
];
__END__
