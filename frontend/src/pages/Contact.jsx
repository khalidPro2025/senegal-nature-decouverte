import SEO from '../components/SEO';
import InquiryForm from '../components/InquiryForm';
import { CONTACT } from '../config';
import { Mail, Phone, MapPin } from 'lucide-react';

export default function Contact() {
  return (
    <div className="container-x grid gap-12 pt-28 lg:grid-cols-2">
      <SEO
        title="Contact & devis"
        description="Demandez votre devis gratuit pour un voyage au Sénégal. Réponse sous 24 h."
      />

      <div>
        <p className="section-kicker-dark">Devis gratuit</p><h1 className="page-title">Parlons de votre voyage</h1>
        <p className="mt-3 text-night/70">
          Décrivez votre projet : nous vous répondons sous 24 h avec une proposition personnalisée.
        </p>

        <ul className="mt-8 space-y-4">
          {CONTACT.emails.map((email) => (
            <li key={email} className="flex gap-3">
              <Mail className="text-brand shrink-0" />
              <a href={`mailto:${email}`} className="hover:underline">{email}</a>
            </li>
          ))}

          {CONTACT.phones.map((phone) => (
            <li key={phone} className="flex gap-3">
              <Phone className="text-brand shrink-0" />
              <a href={`tel:${phone.replace(/[^\d+]/g, '')}`} className="hover:underline">
                {phone}
              </a>
            </li>
          ))}

          <li className="flex gap-3">
            <MapPin className="text-brand shrink-0" />
            <span>{CONTACT.address}</span>
          </li>
        </ul>
      </div>

      <div className="rounded-3xl bg-white p-6 shadow-lg sm:p-8">
        <InquiryForm type="devis" />
      </div>
    </div>
  );
}
