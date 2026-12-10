import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  MessageCircle, X, Send, Phone, Mail, ArrowLeft, ExternalLink,
} from 'lucide-react';
import { CONTACT, WHATSAPP } from '../config';
import { circuits, excursions, guide } from '../data/content';

const MENU = [
  { id: 'circuits', label: 'Circuits', to: '/circuits' },
  { id: 'excursions', label: 'Excursions', to: '/excursions' },
  { id: 'hebergements', label: 'Hébergements', to: '/hebergements' },
  { id: 'culture', label: 'Culture', to: '/culture' },
  { id: 'guide', label: 'Guide pratique', to: '/guide' },
  { id: 'contact', label: 'Contact' },
];

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      from: 'bot',
      text: 'Bonjour et bienvenue sur Sénégal Nature & Découverte ! 🌍 Que souhaitez-vous découvrir ?',
    },
  ]);
  const [items, setItems] = useState([]);
  const [activeSection, setActiveSection] = useState('');

  const chooseSection = (section) => {
    setMessages((previous) => [
      ...previous,
      { from: 'user', text: section.label },
    ]);
    setActiveSection(section.id);

    let response = '';
    let cards = [];

    switch (section.id) {
      case 'circuits':
        response = 'Découvrez nos circuits au Sénégal. Sélectionnez un circuit pour consulter son programme.';
        cards = circuits.map((item) => ({
          title: item.title,
          description: `${item.days} jours — ${item.summary}`,
          to: `/circuits/${item.slug}`,
        }));
        break;

      case 'excursions':
        response = 'Voici quelques expériences à découvrir au Sénégal. Les conditions et disponibilités sont à confirmer auprès de notre équipe.';
        cards = excursions.map((item) => ({
          title: item.title,
          description: item.description,
          to: '/excursions',
        }));
        break;

      case 'hebergements':
        response = 'Retrouvez notre rubrique dédiée aux hébergements pour découvrir les possibilités de séjour au Sénégal.';
        cards = [{ title: 'Découvrir les hébergements', description: 'Consulter la rubrique Hébergements.', to: '/hebergements' }];
        break;

      case 'culture':
        response = 'Partez à la découverte du patrimoine, des traditions et de la diversité culturelle du Sénégal.';
        cards = [{ title: 'Découvrir la culture sénégalaise', description: 'Explorez notre sélection culturelle.', to: '/culture' }];
        break;

      case 'guide':
        response = 'Voici quelques informations pratiques pour préparer votre voyage.';
        cards = guide.map((item) => ({
          title: item.q,
          description: item.a,
          to: '/guide',
        }));
        break;

      case 'contact':
        response = 'Notre équipe est à votre disposition pour répondre à vos questions et demandes d’information.';
        cards = [];
        break;

      default:
        response = 'Comment pouvons-nous vous aider ?';
    }

    setMessages((previous) => [...previous, { from: 'bot', text: response }]);
    setItems(cards);
  };

  const goBack = () => {
    setMessages((previous) => [
      ...previous,
      { from: 'user', text: 'Retour au menu' },
      { from: 'bot', text: 'Bien sûr ! Que souhaitez-vous découvrir ?' },
    ]);
    setItems([]);
    setActiveSection('');
  };

  return (
    <>
      {isOpen && (
        <section
          className="fixed bottom-24 right-4 z-50 flex h-[min(620px,calc(100dvh-120px))] w-[min(390px,calc(100vw-32px))] flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-2xl"
          role="dialog"
          aria-label="Assistant Sénégal Nature et Découverte"
        >
          <header className="flex items-center justify-between bg-[#075b32] px-4 py-4 text-white">
            <div>
              <p className="font-bold">Sénégal Nature & Découverte</p>
              <p className="text-xs text-green-100">Assistant de voyage</p>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Fermer le chatbot"
              className="rounded-full p-2 transition hover:bg-white/15"
            >
              <X size={21} />
            </button>
          </header>

          <div className="flex-1 space-y-3 overflow-y-auto bg-[#faf9f5] p-4">
            {messages.map((message, index) => (
              <div
                key={index}
                className={`max-w-[90%] rounded-2xl px-3 py-2 text-sm leading-relaxed ${
                  message.from === 'user'
                    ? 'ml-auto rounded-br-sm bg-[#00853f] text-white'
                    : 'mr-auto rounded-bl-sm border border-gray-100 bg-white text-gray-800 shadow-sm'
                }`}
              >
                {message.text}
              </div>
            ))}

            {activeSection === 'contact' && (
              <div className="space-y-2 rounded-xl border border-gray-100 bg-white p-3 shadow-sm">
                {CONTACT.emails.map((email) => (
                  <a
                    key={email}
                    href={`mailto:${email}`}
                    className="flex items-center gap-2 break-all text-sm font-medium text-[#075b32] hover:underline"
                  >
                    <Mail size={17} /> {email}
                  </a>
                ))}
                {CONTACT.phones.map((phone) => (
                  <a
                    key={phone}
                    href={`tel:${phone.replace(/[^\d+]/g, '')}`}
                    className="flex items-center gap-2 text-sm font-medium text-[#075b32] hover:underline"
                  >
                    <Phone size={17} /> {phone}
                  </a>
                ))}
                <a
                  href={`https://wa.me/${WHATSAPP}`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 rounded-lg bg-[#25D366] px-3 py-2 text-sm font-semibold text-white hover:bg-green-600"
                >
                  <MessageCircle size={17} /> Contacter sur WhatsApp
                  <ExternalLink size={14} />
                </a>
              </div>
            )}

            {items.length > 0 && (
              <div className="space-y-2">
                {items.map((item, index) => (
                  <Link
                    key={`${item.title}-${index}`}
                    to={item.to}
                    onClick={() => setIsOpen(false)}
                    className="block rounded-xl border border-gray-100 bg-white p-3 shadow-sm transition hover:border-green-300 hover:bg-green-50"
                  >
                    <span className="block text-sm font-bold text-[#075b32]">
                      {item.title}
                    </span>
                    <span className="mt-1 block text-xs leading-relaxed text-gray-600">
                      {item.description}
                    </span>
                  </Link>
                ))}
              </div>
            )}
          </div>

          <footer className="border-t border-gray-100 bg-white p-3">
            {activeSection && (
              <button
                type="button"
                onClick={goBack}
                className="mb-3 flex items-center gap-2 text-sm font-semibold text-[#075b32] hover:underline"
              >
                <ArrowLeft size={16} /> Retour au menu
              </button>
            )}

            <p className="mb-2 text-xs font-semibold text-gray-500">
              {activeSection ? 'Autres rubriques' : 'Choisissez une rubrique'}
            </p>
            <div className="flex flex-wrap gap-2">
              {MENU.map((section) => (
                <button
                  key={section.id}
                  type="button"
                  onClick={() => chooseSection(section)}
                  className="rounded-full border border-green-200 bg-green-50 px-3 py-2 text-xs font-semibold text-[#075b32] transition hover:bg-green-100"
                >
                  {section.label}
                </button>
              ))}
            </div>
          </footer>
        </section>
      )}

      <button
        type="button"
        onClick={() => setIsOpen((value) => !value)}
        aria-label={isOpen ? 'Fermer le chatbot' : 'Ouvrir le chatbot'}
        aria-expanded={isOpen}
        className="fixed bottom-5 right-5 z-50 grid h-14 w-14 place-items-center rounded-full bg-[#075b32] text-white shadow-lg transition hover:scale-110 hover:bg-[#00853f]"
      >
        {isOpen ? <X size={25} /> : <MessageCircle size={25} />}
      </button>
    </>
  );
}
