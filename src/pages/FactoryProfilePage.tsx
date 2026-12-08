import { IMAGES, Language, PageRoute } from '../data/coffeeData';
import { UI_COPY } from '../data/translations';
import { ResilientImage } from '../components/ResilientImage';

interface FactoryProfilePageProps {
  lang: Language;
  onNavigate: (route: PageRoute) => void;
}

export function FactoryProfilePage({ lang, onNavigate }: FactoryProfilePageProps) {
  const t = UI_COPY[lang];

  return (
    <>
      {/* Factory Hero Banner */}
      <section className="relative overflow-hidden border-b border-outline-variant bg-black text-white">
        <ResilientImage
          src={IMAGES.factorySortingLine}
          alt={
            lang === 'vi'
              ? 'Nhà máy bắn màu quang học và xay xát khô Highland Roastery Trade'
              : 'Highland Roastery Trade optical sorting and dry milling plant'
          }
          fallbackVariant="dark"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div
          className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/65 to-black/80 lg:bg-gradient-to-r lg:from-black/70 lg:via-black/40 lg:to-transparent"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-[1360px] mx-auto px-4 lg:px-8 py-10 lg:py-24">
          <div className="max-w-3xl flex flex-col gap-5">
            <div className="flex flex-wrap items-center gap-2 lg:gap-3">
              <span className="px-2.5 lg:px-3 py-1 rounded-sm bg-pine-green text-on-pine-green font-label text-label-sm uppercase tracking-wider">
                <span className="lg:hidden">ISO 22000 &amp; HACCP</span>
                <span className="hidden lg:inline">ISO 22000:2018 &amp; HACCP</span>
              </span>
              <span className="px-2 lg:px-2.5 py-1 rounded-sm bg-black/60 font-mono text-mono-sm text-white tabular-nums">
                <span className="lg:hidden">FDA #18492044120</span>
                <span className="hidden lg:inline">FDA REG. #18492044120</span>
              </span>
            </div>

            <h1 className="font-display text-display-lg-mobile lg:text-display-lg uppercase text-white text-balance">
              <span className="lg:hidden">{t.fp_hero_title_mobile}</span>
              <span className="hidden lg:inline">{t.fp_hero_title}</span>
            </h1>

            <p className="font-body text-body-md lg:text-body-lg text-white max-w-prose">
              <span className="lg:hidden">{t.fp_hero_desc_mobile}</span>
              <span className="hidden lg:inline">{t.fp_hero_desc}</span>
            </p>

            <div className="flex flex-wrap gap-4 pt-1 lg:pt-2">
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 lg:px-6 py-3 rounded-sm bg-basalt-roast text-on-basalt-roast hover:bg-tertiary hover:text-on-tertiary font-label text-label-lg uppercase tracking-wider transition-colors duration-state-change whitespace-nowrap"
              >
                <span>{t.fp_hero_cta}</span>
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  arrow_forward
                </span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 4 Core Capacity Metrics */}
      <section className="max-w-[1360px] mx-auto px-4 lg:px-8 py-6 lg:py-12">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-6">
          <div className="bg-surface-container-low border border-outline-variant rounded p-3.5 lg:p-6 flex flex-col gap-1 lg:gap-2">
            <span className="font-label text-label-sm uppercase text-outline">
              <span className="lg:hidden">{t.m1_label_mobile}</span>
              <span className="hidden lg:inline">{t.m1_label}</span>
            </span>
            <span className="font-display text-headline-lg-mobile lg:text-display-md text-primary tabular-nums">
              {t.m1_val}
            </span>
            <span className="hidden lg:inline font-body text-body-md text-on-surface-variant">
              {t.m1_sub}
            </span>
          </div>

          <div className="bg-surface-container-low border border-outline-variant rounded p-3.5 lg:p-6 flex flex-col gap-1 lg:gap-2">
            <span className="font-label text-label-sm uppercase text-outline">
              <span className="lg:hidden">{t.m2_label_mobile}</span>
              <span className="hidden lg:inline">{t.m2_label}</span>
            </span>
            <span className="font-display text-headline-lg-mobile lg:text-display-md text-on-surface tabular-nums">
              3,500 m²
            </span>
            <span className="hidden lg:inline font-body text-body-md text-on-surface-variant">
              {t.m2_sub}
            </span>
          </div>

          <div className="bg-surface-container-low border border-outline-variant rounded p-3.5 lg:p-6 flex flex-col gap-1 lg:gap-2">
            <span className="font-label text-label-sm uppercase text-outline">
              <span className="lg:hidden">{t.m3_label_mobile}</span>
              <span className="hidden lg:inline">{t.m3_label}</span>
            </span>
            <span className="font-display text-headline-lg-mobile lg:text-display-md text-on-surface tabular-nums">
              99.94%
            </span>
            <span className="hidden lg:inline font-body text-body-md text-on-surface-variant">
              {t.m3_sub}
            </span>
          </div>

          <div className="bg-surface-container-low border border-outline-variant rounded p-3.5 lg:p-6 flex flex-col gap-1 lg:gap-2">
            <span className="font-label text-label-sm uppercase text-outline">
              <span className="lg:hidden">{t.m4_label_mobile}</span>
              <span className="hidden lg:inline">{t.m4_label}</span>
            </span>
            <span className="font-display text-headline-lg-mobile lg:text-display-md text-on-surface tabular-nums">
              1,450+
            </span>
            <span className="hidden lg:inline font-body text-body-md text-on-surface-variant">
              {t.m4_sub}
            </span>
          </div>
        </div>
      </section>

      {/* Processing & QC Workflow + Cupping Lab */}
      <section className="max-w-[1360px] mx-auto px-4 lg:px-8 pb-8 lg:pb-section grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        <div className="lg:col-span-7 bg-surface-container-low border border-outline-variant rounded p-4 lg:p-8 flex flex-col gap-4 lg:gap-6">
          <div className="border-b border-outline-variant pb-3 lg:pb-4">
            <span className="font-label text-label-sm uppercase tracking-widest text-primary block mb-1">
              <span className="lg:hidden">{t.qc_eyebrow_mobile}</span>
              <span className="hidden lg:inline">{t.qc_eyebrow}</span>
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg uppercase text-on-surface">
              <span className="lg:hidden">{t.qc_title_mobile}</span>
              <span className="hidden lg:inline">{t.qc_title}</span>
            </h2>
          </div>

          <div className="flex flex-col divide-y divide-outline-variant">
            <div className="py-3 lg:py-4 flex items-start gap-3 lg:gap-4">
              <span className="font-mono text-mono-md text-primary tabular-nums pt-0.5">01</span>
              <div>
                <h3 className="font-title text-title-md text-on-surface">
                  <span className="lg:hidden">{t.qc1_title_mobile}</span>
                  <span className="hidden lg:inline">{t.qc1_title}</span>
                </h3>
                <p className="font-body text-body-md text-on-surface-variant">
                  <span className="lg:hidden">{t.qc1_desc_mobile}</span>
                  <span className="hidden lg:inline">{t.qc1_desc}</span>
                </p>
              </div>
            </div>

            <div className="py-3 lg:py-4 flex items-start gap-3 lg:gap-4">
              <span className="font-mono text-mono-md text-primary tabular-nums pt-0.5">02</span>
              <div>
                <h3 className="font-title text-title-md text-on-surface">
                  <span className="lg:hidden">{t.qc2_title_mobile}</span>
                  <span className="hidden lg:inline">{t.qc2_title}</span>
                </h3>
                <p className="font-body text-body-md text-on-surface-variant">
                  <span className="lg:hidden">{t.qc2_desc_mobile}</span>
                  <span className="hidden lg:inline">{t.qc2_desc}</span>
                </p>
              </div>
            </div>

            <div className="py-3 lg:py-4 flex items-start gap-3 lg:gap-4">
              <span className="font-mono text-mono-md text-primary tabular-nums pt-0.5">03</span>
              <div>
                <h3 className="font-title text-title-md text-on-surface">
                  <span className="lg:hidden">{t.qc3_title_mobile}</span>
                  <span className="hidden lg:inline">{t.qc3_title}</span>
                </h3>
                <p className="font-body text-body-md text-on-surface-variant text-balance">
                  <span className="lg:hidden">{t.qc3_desc_mobile}</span>
                  <span className="hidden lg:inline">{t.qc3_desc}</span>
                </p>
              </div>
            </div>

            <div className="py-3 lg:py-4 flex items-start gap-3 lg:gap-4">
              <span className="font-mono text-mono-md text-primary tabular-nums pt-0.5">04</span>
              <div>
                <h3 className="font-title text-title-md text-on-surface">
                  <span className="lg:hidden">{t.qc4_title_mobile}</span>
                  <span className="hidden lg:inline">{t.qc4_title}</span>
                </h3>
                <p className="font-body text-body-md text-on-surface-variant">
                  <span className="lg:hidden">{t.qc4_desc_mobile}</span>
                  <span className="hidden lg:inline">{t.qc4_desc}</span>
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 flex flex-col gap-6">
          <div className="rounded overflow-hidden border border-outline-variant bg-surface-container-low">
            <ResilientImage
              src={IMAGES.cuppingLabQc}
              alt={lang === 'vi' ? 'Phòng thử nếm Q-Grader' : 'In-house Q-Grader cupping laboratory'}
              fallbackVariant="light"
              className="w-full h-44 lg:h-56 object-cover"
            />
            <div className="p-4 lg:p-5 flex flex-col gap-1.5 lg:gap-2">
              <span className="font-label text-label-sm uppercase text-primary">
                <span className="lg:hidden">{t.lab_eyebrow_mobile}</span>
                <span className="hidden lg:inline">{t.lab_eyebrow}</span>
              </span>
              <h3 className="font-headline text-headline-md uppercase text-on-surface">
                {t.lab_title}
              </h3>
              <p className="font-body text-body-md text-on-surface-variant">
                <span className="lg:hidden">{t.lab_desc_mobile}</span>
                <span className="hidden lg:inline">{t.lab_desc}</span>
              </p>
            </div>
          </div>

          <div className="rounded overflow-hidden border border-outline-variant bg-surface-container-low">
            <ResilientImage
              src={IMAGES.juteExportBags}
              alt={
                lang === 'vi'
                  ? 'Bao đay xuất khẩu 60kg lót túi GrainPro'
                  : '60kg export jute bags with GrainPro hermetic liners'
              }
              fallbackVariant="light"
              className="w-full h-44 lg:h-56 object-cover"
            />
            <div className="p-4 lg:p-5 flex flex-col gap-1.5 lg:gap-2">
              <span className="font-label text-label-sm uppercase text-secondary">
                {t.pack_eyebrow}
              </span>
              <h3 className="font-headline text-headline-md uppercase text-on-surface">
                <span className="lg:hidden">{t.pack_card_title_mobile}</span>
                <span className="hidden lg:inline">{t.pack_card_title}</span>
              </h3>
              <p className="font-body text-body-md text-on-surface-variant">
                <span className="lg:hidden">{t.pack_card_desc_mobile}</span>
                <span className="hidden lg:inline">{t.pack_card_desc}</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Certifications & Compliance Craft Paper Band */}
      <section className="bg-craft-paper text-on-craft-paper border-y border-outline-variant">
        <div className="max-w-[1360px] mx-auto px-4 lg:px-8 py-8 lg:py-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-4 lg:pb-8 border-b border-outline-variant">
            <div>
              <span className="font-label text-label-sm uppercase tracking-widest text-basalt-roast block mb-1">
                <span className="lg:hidden">{t.cert_eyebrow_mobile}</span>
                <span className="hidden lg:inline">{t.cert_eyebrow}</span>
              </span>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg uppercase text-on-craft-paper">
                {t.cert_title}
              </h2>
            </div>
            <span className="hidden lg:inline font-mono text-mono-sm text-on-craft-paper">
              {t.cert_eudr}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-6 pt-4 lg:pt-8">
            <div className="p-4 lg:p-5 rounded bg-surface-container-low text-on-surface flex flex-col gap-1 lg:gap-2">
              <span className="font-mono text-mono-md text-primary">
                <span className="lg:hidden">ISO 22000:2018 &amp; HACCP</span>
                <span className="hidden lg:inline">ISO 22000:2018</span>
              </span>
              <span className="hidden lg:inline font-title text-title-md">{t.c1_title}</span>
              <span className="font-body text-body-md text-on-surface-variant">
                <span className="lg:hidden">{t.c1_desc_mobile}</span>
                <span className="hidden lg:inline">{t.c1_desc}</span>
              </span>
            </div>

            <div className="hidden lg:flex p-5 rounded bg-surface-container-low text-on-surface flex-col gap-2">
              <span className="font-mono text-mono-md text-primary">HACCP</span>
              <span className="font-title text-title-md">{t.c2_title}</span>
              <span className="font-body text-body-md text-on-surface-variant">{t.c2_desc}</span>
            </div>

            <div className="p-4 lg:p-5 rounded bg-pine-green text-on-pine-green flex flex-col gap-1 lg:gap-2">
              <span className="font-mono text-mono-md text-craft-paper">
                <span className="lg:hidden">EUDR / 4C — GPS</span>
                <span className="hidden lg:inline">EUDR / 4C</span>
              </span>
              <span className="hidden lg:inline font-title text-title-md">{t.c3_title}</span>
              <span className="font-body text-body-md text-on-pine-green">
                <span className="lg:hidden">{t.c3_desc_mobile}</span>
                <span className="hidden lg:inline">{t.c3_desc}</span>
              </span>
            </div>

            <div className="hidden lg:flex p-5 rounded bg-surface-container-low text-on-surface flex-col gap-2">
              <span className="font-mono text-mono-md text-primary">US FDA</span>
              <span className="font-title text-title-md">{t.c4_title}</span>
              <span className="font-body text-body-md text-on-surface-variant">{t.c4_desc}</span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
