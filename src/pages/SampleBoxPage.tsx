import { FormEvent, useState } from 'react';
import {
  COFFEE_LOTS,
  Language,
  PageRoute,
  SAMPLE_WEIGHT_OPTIONS,
  SampleCartItem,
  SampleWeightOption,
} from '../data/coffeeData';
import { UI_COPY } from '../data/translations';

interface SampleBoxPageProps {
  lang: Language;
  items: SampleCartItem[];
  onChangeWeight: (lotId: string, weight: SampleWeightOption) => void;
  onRemoveItem: (lotId: string) => void;
  onAddSample: (lotId: string) => void;
  onNavigate: (route: PageRoute, lotId?: string) => void;
  onClearAfterOrder?: () => void;
}

export function SampleBoxPage({
  lang,
  items,
  onChangeWeight,
  onRemoveItem,
  onAddSample,
  onNavigate,
}: SampleBoxPageProps) {
  const t = UI_COPY[lang];

  const [contact, setContact] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [volumeIdx, setVolumeIdx] = useState(0);
  const [courier, setCourier] = useState('');
  const [error, setError] = useState('');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const totalGrams = items.reduce((sum, item) => {
    const opt = SAMPLE_WEIGHT_OPTIONS.find((w) => w.id === item.weight);
    return sum + (opt ? opt.grams : 300);
  }, 0);

  const missingLots = COFFEE_LOTS.filter(
    (lot) => !items.some((item) => item.lotId === lot.id)
  );

  const handleDispatchSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (items.length === 0) {
      setError(t.err_empty_box);
      return;
    }
    if (!contact.trim() || !email.trim() || !address.trim()) {
      setError(t.err_required);
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError(t.err_email);
      return;
    }
    setError('');
    setSubmittedRef(`HRT-SMP-${String(Math.floor(1000 + Math.random() * 9000))}`);
  };

  return (
    <div className="max-w-[1360px] w-full mx-auto px-4 lg:px-8 py-6 lg:py-10 flex flex-col gap-6 lg:gap-10">
      {/* Page Header */}
      <div className="border-b border-outline-variant pb-4 lg:pb-6 flex flex-col md:flex-row md:items-end justify-between gap-2 lg:gap-4">
        <div>
          <span className="font-label text-label-sm uppercase tracking-widest text-primary block mb-1.5 lg:mb-2">
            <span className="lg:hidden">{t.sb_eyebrow_mobile}</span>
            <span className="hidden lg:inline">{t.sb_eyebrow}</span>
          </span>
          <h1 className="font-display text-display-md-mobile lg:text-display-md uppercase text-on-surface tabular-nums">
            <span className="lg:hidden">
              {t.sb_title_mobile_prefix} ({items.length} {t.sb_title_suffix})
            </span>
            <span className="hidden lg:inline">
              {t.sb_title_prefix} ({items.length} {t.sb_title_suffix})
            </span>
          </h1>
        </div>
        <span className="self-start md:self-auto font-mono text-mono-sm px-2.5 lg:px-3 py-1 lg:py-1.5 rounded-sm bg-pine-green text-on-pine-green">
          {t.sb_badge}
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        {/* Left: Selected Sample Lots */}
        <section className="lg:col-span-7 flex flex-col gap-3 lg:gap-4">
          {items.length === 0 ? (
            <div className="bg-surface-container-low border border-outline-variant rounded p-6 lg:p-8 flex flex-col items-start gap-3">
              <h2 className="font-headline text-headline-md uppercase text-on-surface">
                {t.sb_empty_title}
              </h2>
              <p className="font-body text-body-md text-on-surface-variant">{t.sb_empty_desc}</p>
              <button
                type="button"
                onClick={() => onNavigate('home')}
                className="px-5 py-2.5 rounded-sm bg-basalt-roast text-on-basalt-roast font-label text-label-lg uppercase tracking-wider hover:bg-tertiary transition-colors"
              >
                {t.sb_empty_cta}
              </button>
            </div>
          ) : (
            items.map((item) => {
              const lot = COFFEE_LOTS.find((l) => l.id === item.lotId);
              if (!lot) return null;
              return (
                <article
                  key={lot.id}
                  className="bg-surface-container-low border border-outline-variant rounded p-4 lg:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 lg:gap-4"
                >
                  <div className="flex flex-col gap-1 w-full sm:w-auto">
                    <div className="flex items-center justify-between sm:justify-start gap-2">
                      <button
                        type="button"
                        onClick={() => onNavigate('product', lot.id)}
                        className="font-mono text-mono-sm text-primary hover:underline"
                      >
                        {lang === 'vi' ? 'LÔ' : 'LOT'} #{lot.code}
                      </button>
                      <span
                        className={`px-2 py-0.5 rounded-sm font-mono text-mono-sm tabular-nums ${
                          lot.scoreVariant === 'pine'
                            ? 'bg-pine-green text-on-pine-green'
                            : 'bg-basalt-roast text-on-basalt-roast'
                        }`}
                      >
                        {lot.score}
                      </span>
                    </div>
                    <h2 className="font-headline text-headline-md uppercase text-on-surface">
                      {lot.sampleTitle[lang]}
                    </h2>
                    <span className="hidden sm:inline font-body text-body-md text-on-surface-variant tabular-nums">
                      {lot.elevation} • {lang === 'vi' ? 'Sàng' : 'Screen'}{' '}
                      {lot.screenShort.replace('S', '')} • HS {lot.hsCode}
                    </span>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-2 lg:gap-3 w-full sm:w-auto pt-2 sm:pt-0 border-t sm:border-t-0 border-outline-variant">
                    <select
                      aria-label={`${lot.code} sample weight`}
                      value={item.weight}
                      onChange={(e) => onChangeWeight(lot.id, e.target.value as SampleWeightOption)}
                      className="flex-1 sm:flex-initial px-2.5 lg:px-3 py-1.5 lg:py-2 rounded-sm bg-surface-container-lowest border border-outline-variant text-on-surface font-mono text-mono-sm focus:border-primary focus:outline-none"
                    >
                      {SAMPLE_WEIGHT_OPTIONS.map((opt) => (
                        <option key={opt.id} value={opt.id}>
                          {opt.label[lang]}
                        </option>
                      ))}
                    </select>
                    <button
                      type="button"
                      onClick={() => onRemoveItem(lot.id)}
                      aria-label={lang === 'vi' ? `Xóa lô ${lot.code}` : `Remove lot ${lot.code}`}
                      className="w-9 h-9 inline-flex items-center justify-center rounded-sm bg-surface-container-high border border-outline-variant text-outline hover:text-error transition-colors shrink-0"
                    >
                      <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                        delete
                      </span>
                    </button>
                  </div>
                </article>
              );
            })
          )}

          {/* Quick-add missing lots if fewer than 3 */}
          {missingLots.length > 0 && (
            <div className="bg-surface-container-low border border-outline-variant rounded p-4 flex flex-wrap items-center justify-between gap-3">
              <span className="font-label text-label-sm uppercase text-outline">
                {t.sb_add_more}
              </span>
              <div className="flex flex-wrap gap-2">
                {missingLots.map((lot) => (
                  <button
                    key={lot.id}
                    type="button"
                    onClick={() => onAddSample(lot.id)}
                    className="px-3 py-1.5 rounded-sm bg-surface-container-lowest border border-outline-variant hover:border-primary font-mono text-mono-sm text-on-surface transition-colors"
                  >
                    + #{lot.code} ({lot.processShort})
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* B2B Sample Policy Note */}
          <div className="bg-craft-paper text-on-craft-paper rounded p-4 lg:p-5 border border-outline-variant flex items-start gap-3 lg:gap-4">
            <span
              className="material-symbols-outlined text-basalt-roast text-title-lg lg:text-headline-md shrink-0"
              aria-hidden="true"
            >
              verified
            </span>
            <div className="flex flex-col gap-1">
              <span className="font-title text-title-md">
                <span className="lg:hidden">{t.policy_title_mobile}</span>
                <span className="hidden lg:inline">{t.policy_title}</span>
              </span>
              <p className="font-body text-body-md">
                <span className="lg:hidden">{t.policy_desc_mobile}</span>
                <span className="hidden lg:inline">{t.policy_desc}</span>
              </p>
            </div>
          </div>
        </section>

        {/* Right: Dispatch & Target Container Form */}
        <aside className="lg:col-span-5 bg-surface-container-low border border-outline-variant rounded p-4 lg:p-6 flex flex-col gap-4 lg:gap-5">
          <div className="border-b border-outline-variant pb-3 lg:pb-4 flex items-center justify-between">
            <h2 className="font-headline text-headline-md uppercase text-on-surface">
              <span className="lg:hidden">{t.aside_title_mobile}</span>
              <span className="hidden lg:inline">{t.aside_title}</span>
            </h2>
            <span className="font-mono text-mono-md tabular-nums text-primary">
              {t.aside_total_prefix} {totalGrams}g
            </span>
          </div>

          {submittedRef ? (
            <div
              role="status"
              className="bg-surface-container-lowest border border-pine-green rounded p-5 flex flex-col gap-3"
            >
              <div className="flex items-center justify-between border-b border-outline-variant pb-2.5">
                <span className="font-headline text-title-lg uppercase text-pine-green">
                  {t.sb_success_title}
                </span>
                <span className="font-mono text-mono-sm px-2 py-0.5 rounded-sm bg-secondary-container text-on-secondary-container tabular-nums">
                  {submittedRef}
                </span>
              </div>
              <p className="font-body text-body-md text-on-surface-variant">{t.sb_success_desc}</p>
              <div className="bg-surface-container-low p-3 rounded-sm border border-outline-variant font-mono text-mono-sm flex flex-col gap-1">
                <span>{contact}</span>
                <span className="text-on-surface-variant">{email}</span>
                <span className="text-primary">
                  {items.length} {t.sb_title_suffix} • {totalGrams}g
                </span>
              </div>
              <button
                type="button"
                onClick={() => {
                  setSubmittedRef(null);
                  setContact('');
                  setEmail('');
                  setAddress('');
                  setCourier('');
                }}
                className="self-start px-4 py-2 rounded-sm border border-outline-variant bg-surface-container-low hover:border-primary font-label text-label-lg uppercase transition-colors"
              >
                {t.btn_new_request}
              </button>
            </div>
          ) : (
            <form onSubmit={handleDispatchSubmit} className="flex flex-col gap-3.5 lg:gap-4">
              <label className="flex flex-col gap-1 lg:gap-1.5">
                <span className="font-label text-label-lg text-on-surface">{t.f_contact} *</span>
                <input
                  type="text"
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  placeholder={t.p_contact}
                  className="w-full px-3.5 lg:px-4 py-2.5 rounded-sm bg-surface-container-lowest border border-outline-variant text-on-surface placeholder-outline focus:border-primary focus:outline-none text-body-md"
                />
              </label>

              <label className="flex flex-col gap-1 lg:gap-1.5">
                <span className="font-label text-label-lg text-on-surface">{t.f_email} *</span>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="procurement@roastery.vn"
                  className="w-full px-3.5 lg:px-4 py-2.5 rounded-sm bg-surface-container-lowest border border-outline-variant text-on-surface placeholder-outline focus:border-primary focus:outline-none text-body-md"
                />
              </label>

              <label className="flex flex-col gap-1 lg:gap-1.5">
                <span className="font-label text-label-lg text-on-surface">
                  <span className="lg:hidden">{t.f_addr_mobile} *</span>
                  <span className="hidden lg:inline">{t.f_addr} *</span>
                </span>
                <input
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder={t.p_addr}
                  className="w-full px-3.5 lg:px-4 py-2.5 rounded-sm bg-surface-container-lowest border border-outline-variant text-on-surface placeholder-outline focus:border-primary focus:outline-none text-body-md"
                />
              </label>

              <label className="hidden lg:flex flex-col gap-1.5">
                <span className="font-label text-label-lg text-on-surface">{t.f_vol}</span>
                <select
                  value={volumeIdx}
                  onChange={(e) => setVolumeIdx(Number(e.target.value))}
                  className="w-full px-4 py-2.5 rounded-sm bg-surface-container-lowest border border-outline-variant text-on-surface focus:border-primary focus:outline-none text-body-md"
                >
                  {t.sb_vol_options.map((opt, idx) => (
                    <option key={opt} value={idx}>
                      {opt}
                    </option>
                  ))}
                </select>
              </label>

              <label className="hidden lg:flex flex-col gap-1.5">
                <span className="font-label text-label-lg text-on-surface">{t.f_courier}</span>
                <input
                  type="text"
                  value={courier}
                  onChange={(e) => setCourier(e.target.value)}
                  placeholder={t.p_courier}
                  className="w-full px-4 py-2.5 rounded-sm bg-surface-container-lowest border border-outline-variant text-on-surface placeholder-outline focus:border-primary focus:outline-none text-body-md"
                />
              </label>

              {error && (
                <div
                  role="alert"
                  className="px-3.5 py-2.5 rounded-sm bg-error-container text-on-error-container font-body text-body-md flex items-center gap-2"
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    error
                  </span>
                  <span>{error}</span>
                </div>
              )}

              <button
                type="submit"
                className="w-full mt-1 lg:mt-2 inline-flex items-center justify-center gap-2 px-5 lg:px-6 py-3 lg:py-3.5 rounded-sm bg-basalt-roast text-on-basalt-roast hover:bg-tertiary hover:text-on-tertiary transition-colors duration-state-change whitespace-nowrap"
              >
                <span className="font-label text-label-lg uppercase tracking-wider">
                  {t.btn_dispatch}
                </span>
              </button>
            </form>
          )}
        </aside>
      </div>
    </div>
  );
}
