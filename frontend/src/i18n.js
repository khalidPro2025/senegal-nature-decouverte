import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  fr: {
    translation: {
      nav: {
        home: 'Accueil',
        destinations: 'Destinations',
        circuits: 'Circuits',
        excursions: 'Excursions',
        accommodations: 'Hébergements',
        accommodation: 'Hébergements',
        culture: 'Culture',
        guide: 'Guide pratique',
        contact: 'Contact',
        quote: 'Demander un devis',
        openMenu: 'Ouvrir le menu',
        closeMenu: 'Fermer le menu',
        language: 'Changer de langue',
      },

      hero: {
        kicker: 'Découvrez le Sénégal autrement',
        title: 'Découvrez le Sénégal autrement',
        subtitle: 'Explorez les paysages, les cultures, les expériences authentiques du Sénégal, et participez à une activité de protection de l’environnement.',
        cta1: 'Explorer les destinations',
        cta2: 'Nous contacter',
        discover: 'Explorer les destinations',
        contact: 'Nous contacter',
        search: 'Rechercher une destination',
      },

      home: {
        destinations: 'Nos destinations',
        destinationsSub: 'Découvrez les lieux qui font la richesse du Sénégal.',
        circuits: 'Nos circuits',
        why: 'Pourquoi découvrir le Sénégal avec nous ?',
        when: 'Quand partir au Sénégal ?',
        all: 'Tout voir',
      },

      search: {
        placeholder: 'Rechercher une destination...',
        label: 'Rechercher une destination',
        button: 'Rechercher',
        clear: 'Effacer la recherche',
        noResults: 'Aucune destination trouvée.',
        results: 'Résultats de recherche',
      },

      form: {
        title: 'Contactez-nous',
        subtitle: 'Une question ou une demande d’information ? Écrivez-nous.',
        name: 'Nom complet',
        email: 'Adresse e-mail',
        phone: 'Téléphone',
        circuit: 'Destination ou circuit souhaité',
        travelers: 'Nombre de voyageurs',
        date: 'Date envisagée',
        message: 'Votre message',
        submit: 'Envoyer ma demande',
        sending: 'Envoi en cours...',
        success: 'Votre demande a bien été envoyée. Merci de nous avoir contactés.',
        error: 'Une erreur est survenue. Veuillez réessayer.',
        required: 'Ce champ est obligatoire.',
        invalidEmail: 'Veuillez saisir une adresse e-mail valide.',
        messagePlaceholder: 'Décrivez votre demande...',
        privacy: 'Vos informations sont utilisées uniquement pour répondre à votre demande.',
      },

      common: {
        discover: 'Découvrir',
        learnMore: 'En savoir plus',
        readMore: 'Lire la suite',
        back: 'Retour',
        loading: 'Chargement...',
        person: 'personne',
        persons: 'personnes',
        days: 'jours',
        from: 'À partir de',
        activities: 'Activités',
        bestTime: 'Meilleure période',
        highlights: 'Points forts',
        included: 'Inclus',
        itinerary: 'Itinéraire',
        notIncluded: 'Non inclus',
        indicativePrice: 'Tarif indicatif',
        requestInformation: 'Demander des informations',
      },

      footer: {
        tagline: 'Explorez les paysages, les destinations et la richesse culturelle du Sénégal.',
        description: 'Explorez les paysages, les destinations et la richesse culturelle du Sénégal.',
        explore: 'Explorer',
        navigation: 'Navigation',
        contact: 'Nous contacter',
        contactNotice: 'N’hésitez pas à nous contacter pour toute demande d’information.',
        follow: 'Suivez-nous',
        rights: 'Tous droits réservés.',
        legal: 'Informations légales',
      },
    },
  },

  en: {
    translation: {
      nav: {
        home: 'Home',
        destinations: 'Destinations',
        circuits: 'Tours',
        excursions: 'Excursions',
        accommodations: 'Accommodation',
        accommodation: 'Accommodation',
        culture: 'Culture',
        guide: 'Travel guide',
        contact: 'Contact',
        quote: 'Request a quote',
        openMenu: 'Open menu',
        closeMenu: 'Close menu',
        language: 'Change language',
      },

      hero: {
        kicker: 'Discover Senegal in a different way',
        title: 'Discover Senegal in a different way',
        subtitle: 'Explore Senegal’s landscapes, cultures and authentic experiences.',
        cta1: 'Explore destinations',
        cta2: 'Contact us',
        discover: 'Explore destinations',
        contact: 'Contact us',
        search: 'Search for a destination',
      },

      home: {
        destinations: 'Our destinations',
        destinationsSub: 'Discover the places that make Senegal unique.',
        circuits: 'Our tours',
        why: 'Why discover Senegal with us?',
        when: 'When should you visit Senegal?',
        all: 'View all',
      },

      search: {
        placeholder: 'Search for a destination...',
        label: 'Search for a destination',
        button: 'Search',
        clear: 'Clear search',
        noResults: 'No destination found.',
        results: 'Search results',
      },

      form: {
        title: 'Contact us',
        subtitle: 'Have a question or need information? Send us a message.',
        name: 'Full name',
        email: 'Email address',
        phone: 'Phone',
        circuit: 'Preferred destination or tour',
        travelers: 'Number of travellers',
        date: 'Preferred date',
        message: 'Your message',
        submit: 'Send my request',
        sending: 'Sending...',
        success: 'Your request has been sent successfully. Thank you for contacting us.',
        error: 'An error occurred. Please try again.',
        required: 'This field is required.',
        invalidEmail: 'Please enter a valid email address.',
        messagePlaceholder: 'Describe your request...',
        privacy: 'Your information is only used to respond to your request.',
      },

      common: {
        discover: 'Discover',
        learnMore: 'Learn more',
        readMore: 'Read more',
        back: 'Back',
        loading: 'Loading...',
        person: 'person',
        persons: 'people',
        days: 'days',
        from: 'From',
        activities: 'Activities',
        bestTime: 'Best time to visit',
        highlights: 'Highlights',
        included: 'Included',
        itinerary: 'Itinerary',
        notIncluded: 'Not included',
        indicativePrice: 'Indicative price',
        requestInformation: 'Request information',
      },

      footer: {
        tagline: 'Explore Senegal’s landscapes, destinations and cultural heritage.',
        description: 'Explore Senegal’s landscapes, destinations and cultural heritage.',
        explore: 'Explore',
        navigation: 'Navigation',
        contact: 'Contact us',
        contactNotice: 'Feel free to contact us if you need any further information.',
        follow: 'Follow us',
        rights: 'All rights reserved.',
        legal: 'Legal information',
      },
    },
  },
};

const savedLanguage =
  typeof window !== 'undefined'
    ? localStorage.getItem('lang')
    : null;

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: savedLanguage === 'en' ? 'en' : 'fr',
    fallbackLng: 'fr',
    interpolation: {
      escapeValue: false,
    },
    returnNull: false,
  });

i18n.on('languageChanged', (language) => {
  if (typeof document !== 'undefined') {
    document.documentElement.lang = language;
  }

  if (typeof window !== 'undefined') {
    localStorage.setItem('lang', language);
  }
});

if (typeof document !== 'undefined') {
  document.documentElement.lang = i18n.language;
}

export default i18n;
