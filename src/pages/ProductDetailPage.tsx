import { FormEvent, useState } from 'react';
import { COFFEE_LOTS, Language, PageRoute } from '../data/coffeeData';
import { UI_COPY } from '../data/translations';
import { ResilientImage } from '../components/ResilientImage';

interface ProductDetailPageProps {
  lang: Language;
  selectedLotId: string;
  onSelectLot: (lotId: string) => void;
  onNavigate: (route: PageRoute) => void;
  onAddSample: (lotId: string) => void;
  sampleLotIds: string[];
}

export function ProductDetailPage({
  lang,
  selectedLotId,
  onSelectLot,
  onNavigate,
  onAddSample,
  sampleLotIds,
}: ProductDetailPageProps) {
  const t = UI_COPY[lang];
  const lot = COFFEE_LOTS.find((item) => item.id === selectedLotId) || COFFEE_LOTS[0];
  const isAdded = sampleLotIds.includes(lot.id);

  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [volumeIdx, setVolumeIdx] = useState(0);
  const [incoterms, setIncoterms] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const volume = t.vol_options[volumeIdx] || t.vol_options[0];

  const handleRfqSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!company.trim() || !email.trim()) {
      setError(t.err_required);
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError(t.err_email);
      return;
    }
    setError('');
    const refId = `HRT-RFQ-${lot.code}-${String(Math.floor(1000 + Math.random() * 9000))}`;
    setSubmittedRef(refId);
  };

  const scrollToRfq = () => {
    const el = document.getElementById('rfq-form');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="max-w-[1360px] w-full mx-auto px-4 lg:px-8 py-6 lg:py-10 flex flex-col gap-8 lg:gap-12">
      {/* Breadcrumb, Lot Selector & Status */}
      <div className="flex flex-col gap-4 border-b border-outline-variant pb-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-1.5 lg:gap-2 text-body-md text-on-surface-variant">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="hover:text-primary transition-colors"
            >
              {t.nav_origins}
            </button>
            <span className="text-outline">/</span>
            <span className="hidden sm:inline">{lot.crumbRegion[lang]}</span>
            <span className="hidden sm:inline text-outline">/</span>
            <span className="text-on-surface font-mono text-mono-sm">
              {lang === 'vi' ? 'LÔ' : 'LOT'} #{lot.code}
            </span>
          </div>

          <span
            role="status"
            className="inline-flex items-center gap-1.5 px-2.5 lg:px-3 py-1 rounded-sm bg-secondary-container text-on-secondary-container"
          >
            <span className="font-label text-label-sm uppercase tracking-wider tabular-nums">
              {t.lot_status_prefix} {lot.availableMt} {t.lot_status_suffix}
            </span>
          </span>
        </div>

        {/* Lot Switcher Bar */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-label text-label-sm uppercase text-outline mr-1">
            {t.lot_selector_label}
          </span>
          {COFFEE_LOTS.map((item) => {
            const active = item.id === lot.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  onSelectLot(item.id);
                  setSubmittedRef(null);
                  setError('');
                }}
                className={`px-3 py-1.5 rounded-sm font-mono text-mono-sm transition-colors duration-state-change whitespace-nowrap ${
                  active
                    ? 'bg-espresso-black text-on-espresso-black'
                    : 'bg-surface-container-low text-on-surface border border-outline-variant hover:border-primary'
                }`}
              >
                #{item.code} · {item.species}
              </button>
            );
          })}
        </div>
      </div>

      {/* Top Editorial Split */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Mobile Title Header above Image (matches Mobile Stitch layout) */}
        <div className="lg:hidden flex flex-col gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-2.5 py-1 rounded-sm bg-pine-green text-on-pine-green font-label text-label-sm uppercase">
              {lot.processBadge[lang]}
            </span>
            <span className="px-2.5 py-1 rounded-sm bg-surface-container-high text-on-surface-variant border border-outline-variant font-mono text-mono-sm">
              HS {lot.hsCode}
            </span>
          </div>
          <h1 className="font-display text-display-md-mobile uppercase text-on-surface text-balance">
            {lot.pdpTitle[lang]}
          </h1>
          <p className="font-body text-body-md text-on-surface-variant">{lot.pdpDescMobile[lang]}</p>
        </div>

        {/* Left: Visuals + Cupping Profile */}
        <div className="lg:col-span-6 flex flex-col gap-6">
          <div className="relative rounded overflow-hidden border border-outline-variant bg-surface-container-low">
            <ResilientImage
              src={lot.image}
              alt={lot.pdpTitle[lang]}
              fallbackVariant="light"
              className="w-full h-56 lg:h-[380px] object-cover"
            />
            <div className="p-3 lg:p-4 bg-surface-container-low border-t border-outline-variant flex items-center justify-between gap-4">
              <span className="font-mono text-mono-sm text-on-surface-variant tabular-nums">
                {t.img_caption_prefix} #{lot.code} • {t.img_caption_crop}
              </span>
              <span className="font-mono text-mono-sm text-primary shrink-0">
                {t.img_caption_right}
              </span>
            </div>
          </div>

          {/* Mobile 4 Highlight Metrics (shown here on mobile per Stitch Mobile screen) */}
          <div className="grid grid-cols-2 gap-3 lg:hidden">
            <div className="bg-surface-container-low border border-outline-variant rounded p-3.5">
              <span className="font-label text-label-sm uppercase text-outline block">Cupping</span>
              <span className="font-headline text-headline-md text-primary tabular-nums">
                {lot.score}
              </span>
            </div>
            <div className="bg-surface-container-low border border-outline-variant rounded p-3.5">
              <span className="font-label text-label-sm uppercase text-outline block">
                {t.m_elevation}
              </span>
              <span className="font-headline text-headline-md text-on-surface tabular-nums">
                {lot.elevationShort}
              </span>
            </div>
            <div className="bg-surface-container-low border border-outline-variant rounded p-3.5">
              <span className="font-label text-label-sm uppercase text-outline block">MOQ</span>
              <span className="font-headline text-headline-md text-on-surface tabular-nums">
                {lot.moqShort}
              </span>
            </div>
            <div className="bg-surface-container-low border border-outline-variant rounded p-3.5">
              <span className="font-label text-label-sm uppercase text-outline block">
                {t.m_moisture}
              </span>
              <span className="font-headline text-headline-md text-on-surface tabular-nums">
                {lot.moisture}
              </span>
            </div>
          </div>

          {/* Cupping Sensory Card */}
          <div className="bg-surface-container-low border border-outline-variant rounded p-4 lg:p-6 flex flex-col gap-3 lg:gap-4">
            <div className="flex items-center justify-between border-b border-outline-variant pb-2.5 lg:pb-3">
              <h2 className="font-headline text-headline-md uppercase text-on-surface">
                {t.cupping_title}
              </h2>
              <span className="font-mono text-mono-sm lg:text-mono-md tabular-nums px-2.5 lg:px-3 py-1 rounded-sm bg-pine-green text-on-pine-green">
                {lot.scoreShort}
              </span>
            </div>
            <p className="font-body text-body-md text-on-surface-variant">
              <span className="lg:hidden">{lot.cuppingNotesMobile[lang]}</span>
              <span className="hidden lg:inline">{lot.cuppingNotes[lang]}</span>
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 lg:gap-4 pt-1 lg:pt-2">
              <div className="bg-surface-container-lowest p-2.5 lg:p-3 rounded-sm border border-outline-variant">
                <span className="font-label text-label-sm uppercase text-outline block">
                  {t.cup_fragrance}
                </span>
                <span className="font-mono text-mono-md tabular-nums text-on-surface">
                  {lot.cuppingMetrics.fragrance}
                </span>
              </div>
              <div className="bg-surface-container-lowest p-2.5 lg:p-3 rounded-sm border border-outline-variant">
                <span className="font-label text-label-sm uppercase text-outline block">
                  {t.cup_acidity}
                </span>
                <span className="font-mono text-mono-md tabular-nums text-on-surface">
                  {lot.cuppingMetrics.acidity}
                </span>
              </div>
              <div className="bg-surface-container-lowest p-2.5 lg:p-3 rounded-sm border border-outline-variant">
                <span className="font-label text-label-sm uppercase text-outline block">
                  {t.cup_body}
                </span>
                <span className="font-mono text-mono-md tabular-nums text-on-surface">
                  {lot.cuppingMetrics.body}
                </span>
              </div>
              <div className="bg-surface-container-lowest p-2.5 lg:p-3 rounded-sm border border-outline-variant">
                <span className="font-label text-label-sm uppercase text-outline block">
                  {t.cup_sweetness}
                </span>
                <span className="font-mono text-mono-md tabular-nums text-on-surface">
                  {lot.cuppingMetrics.sweetness}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Title, Key Metrics, B2B Trade Terms & Sample Action */}
        <div className="lg:col-span-6 flex flex-col gap-6">
          <div className="hidden lg:flex flex-col gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 rounded-sm bg-pine-green text-on-pine-green font-label text-label-sm uppercase tracking-wider">
                {lot.processBadge[lang]}
              </span>
              <span className="px-3 py-1 rounded-sm bg-surface-container-high text-on-surface-variant border border-outline-variant font-mono text-mono-sm">
                HS CODE: {lot.hsCode}
              </span>
            </div>
            <h1 className="font-display text-display-md uppercase text-on-surface text-balance">
              {lot.pdpTitle[lang]}
            </h1>
            <p className="font-body text-body-lg text-on-surface-variant">{lot.pdpDesc[lang]}</p>
          </div>

          {/* Desktop 4 Highlight Metrics */}
          <div className="hidden lg:grid grid-cols-4 gap-4">
            <div className="bg-surface-container-low border border-outline-variant rounded p-4">
              <span className="font-label text-label-sm uppercase text-outline block">
                {t.m_cupping}
              </span>
              <span className="font-headline text-headline-md text-primary tabular-nums">
                {lot.score}
              </span>
            </div>
            <div className="bg-surface-container-low border border-outline-variant rounded p-4">
              <span className="font-label text-label-sm uppercase text-outline block">
                {t.m_elevation}
              </span>
              <span className="font-headline text-headline-md text-on-surface tabular-nums">
                {lot.elevation}
              </span>
            </div>
            <div className="bg-surface-container-low border border-outline-variant rounded p-4">
              <span className="font-label text-label-sm uppercase text-outline block">MOQ</span>
              <span className="font-headline text-headline-md text-on-surface tabular-nums">
                {lot.moqShort}
              </span>
            </div>
            <div className="bg-surface-container-low border border-outline-variant rounded p-4">
              <span className="font-label text-label-sm uppercase text-outline block">
                {t.m_moisture}
              </span>
              <span className="font-headline text-headline-md text-on-surface tabular-nums">
                {lot.moisture}
              </span>
            </div>
          </div>

          {/* Craft Paper B2B Trade & Packaging Summary */}
          <div className="bg-craft-paper text-on-craft-paper rounded p-4 lg:p-6 flex flex-col gap-4 border border-outline-variant">
            <div className="flex items-center justify-between border-b border-outline-variant pb-2.5 lg:pb-3">
              <span className="font-headline text-headline-md uppercase">
                <span className="lg:hidden">{t.pack_title_mobile}</span>
                <span className="hidden lg:inline">{t.pack_title}</span>
              </span>
              <span className="font-mono text-mono-sm uppercase px-2 py-0.5 rounded-sm bg-surface-container-low text-on-surface">
                FOB / CIF
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 lg:gap-4 text-body-md">
              <div>
                <span className="font-label text-label-sm uppercase text-basalt-roast block">
                  {t.pack_std_label}
                </span>
                <span className="font-semibold">{lot.packaging.standard[lang]}</span>
              </div>
              <div>
                <span className="font-label text-label-sm uppercase text-basalt-roast block">
                  <span className="lg:hidden">{t.pack_fcl_label_mobile}</span>
                  <span className="hidden lg:inline">{t.pack_fcl_label}</span>
                </span>
                <span className="font-mono tabular-nums font-semibold">
                  {lot.packaging.fcl[lang]}
                </span>
              </div>
              <div className="hidden sm:block">
                <span className="font-label text-label-sm uppercase text-basalt-roast block">
                  {t.pack_lcl_label}
                </span>
                <span className="font-mono tabular-nums font-semibold">
                  {lot.packaging.lcl[lang]}
                </span>
              </div>
              <div>
                <span className="font-label text-label-sm uppercase text-basalt-roast block">
                  <span className="lg:hidden">{t.pack_port_label_mobile}</span>
                  <span className="hidden lg:inline">{t.pack_port_label}</span>
                </span>
                <span className="font-semibold">{lot.packaging.port[lang]}</span>
              </div>
            </div>

            <div className="pt-1 lg:pt-2 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5 lg:gap-3">
              <button
                type="button"
                onClick={scrollToRfq}
                className="flex-1 text-center px-4 lg:px-5 py-3 rounded-sm bg-basalt-roast text-on-basalt-roast hover:bg-espresso-black font-label text-label-lg uppercase tracking-wider transition-colors duration-state-change whitespace-nowrap"
              >
                {t.btn_rfq}
              </button>
              <button
                type="button"
                onClick={() => onAddSample(lot.id)}
                className={`inline-flex items-center justify-center gap-2 px-4 lg:px-5 py-3 rounded-sm font-label text-label-lg uppercase tracking-wider transition-colors duration-state-change whitespace-nowrap ${
                  isAdded
                    ? 'bg-pine-green text-on-pine-green'
                    : 'bg-surface-container-low text-on-surface hover:bg-pine-green hover:text-on-pine-green'
                }`}
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  {isAdded ? 'check_circle' : 'inventory_2'}
                </span>
                <span>{isAdded ? t.btn_in_sample_box : t.btn_add_300g}</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Technical Specification Table (Desktop) + Compact List (Mobile) */}
      <section className="flex flex-col gap-3 lg:gap-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <span className="hidden lg:block font-label text-label-sm uppercase tracking-widest text-primary">
              {t.tech_eyebrow}
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg uppercase text-on-surface">
              <span className="lg:hidden">{t.tech_title_mobile}</span>
              <span className="hidden lg:inline">{t.tech_title}</span>
            </h2>
          </div>
          <span className="hidden lg:inline font-mono text-mono-sm text-on-surface-variant">
            {t.tech_note}
          </span>
        </div>

        {/* Desktop Table */}
        <div className="hidden lg:block w-full border border-outline-variant rounded bg-surface-container-low overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-surface-container-high border-b border-outline-variant">
              <tr>
                <th scope="col" className="px-5 py-3.5">
                  <span className="font-label text-label-sm uppercase text-on-surface-variant">
                    {t.th_param}
                  </span>
                </th>
                <th scope="col" className="px-5 py-3.5">
                  <span className="font-label text-label-sm uppercase text-on-surface-variant">
                    {t.th_spec}
                  </span>
                </th>
                <th scope="col" className="px-5 py-3.5">
                  <span className="font-label text-label-sm uppercase text-on-surface-variant">
                    {t.th_method}
                  </span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant">
              <tr>
                <td className="px-5 py-3.5 font-body text-body-md text-on-surface">
                  {t.td_hs_label}
                </td>
                <td className="px-5 py-3.5 font-mono text-mono-md tabular-nums text-primary">
                  {lot.hsCode}
                </td>
                <td className="px-5 py-3.5 font-body text-body-md text-on-surface-variant">
                  {lot.specs.hsMethod[lang]}
                </td>
              </tr>
              <tr>
                <td className="px-5 py-3.5 font-body text-body-md text-on-surface">
                  {t.td_var_label}
                </td>
                <td className="px-5 py-3.5 font-body text-body-md text-on-surface">
                  {lot.specs.varietyValue[lang]}
                </td>
                <td className="px-5 py-3.5 font-body text-body-md text-on-surface-variant">
                  {lot.specs.varietyMethod[lang]}
                </td>
              </tr>
              <tr>
                <td className="px-5 py-3.5 font-body text-body-md text-on-surface">
                  {t.td_screen_label}
                </td>
                <td className="px-5 py-3.5 font-mono text-mono-md tabular-nums text-on-surface">
                  {lot.specs.screenValue[lang]}
                </td>
                <td className="px-5 py-3.5 font-body text-body-md text-on-surface-variant">
                  {lot.specs.screenMethod[lang]}
                </td>
              </tr>
              <tr>
                <td className="px-5 py-3.5 font-body text-body-md text-on-surface">
                  {t.td_moist_label}
                </td>
                <td className="px-5 py-3.5 font-mono text-mono-md tabular-nums text-on-surface">
                  {lot.specs.moistureValue[lang]}
                </td>
                <td className="px-5 py-3.5 font-body text-body-md text-on-surface-variant">
                  {lot.specs.moistureMethod}
                </td>
              </tr>
              <tr>
                <td className="px-5 py-3.5 font-body text-body-md text-on-surface">
                  {t.td_def_label}
                </td>
                <td className="px-5 py-3.5 font-mono text-mono-md tabular-nums text-on-surface">
                  {lot.specs.defectsValue[lang]}
                </td>
                <td className="px-5 py-3.5 font-body text-body-md text-on-surface-variant">
                  {lot.specs.defectsMethod[lang]}
                </td>
              </tr>
              <tr>
                <td className="px-5 py-3.5 font-body text-body-md text-on-surface">
                  {t.td_moq_label}
                </td>
                <td className="px-5 py-3.5 font-mono text-mono-md tabular-nums text-on-surface">
                  {lot.specs.moqValue[lang]}
                </td>
                <td className="px-5 py-3.5 font-body text-body-md text-on-surface-variant">
                  {lot.specs.moqMethod[lang]}
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Mobile Compact Spec List */}
        <div className="lg:hidden bg-surface-container-low border border-outline-variant rounded divide-y divide-outline-variant text-body-md">
          <div className="p-3.5 flex justify-between gap-3">
            <span className="text-on-surface-variant">{t.td_hs_label_mobile}</span>
            <span className="font-mono text-primary tabular-nums">{lot.hsCode}</span>
          </div>
          <div className="p-3.5 flex justify-between gap-3">
            <span className="text-on-surface-variant">{t.td_screen_label}</span>
            <span className="font-mono text-on-surface tabular-nums">
              {lot.specs.screenValueMobile[lang]}
            </span>
          </div>
          <div className="p-3.5 flex justify-between gap-3">
            <span className="text-on-surface-variant">{t.td_moist_label_mobile}</span>
            <span className="font-mono text-on-surface tabular-nums">
              {lot.specs.moistureValueMobile}
            </span>
          </div>
          <div className="p-3.5 flex justify-between gap-3">
            <span className="text-on-surface-variant">{t.td_def_label_mobile}</span>
            <span className="font-mono text-on-surface tabular-nums">
              {lot.specs.defectsValueMobile[lang]}
            </span>
          </div>
        </div>
      </section>

      {/* Dedicated B2B RFQ Form */}
      <section
        id="rfq-form"
        className="bg-surface-container-low border border-outline-variant rounded p-4 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8"
      >
        <div className="lg:col-span-5 flex flex-col gap-3 lg:gap-4">
          <span className="font-label text-label-sm uppercase tracking-widest text-primary">
            {t.rfq_eyebrow}
          </span>
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg uppercase text-on-surface">
            <span className="lg:hidden">{t.rfq_title_mobile}</span>
            <span className="hidden lg:inline">{t.rfq_title}</span>
          </h2>
          <p className="hidden lg:block font-body text-body-md text-on-surface-variant">
            {t.rfq_desc}
          </p>
          <div className="hidden lg:flex mt-2 p-4 rounded-sm bg-surface-container-lowest border border-outline-variant flex-col gap-2">
            <span className="font-label text-label-sm uppercase text-outline">
              {t.rfq_docs_title}
            </span>
            <span className="font-body text-body-md text-on-surface">{t.rfq_doc1}</span>
            <span className="font-body text-body-md text-on-surface">{t.rfq_doc2}</span>
            <span className="font-body text-body-md text-on-surface">{t.rfq_doc3}</span>
          </div>
        </div>

        <div className="lg:col-span-7">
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
                  <h3 className="font-headline text-headline-md uppercase">{t.rfq_success_title}</h3>
                </div>
                <span className="font-mono text-mono-sm px-2.5 py-1 rounded-sm bg-secondary-container text-on-secondary-container tabular-nums">
                  {submittedRef}
                </span>
              </div>
              <p className="font-body text-body-md text-on-surface-variant">{t.rfq_success_desc}</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-surface-container-low p-4 rounded-sm border border-outline-variant font-mono text-mono-sm">
                <div>
                  <span className="text-outline block">{t.f_company}</span>
                  <span className="text-on-surface">{company}</span>
                </div>
                <div>
                  <span className="text-outline block">{t.f_email}</span>
                  <span className="text-on-surface">{email}</span>
                </div>
                <div>
                  <span className="text-outline block">LOT</span>
                  <span className="text-primary">
                    #{lot.code} ({lot.score})
                  </span>
                </div>
                <div>
                  <span className="text-outline block">{t.f_volume_short}</span>
                  <span className="text-on-surface">{volume}</span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  setSubmittedRef(null);
                  setCompany('');
                  setEmail('');
                  setIncoterms('');
                  setNotes('');
                }}
                className="self-start px-4 py-2 rounded-sm border border-outline-variant bg-surface-container-low hover:border-primary font-label text-label-lg uppercase transition-colors"
              >
                {t.btn_new_request}
              </button>
            </div>
          ) : (
            <form onSubmit={handleRfqSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-4 lg:gap-5">
              <label className="flex flex-col gap-1.5 lg:gap-2">
                <span className="font-label text-label-lg text-on-surface">{t.f_company} *</span>
                <input
                  type="text"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder={t.p_company_rfq}
                  className="w-full px-3.5 lg:px-4 py-2.5 lg:py-3 rounded-sm bg-surface-container-lowest border border-outline-variant text-on-surface placeholder-outline focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary text-body-md"
                />
              </label>

              <label className="flex flex-col gap-1.5 lg:gap-2">
                <span className="font-label text-label-lg text-on-surface">{t.f_email} *</span>
                <div className="relative flex items-center">
                  <span
                    className="material-symbols-outlined absolute left-3 text-outline text-title-md pointer-events-none"
                    aria-hidden="true"
                  >
                    mail
                  </span>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="buyer@roastery.com"
                    className="w-full pl-10 pr-4 py-2.5 lg:py-3 rounded-sm bg-surface-container-lowest border border-outline-variant text-on-surface placeholder-outline focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary text-body-md"
                  />
                </div>
              </label>

              <label className="flex flex-col gap-1.5 lg:gap-2">
                <span className="font-label text-label-lg text-on-surface">{t.f_volume}</span>
                <select
                  value={volumeIdx}
                  onChange={(e) => setVolumeIdx(Number(e.target.value))}
                  className="w-full px-3.5 lg:px-4 py-2.5 lg:py-3 rounded-sm bg-surface-container-lowest border border-outline-variant text-on-surface focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary text-body-md"
                >
                  {t.vol_options.map((opt, idx) => (
                    <option key={opt} value={idx}>
                      {opt}
                    </option>
                  ))}
                </select>
              </label>

              <label className="flex flex-col gap-1.5 lg:gap-2">
                <span className="font-label text-label-lg text-on-surface">{t.f_incoterms}</span>
                <input
                  type="text"
                  value={incoterms}
                  onChange={(e) => setIncoterms(e.target.value)}
                  placeholder={t.p_incoterms}
                  className="w-full px-3.5 lg:px-4 py-2.5 lg:py-3 rounded-sm bg-surface-container-lowest border border-outline-variant text-on-surface placeholder-outline focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary text-body-md"
                />
              </label>

              <label className="sm:col-span-2 flex flex-col gap-1.5 lg:gap-2">
                <span className="font-label text-label-lg text-on-surface">{t.f_notes}</span>
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder={t.p_notes}
                  className="w-full px-3.5 lg:px-4 py-2.5 lg:py-3 rounded-sm bg-surface-container-lowest border border-outline-variant text-on-surface placeholder-outline focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary text-body-md"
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

              <div className="sm:col-span-2 flex flex-wrap items-center justify-between gap-4 pt-1 lg:pt-2">
                <span className="font-mono text-mono-sm text-on-surface-variant tabular-nums">
                  {lang === 'vi' ? 'LÔ' : 'LOT'} #{lot.code} • HS {lot.hsCode}
                </span>
                <button
                  type="submit"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 lg:px-8 py-3 lg:py-3.5 rounded-sm bg-basalt-roast text-on-basalt-roast hover:bg-tertiary hover:text-on-tertiary transition-colors duration-state-change whitespace-nowrap"
                >
                  <span className="font-label text-label-lg uppercase tracking-wider">
                    {t.btn_submit_rfq}
                  </span>
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    send
                  </span>
                </button>
              </div>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
