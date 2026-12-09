import { COFFEE_LOTS, IMAGES, Language, PageRoute } from '../data/coffeeData';
import { UI_COPY } from '../data/translations';
import { ResilientImage } from '../components/ResilientImage';

interface HomePageProps {
  lang: Language;
  onNavigate: (route: PageRoute, lotId?: string) => void;
  onAddSample: (lotId: string) => void;
  sampleLotIds: string[];
}

export function HomePage({ lang, onNavigate, onAddSample, sampleLotIds }: HomePageProps) {
  const t = UI_COPY[lang];

  return (
    <>
      {/* Editorial Hero Section */}
      <section className="relative border-b border-outline-variant overflow-hidden bg-black text-white">
        <ResilientImage
          src={IMAGES.heroDawnHills}
          alt={
            lang === 'vi'
              ? 'Bình minh trên đồi cà phê mờ sương Tây Nguyên'
              : 'Misty sunrise over Vietnamese Central Highlands coffee hills'
          }
          fallbackVariant="dark"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div
          className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/65 to-black/80 lg:bg-gradient-to-r lg:from-black/75 lg:via-black/55 lg:to-transparent"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-[1360px] mx-auto px-4 lg:px-8 py-10 lg:py-20 flex flex-col gap-6 lg:gap-10">
          <div className="max-w-3xl flex flex-col gap-5">
            <div className="flex flex-wrap items-center gap-2 lg:gap-3">
              <span
                role="status"
                className="inline-flex items-center px-2.5 lg:px-3 py-1 rounded-sm bg-pine-green text-on-pine-green"
              >
                <span className="font-label text-label-sm uppercase tracking-wider">
                  <span className="lg:hidden">{t.hero_badge_mobile}</span>
                  <span className="hidden lg:inline">{t.hero_badge}</span>
                </span>
              </span>
              <span className="px-2 lg:px-2.5 py-1 rounded-sm bg-black/60 font-mono text-mono-sm text-white tabular-nums">
                <span className="lg:hidden">HS 0901.11.10</span>
                <span className="hidden lg:inline">HS 0901.11.10 • FOB CÁT LÁI</span>
              </span>
            </div>

            <h1 className="font-display text-display-lg-mobile lg:text-display-lg uppercase text-white text-balance">
              {t.hero_title}
            </h1>

            <p className="font-body text-body-md lg:text-body-lg text-white max-w-prose text-pretty">
              <span className="lg:hidden">{t.hero_desc_mobile}</span>
              <span className="hidden lg:inline">{t.hero_desc}</span>
            </p>

            <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3 lg:gap-4 pt-1 lg:pt-2">
              <button
                type="button"
                onClick={() => onNavigate('product', 'cd-2604')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 lg:px-6 py-3 rounded-sm bg-basalt-roast text-on-basalt-roast hover:bg-tertiary hover:text-on-tertiary transition-colors duration-state-change whitespace-nowrap"
              >
                <span className="font-label text-label-lg uppercase tracking-wider">
                  <span className="lg:hidden">{t.hero_cta_primary_mobile}</span>
                  <span className="hidden lg:inline">{t.hero_cta_primary}</span>
                </span>
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  arrow_forward
                </span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('factory')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 lg:px-6 py-3 rounded-sm bg-surface text-on-surface border border-outline-variant hover:border-primary transition-colors duration-state-change whitespace-nowrap"
              >
                <span className="font-label text-label-lg uppercase tracking-wider">
                  {t.hero_cta_secondary}
                </span>
              </button>
            </div>
          </div>

          {/* Key Provenance Strip & Featured Origin */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-end pt-5 lg:pt-8 border-t border-white/25">
            <div className="lg:col-span-7 grid grid-cols-3 gap-3 lg:gap-4">
              <div>
                <span className="font-label text-label-sm uppercase text-white/85 block">
                  <span className="lg:hidden">{t.metric_cupping_short}</span>
                  <span className="hidden lg:inline">{t.metric_cupping}</span>
                </span>
                <span className="font-headline text-title-lg lg:text-headline-md text-white tabular-nums">
                  85.75 SCA
                </span>
              </div>
              <div>
                <span className="font-label text-label-sm uppercase text-white/85 block">
                  <span className="lg:hidden">{t.metric_elevation_short}</span>
                  <span className="hidden lg:inline">{t.metric_elevation}</span>
                </span>
                <span className="font-headline text-title-lg lg:text-headline-md text-white tabular-nums">
                  <span className="lg:hidden">1,650m</span>
                  <span className="hidden lg:inline">1,650m ASL</span>
                </span>
              </div>
              <div>
                <span className="font-label text-label-sm uppercase text-white/85 block">
                  <span className="lg:hidden">{t.metric_capacity_short}</span>
                  <span className="hidden lg:inline">{t.metric_capacity}</span>
                </span>
                <span className="font-headline text-title-lg lg:text-headline-md text-white tabular-nums">
                  <span className="lg:hidden">12K MT</span>
                  <span className="hidden lg:inline">
                    {lang === 'vi' ? '12,000 MT/NĂM' : '12,000 MT/YR'}
                  </span>
                </span>
              </div>
            </div>

            <div className="lg:col-span-5 bg-surface text-on-surface p-3.5 lg:p-4 rounded-sm border border-outline-variant flex items-center justify-between gap-3 lg:gap-4">
              <div>
                <span className="font-label text-label-sm uppercase tracking-wider text-basalt-roast block">
                  <span className="lg:hidden">{t.origin_label_short}</span>
                  <span className="hidden lg:inline">{t.origin_label}</span>
                </span>
                <span className="font-title text-title-md text-on-surface">
                  <span className="lg:hidden">{t.origin_name_short}</span>
                  <span className="hidden lg:inline">{t.origin_name}</span>
                </span>
              </div>
              <span className="font-mono text-mono-sm lg:text-mono-md tabular-nums px-2 lg:px-2.5 py-1 rounded-sm bg-surface-container-low text-on-surface shrink-0">
                11.94°N
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Grid: Available Green Coffee Lots */}
      <section className="max-w-[1360px] mx-auto px-4 lg:px-8 py-8 lg:py-section">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 lg:gap-4 pb-4 lg:pb-8 border-b border-outline-variant">
          <div>
            <span className="font-label text-label-sm uppercase tracking-widest text-primary block mb-1.5 lg:mb-2">
              {t.lots_eyebrow}
            </span>
            <h2 className="font-display text-display-md-mobile lg:text-display-md uppercase text-on-surface">
              {t.lots_title}
            </h2>
          </div>
          <p className="font-body text-body-md text-on-surface-variant max-w-md">
            <span className="lg:hidden">{t.lots_subtitle_mobile}</span>
            <span className="hidden lg:inline">{t.lots_subtitle}</span>
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6 pt-6 lg:pt-8 items-stretch">
          {COFFEE_LOTS.map((lot) => {
            const isAdded = sampleLotIds.includes(lot.id);
            return (
              <article
                key={lot.id}
                className="bg-surface-container-low border border-outline-variant rounded p-4 lg:p-6 flex flex-col justify-between gap-4 lg:gap-5 h-full"
              >
                <div className="flex flex-col gap-4">
                  <div className="flex items-start justify-between gap-2 lg:gap-3 border-b border-outline-variant pb-3 lg:pb-4">
                    <div>
                      <span className="font-mono text-mono-sm text-outline block mb-0.5 lg:mb-1">
                        {lang === 'vi' ? 'LÔ' : 'LOT'} #{lot.code} • {lot.species}
                      </span>
                      <h3 className="font-headline text-headline-md uppercase text-on-surface">
                        {lot.title[lang]}
                      </h3>
                    </div>
                    <span
                      className={`font-mono text-mono-sm lg:text-mono-md tabular-nums px-2 lg:px-2.5 py-1 rounded-sm shrink-0 ${
                        lot.scoreVariant === 'pine'
                          ? 'bg-pine-green text-on-pine-green'
                          : 'bg-basalt-roast text-on-basalt-roast'
                      }`}
                    >
                      {lot.score}
                    </span>
                  </div>

                  <div className="grid grid-cols-3 gap-2 lg:gap-3 bg-surface-container-lowest p-3 rounded-sm border border-outline-variant">
                    <div>
                      <span className="font-label text-label-sm uppercase text-outline block">
                        {t.spec_elevation}
                      </span>
                      <span className="font-mono text-mono-sm lg:text-mono-md tabular-nums text-on-surface">
                        {lot.elevationShort}
                      </span>
                    </div>
                    <div>
                      <span className="font-label text-label-sm uppercase text-outline block">
                        {t.spec_process}
                      </span>
                      <span className="font-mono text-mono-sm lg:text-mono-md text-on-surface">
                        {lot.processShort}
                      </span>
                    </div>
                    <div>
                      <span className="font-label text-label-sm uppercase text-outline block">
                        {t.spec_screen}
                      </span>
                      <span className="font-mono text-mono-sm lg:text-mono-md tabular-nums text-on-surface">
                        {lot.screenShort}
                      </span>
                    </div>
                  </div>

                  <p className="font-body text-body-md text-on-surface-variant text-pretty">
                    <span className="lg:hidden">{lot.cardDescMobile[lang]}</span>
                    <span className="hidden lg:inline">{lot.cardDesc[lang]}</span>
                  </p>
                </div>

                <footer className="pt-3 lg:pt-4 border-t border-outline-variant flex items-center gap-2 lg:gap-3">
                  <button
                    type="button"
                    onClick={() => onNavigate('product', lot.id)}
                    className="flex-1 text-center px-3 lg:px-4 py-2.5 rounded-sm bg-basalt-roast text-on-basalt-roast hover:bg-tertiary hover:text-on-tertiary font-label text-label-lg uppercase tracking-wider transition-colors duration-state-change whitespace-nowrap"
                  >
                    <span className="lg:hidden">{t.btn_view_rfq_mobile}</span>
                    <span className="hidden lg:inline">{t.btn_view_rfq}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onAddSample(lot.id)}
                    className={`px-3 lg:px-4 py-2.5 rounded-sm border font-label text-label-lg uppercase transition-colors duration-state-change whitespace-nowrap shrink-0 ${
                      isAdded
                        ? 'bg-secondary-container text-on-secondary-container border-pine-green'
                        : 'bg-surface-container-high text-on-surface border-outline-variant hover:border-primary'
                    }`}
                  >
                    {isAdded ? (
                      <span>{t.btn_in_sample_box}</span>
                    ) : (
                      <>
                        <span className="lg:hidden">{t.btn_add_sample_mobile}</span>
                        <span className="hidden lg:inline">{t.btn_add_sample}</span>
                      </>
                    )}
                  </button>
                </footer>
              </article>
            );
          })}
        </div>
      </section>

      {/* Full-Width-Background Band: Factory & Quality Proof */}
      <section className="relative overflow-hidden border-y border-outline-variant bg-black text-white">
        <ResilientImage
          src="/assets/aistudio/H_t_c__ph__rang_trong_x__ng__m__p_54d509b3.png"
          alt={
            lang === 'vi'
              ? 'Dây chuyền bắn màu quang học Buhler Sortex và chế biến cà phê nhân xanh'
              : 'Buhler Sortex optical sorting line and green coffee milling facility'
          }
          fallbackVariant="dark"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div
          className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/65 to-black/80 lg:bg-gradient-to-r lg:from-black/70 lg:via-black/40 lg:to-transparent"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-[1360px] mx-auto px-4 lg:px-8 py-10 lg:py-24">
          <div className="max-w-2xl flex flex-col gap-4 lg:gap-5">
            <span className="font-label text-label-sm uppercase tracking-widest text-white/90">
              {t.factory_eyebrow}
            </span>
            <h2 className="font-display text-display-md-mobile lg:text-display-md uppercase text-white text-balance">
              {t.factory_title}
            </h2>
            <p className="font-body text-body-md lg:text-body-lg text-white">
              <span className="lg:hidden">{t.factory_desc_mobile}</span>
              <span className="hidden lg:inline">{t.factory_desc}</span>
            </p>
            <div className="flex flex-wrap gap-2 lg:gap-3 pt-1 lg:pt-2">
              <span className="px-2.5 lg:px-3 py-1 lg:py-1.5 rounded-sm bg-surface text-on-surface font-mono text-mono-sm">
                ISO 22000:2018
              </span>
              <span className="px-2.5 lg:px-3 py-1 lg:py-1.5 rounded-sm bg-surface text-on-surface font-mono text-mono-sm">
                <span className="lg:hidden">HACCP</span>
                <span className="hidden lg:inline">
                  {lang === 'vi' ? 'CHỨNG NHẬN HACCP' : 'HACCP CERTIFIED'}
                </span>
              </span>
              <span className="px-2.5 lg:px-3 py-1 lg:py-1.5 rounded-sm bg-pine-green text-on-pine-green font-mono text-mono-sm">
                <span className="lg:hidden">RAINFOREST</span>
                <span className="hidden lg:inline">RAINFOREST ALLIANCE</span>
              </span>
            </div>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => onNavigate('factory')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 lg:px-6 py-3 rounded-sm bg-basalt-roast text-on-basalt-roast hover:bg-tertiary hover:text-on-tertiary font-label text-label-lg uppercase tracking-wider transition-colors duration-state-change whitespace-nowrap"
              >
                <span>{t.factory_cta}</span>
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  arrow_forward
                </span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
