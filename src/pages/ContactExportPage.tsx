import { FormEvent, useState } from 'react';
import { Language } from '../data/coffeeData';
import { UI_COPY } from '../data/translations';

interface ContactExportPageProps {
  lang: Language;
}

export function ContactExportPage({ lang }: ContactExportPageProps) {
  const t = UI_COPY[lang];

  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [topicIdx, setTopicIdx] = useState(0);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const topic = t.ct_topics[topicIdx] || t.ct_topics[0];

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !company.trim() || !email.trim() || !message.trim()) {
      setError(t.err_required);
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError(t.err_email);
      return;
    }
    setError('');
    setSubmittedRef(`HRT-INQ-${String(Math.floor(1000 + Math.random() * 9000))}`);
  };

  return (
    <div className="max-w-[1360px] w-full mx-auto px-4 lg:px-8 py-6 lg:py-12 flex flex-col gap-6 lg:gap-12">
      {/* Page Header */}
      <div className="border-b border-outline-variant pb-4 lg:pb-6 flex flex-col gap-2 lg:gap-3">
        <span className="font-label text-label-sm uppercase tracking-widest text-primary">
          <span className="lg:hidden">{t.ct_eyebrow_mobile}</span>
          <span className="hidden lg:inline">{t.ct_eyebrow}</span>
        </span>
        <h1 className="font-display text-display-md-mobile lg:text-display-md uppercase text-on-surface">
          <span className="lg:hidden">{t.ct_title_mobile}</span>
          <span className="hidden lg:inline">{t.ct_title}</span>
        </h1>
        <p className="font-body text-body-md lg:text-body-lg text-on-surface-variant max-w-prose">
          <span className="lg:hidden">{t.ct_desc_mobile}</span>
          <span className="hidden lg:inline">{t.ct_desc}</span>
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        {/* Office & Mill Locations (left on desktop, below form on mobile per Stitch designs) */}
        <section className="order-2 lg:order-1 lg:col-span-5 flex flex-col gap-4 lg:gap-6">
          <div className="bg-surface-container-low border border-outline-variant rounded p-4 lg:p-6 flex flex-col gap-2 lg:gap-3">
            <span className="font-label text-label-sm uppercase text-primary">
              <span className="lg:hidden">{t.hq_eyebrow_mobile}</span>
              <span className="hidden lg:inline">{t.hq_eyebrow}</span>
            </span>
            <h2 className="hidden lg:block font-headline text-headline-md uppercase text-on-surface">
              {t.hq_title}
            </h2>
            <p className="font-body text-body-md text-on-surface-variant text-balance">
              <span className="lg:hidden">{t.hq_addr_mobile}</span>
              <span className="hidden lg:inline">{t.hq_addr}</span>
            </p>
            <div className="pt-2 border-t border-outline-variant flex flex-col gap-1 font-mono text-mono-sm">
              <span className="text-on-surface">trade@highlandroastery.vn</span>
              <span className="text-on-surface-variant tabular-nums">
                Tel / WhatsApp: +84 28 3829 4410
              </span>
              <span className="hidden lg:inline text-on-surface-variant">{t.hq_port}</span>
            </div>
          </div>

          <div className="bg-surface-container-low border border-outline-variant rounded p-4 lg:p-6 flex flex-col gap-2 lg:gap-3">
            <span className="font-label text-label-sm uppercase text-secondary">
              <span className="lg:hidden">{t.mill_eyebrow_mobile}</span>
              <span className="hidden lg:inline">{t.mill_eyebrow}</span>
            </span>
            <h2 className="hidden lg:block font-headline text-headline-md uppercase text-on-surface">
              {t.mill_title}
            </h2>
            <p className="font-body text-body-md text-on-surface-variant text-balance">
              <span className="lg:hidden">{t.mill_addr_mobile}</span>
              <span className="hidden lg:inline">{t.mill_addr}</span>
            </p>
            <div className="pt-2 border-t border-outline-variant flex flex-col gap-1 font-mono text-mono-sm">
              <span className="text-on-surface">qclab@highlandroastery.vn</span>
              <span className="hidden lg:inline text-on-surface-variant">{t.mill_hours}</span>
            </div>
          </div>

          <div className="bg-craft-paper text-on-craft-paper rounded p-4 lg:p-6 border border-outline-variant flex flex-col gap-1 lg:gap-2">
            <span className="font-label text-label-sm uppercase text-basalt-roast">
              <span className="lg:hidden">{t.cred_eyebrow_mobile}</span>
              <span className="hidden lg:inline">{t.cred_eyebrow}</span>
            </span>
            <span className="font-body text-body-md font-semibold">{t.cred_tax}</span>
            <span className="font-mono text-mono-sm">{t.cred_pay}</span>
          </div>
        </section>

        {/* B2B Contact Form (right on desktop, first on mobile) */}
        <section className="order-1 lg:order-2 lg:col-span-7 bg-surface-container-low border border-outline-variant rounded p-4 lg:p-8 flex flex-col gap-4 lg:gap-6">
          <div className="border-b border-outline-variant pb-3 lg:pb-4">
            <h2 className="font-headline text-headline-md lg:text-headline-lg uppercase text-on-surface">
              {t.form_title}
            </h2>
            <p className="font-body text-body-md text-on-surface-variant">
              <span className="lg:hidden">{t.form_sub_mobile}</span>
              <span className="hidden lg:inline">{t.form_sub}</span>
            </p>
          </div>

          {submittedRef ? (
            <div
              role="status"
              className="bg-surface-container-lowest border border-pine-green rounded p-6 flex flex-col gap-4"
            >
              <div className="flex items-center justify-between border-b border-outline-variant pb-3">
                <div className="flex items-center gap-2 text-pine-green">
                  <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                    verified
                  </span>
                  <h3 className="font-headline text-headline-md uppercase">{t.ct_success_title}</h3>
                </div>
                <span className="font-mono text-mono-sm px-2.5 py-1 rounded-sm bg-secondary-container text-on-secondary-container tabular-nums">
                  {submittedRef}
                </span>
              </div>
              <p className="font-body text-body-md text-on-surface-variant">{t.ct_success_desc}</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-surface-container-low p-4 rounded-sm border border-outline-variant font-mono text-mono-sm">
                <div>
                  <span className="text-outline block">{t.f_name}</span>
                  <span className="text-on-surface">{name}</span>
                </div>
                <div>
                  <span className="text-outline block">{t.f_company_contact}</span>
                  <span className="text-on-surface">{company}</span>
                </div>
                <div>
                  <span className="text-outline block">{t.f_email_work}</span>
                  <span className="text-on-surface">{email}</span>
                </div>
                <div>
                  <span className="text-outline block">{t.f_topic}</span>
                  <span className="text-primary">{topic}</span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  setSubmittedRef(null);
                  setName('');
                  setCompany('');
                  setEmail('');
                  setMessage('');
                }}
                className="self-start px-4 py-2 rounded-sm border border-outline-variant bg-surface-container-low hover:border-primary font-label text-label-lg uppercase transition-colors"
              >
                {t.btn_new_request}
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 lg:gap-5">
              <label className="flex flex-col gap-1 lg:gap-2">
                <span className="font-label text-label-lg text-on-surface">{t.f_name} *</span>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={t.p_name}
                  className="w-full px-3.5 lg:px-4 py-2.5 lg:py-3 rounded-sm bg-surface-container-lowest border border-outline-variant text-on-surface placeholder-outline focus:border-primary focus:outline-none text-body-md"
                />
              </label>

              <label className="flex flex-col gap-1 lg:gap-2">
                <span className="font-label text-label-lg text-on-surface">
                  {t.f_company_contact} *
                </span>
                <input
                  type="text"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder={t.p_company_contact}
                  className="w-full px-3.5 lg:px-4 py-2.5 lg:py-3 rounded-sm bg-surface-container-lowest border border-outline-variant text-on-surface placeholder-outline focus:border-primary focus:outline-none text-body-md"
                />
              </label>

              <label className="flex flex-col gap-1 lg:gap-2">
                <span className="font-label text-label-lg text-on-surface">{t.f_email_work} *</span>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.com"
                  className="w-full px-3.5 lg:px-4 py-2.5 lg:py-3 rounded-sm bg-surface-container-lowest border border-outline-variant text-on-surface placeholder-outline focus:border-primary focus:outline-none text-body-md"
                />
              </label>

              <label className="flex flex-col gap-1 lg:gap-2">
                <span className="font-label text-label-lg text-on-surface">{t.f_topic}</span>
                <select
                  value={topicIdx}
                  onChange={(e) => setTopicIdx(Number(e.target.value))}
                  className="w-full px-3.5 lg:px-4 py-2.5 lg:py-3 rounded-sm bg-surface-container-lowest border border-outline-variant text-on-surface focus:border-primary focus:outline-none text-body-md"
                >
                  {t.ct_topics.map((opt, idx) => (
                    <option key={opt} value={idx}>
                      {opt}
                    </option>
                  ))}
                </select>
              </label>

              <label className="sm:col-span-2 flex flex-col gap-1 lg:gap-2">
                <span className="font-label text-label-lg text-on-surface">{t.f_msg} *</span>
                <textarea
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={t.p_msg}
                  className="w-full px-3.5 lg:px-4 py-2.5 lg:py-3 rounded-sm bg-surface-container-lowest border border-outline-variant text-on-surface placeholder-outline focus:border-primary focus:outline-none text-body-md"
                />
              </label>

              {error && (
                <div
                  role="alert"
                  className="sm:col-span-2 px-3.5 py-2.5 rounded-sm bg-error-container text-on-error-container font-body text-body-md flex items-center gap-2"
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    error
                  </span>
                  <span>{error}</span>
                </div>
              )}

              <div className="sm:col-span-2 flex justify-end pt-1 lg:pt-2">
                <button
                  type="submit"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 lg:px-8 py-3 lg:py-3.5 rounded-sm bg-basalt-roast text-on-basalt-roast hover:bg-tertiary hover:text-on-tertiary transition-colors duration-state-change whitespace-nowrap"
                >
                  <span className="font-label text-label-lg uppercase tracking-wider">
                    <span className="lg:hidden">{t.btn_send_mobile}</span>
                    <span className="hidden lg:inline">{t.btn_send}</span>
                  </span>
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    send
                  </span>
                </button>
              </div>
            </form>
          )}
        </section>
      </div>
    </div>
  );
}
