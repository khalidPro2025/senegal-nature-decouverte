import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Send, CheckCircle, AlertCircle } from 'lucide-react';

const INITIAL_FORM = {
  name: '',
  email: '',
  phone: '',
  circuit: '',
  travelers: '',
  date: '',
  message: '',
  website: '',
};

export default function InquiryForm() {
  const { t } = useTranslation();

  const [form, setForm] = useState(INITIAL_FORM);
  const [status, setStatus] = useState('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const updateField = (event) => {
    const { name, value } = event.target;

    setForm((current) => ({
      ...current,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    setStatus('loading');
    setErrorMessage('');

    const payload = {
      type: 'contact',
      name: form.name.trim(),
      email: form.email.trim(),
      phone: form.phone.trim() || undefined,
      circuit: form.circuit.trim() || undefined,
      travelers: form.travelers
        ? Number(form.travelers)
        : undefined,
      date: form.date || undefined,
      message: form.message.trim(),
      website: form.website,
    };

    try {
      const response = await fetch('/api/inquiries', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(data.error || t('form.error'));
      }

      setStatus('success');
      setForm(INITIAL_FORM);
    } catch (error) {
      setStatus('error');
      setErrorMessage(error.message || t('form.error'));
    }
  };

  if (status === 'success') {
    return (
      <div
        className="rounded-2xl border border-green-200 bg-green-50 p-6 text-green-900"
        role="status"
        aria-live="polite"
      >
        <CheckCircle size={32} className="mb-3" aria-hidden="true" />
        <p className="font-semibold">{t('form.success')}</p>
        <button
          type="button"
          className="btn btn-outline mt-5"
          onClick={() => setStatus('idle')}
        >
          {t('form.title')}
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {status === 'error' && (
        <div
          className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800"
          role="alert"
        >
          <AlertCircle size={20} className="mt-0.5 shrink-0" />
          <span>{errorMessage || t('form.error')}</span>
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="inquiry-name" className="form-label">
            {t('form.name')} *
          </label>
          <input
            id="inquiry-name"
            className="input"
            name="name"
            value={form.name}
            onChange={updateField}
            autoComplete="name"
            minLength={2}
            maxLength={100}
            required
          />
        </div>

        <div>
          <label htmlFor="inquiry-email" className="form-label">
            {t('form.email')} *
          </label>
          <input
            id="inquiry-email"
            className="input"
            type="email"
            name="email"
            value={form.email}
            onChange={updateField}
            autoComplete="email"
            maxLength={150}
            required
          />
        </div>

        <div>
          <label htmlFor="inquiry-phone" className="form-label">
            {t('form.phone')}
          </label>
          <input
            id="inquiry-phone"
            className="input"
            type="tel"
            name="phone"
            value={form.phone}
            onChange={updateField}
            autoComplete="tel"
            maxLength={30}
          />
        </div>

        <div>
          <label htmlFor="inquiry-circuit" className="form-label">
            {t('form.circuit')}
          </label>
          <input
            id="inquiry-circuit"
            className="input"
            name="circuit"
            value={form.circuit}
            onChange={updateField}
            maxLength={150}
          />
        </div>

        <div>
          <label htmlFor="inquiry-travelers" className="form-label">
            {t('form.travelers')}
          </label>
          <input
            id="inquiry-travelers"
            className="input"
            type="number"
            name="travelers"
            value={form.travelers}
            onChange={updateField}
            min="1"
            max="100"
            step="1"
          />
        </div>

        <div>
          <label htmlFor="inquiry-date" className="form-label">
            {t('form.date')}
          </label>
          <input
            id="inquiry-date"
            className="input"
            type="date"
            name="date"
            value={form.date}
            onChange={updateField}
          />
        </div>
      </div>

      <div>
        <label htmlFor="inquiry-message" className="form-label">
          {t('form.message')} *
        </label>
        <textarea
          id="inquiry-message"
          className="input"
          name="message"
          value={form.message}
          onChange={updateField}
          placeholder={t('form.messagePlaceholder')}
          minLength={5}
          maxLength={3000}
          rows={5}
          required
        />
      </div>

      {/* Champ anti-spam : ne pas supprimer */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          left: '-10000px',
          width: '1px',
          height: '1px',
          overflow: 'hidden',
        }}
      >
        <label htmlFor="inquiry-website">Ne pas remplir ce champ</label>
        <input
          id="inquiry-website"
          name="website"
          value={form.website}
          onChange={updateField}
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <p className="text-sm text-gray-500">
        {t('form.privacy')}
      </p>

      <button
        type="submit"
        className="btn btn-primary w-full sm:w-auto"
        disabled={status === 'loading'}
      >
        <Send size={17} aria-hidden="true" />
        {status === 'loading' ? t('form.sending') : t('form.submit')}
      </button>
    </form>
  );
}
