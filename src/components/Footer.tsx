import { IMAGES, Language, PageRoute } from '../data/coffeeData';
import { UI_COPY } from '../data/translations';
import { ResilientImage } from './ResilientImage';

interface FooterProps {
  lang: Language;
  onNavigate: (route: PageRoute) => void;
}

export function Footer({ lang, onNavigate }: FooterProps) {
  const t = UI_COPY[lang];

  return (
    <footer className="bg-espresso-black text-on-espresso-black border-t border-outline-variant">
      {/* Desktop Footer (md+) */}
      <div className="hidden md:grid max-w-[1360px] mx-auto px-6 lg:px-8 py-12 grid-cols-4 gap-8">
        <div className="col-span-2 flex flex-col gap-4">
          <div className="bg-surface px-3 py-1.5 rounded-sm self-start">
            <ResilientImage
              src={IMAGES.brandLogo}
              alt="Highland Roastery Trade"
              fallbackVariant="logo"
              className="h-14 w-auto object-contain"
            />
          </div>
          <p className="font-body text-body-md text-on-espresso-black max-w-md">
            {t.footer_about}
          </p>
        </div>

        <div className="flex flex-col gap-2 items-start">
          <span className="font-label text-label-sm uppercase text-craft-paper mb-1">
            {t.footer_nav}
          </span>
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="font-body text-body-md text-on-espresso-black hover:text-craft-paper transition-colors text-left"
          >
            {t.nav_origins}
          </button>
          <button
            type="button"
            onClick={() => onNavigate('product')}
            className="font-body text-body-md text-on-espresso-black hover:text-craft-paper transition-colors text-left"
          >
            {t.footer_spec}
          </button>
          <button
            type="button"
            onClick={() => onNavigate('factory')}
            className="font-body text-body-md text-on-espresso-black hover:text-craft-paper transition-colors text-left"
          >
            {t.footer_factory}
          </button>
          <button
            type="button"
            onClick={() => onNavigate('sample-box')}
            className="font-body text-body-md text-on-espresso-black hover:text-craft-paper transition-colors text-left"
          >
            {t.nav_sample_box}
          </button>
        </div>

        <div className="flex flex-col gap-2">
          <span className="font-label text-label-sm uppercase text-craft-paper mb-1">
            {t.footer_desk}
          </span>
          <span className="font-mono text-mono-sm text-craft-paper">trade@highlandroastery.vn</span>
          <span className="font-mono text-mono-sm text-on-espresso-black tabular-nums">
            +84 28 3829 4410
          </span>
          <span className="font-body text-body-md text-on-espresso-black">{t.footer_address}</span>
        </div>
      </div>

      {/* Mobile Footer (<md) */}
      <div className="md:hidden px-4 py-8 flex flex-col gap-4">
        <div className="bg-surface px-3 py-1.5 rounded-sm self-start">
          <ResilientImage
            src={IMAGES.brandLogo}
            alt="Highland Roastery Trade"
            fallbackVariant="logo"
            className="h-12 w-auto object-contain"
          />
        </div>
        <p className="font-body text-body-md text-on-espresso-black">{t.footer_about_mobile}</p>
        <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/15">
          <div className="flex flex-col gap-1.5 items-start">
            <span className="font-label text-label-sm uppercase text-craft-paper">
              {t.footer_nav}
            </span>
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="font-body text-body-md text-on-espresso-black text-left"
            >
              {t.nav_origins}
            </button>
            <button
              type="button"
              onClick={() => onNavigate('product')}
              className="font-body text-body-md text-on-espresso-black text-left"
            >
              {t.nav_spec}
            </button>
            <button
              type="button"
              onClick={() => onNavigate('factory')}
              className="font-body text-body-md text-on-espresso-black text-left"
            >
              {t.nav_factory}
            </button>
          </div>
          <div className="flex flex-col gap-1.5">
            <span className="font-label text-label-sm uppercase text-craft-paper">
              {t.footer_desk_short}
            </span>
            <span className="font-mono text-mono-sm text-craft-paper break-all">
              trade@highlandroastery.vn
            </span>
            <span className="font-mono text-mono-sm text-on-espresso-black tabular-nums">
              +84 28 3829 4410
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
