import { useState } from 'react';
import { IMAGES, Language, PageRoute } from '../data/coffeeData';
import { UI_COPY } from '../data/translations';
import { ResilientImage } from './ResilientImage';

interface HeaderProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
  activeRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
  sampleCount: number;
}

export function Header({
  lang,
  onChangeLang,
  activeRoute,
  onNavigate,
  sampleCount,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const t = UI_COPY[lang];

  const handleNav = (route: PageRoute) => {
    setMobileMenuOpen(false);
    onNavigate(route);
  };

  const navItems: { route: PageRoute; label: string }[] = [
    { route: 'home', label: lang === 'vi' ? 'Trang chủ' : 'Home' },
    { route: 'product', label: lang === 'vi' ? 'Sản phẩm' : 'Products' },
    { route: 'factory', label: lang === 'vi' ? 'Về chúng tôi' : 'About Us' },
    { route: 'contact', label: lang === 'vi' ? 'Liên hệ' : 'Contact' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-surface text-on-surface border-b border-outline-variant">
      {/* Desktop Top Bar (lg+) & Mobile Compact Bar (<lg) */}
      <div className="max-w-[1360px] mx-auto px-4 lg:px-8 h-16 lg:h-24 flex items-center justify-between gap-2 lg:gap-6">
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="flex items-center shrink-0 focus-visible:outline-2 focus-visible:outline-primary rounded-sm"
          aria-label="Highland Roastery Trade"
        >
          <ResilientImage
            src={IMAGES.brandLogo}
            alt="Highland Roastery Trade — Xuất khẩu Cà phê Nhân xanh Việt Nam"
            fallbackVariant="logo"
            className="h-12 lg:h-20 w-auto object-contain"
          />
        </button>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-8" aria-label={lang === 'vi' ? 'Điều hướng chính' : 'Primary navigation'}>
          {navItems.map((item) => {
            const isActive = activeRoute === item.route;
            return (
              <button
                key={item.route}
                type="button"
                onClick={() => handleNav(item.route)}
                className={`font-label text-label-lg uppercase tracking-wider whitespace-nowrap shrink-0 transition-colors duration-state-change focus-visible:outline-2 focus-visible:outline-primary ${
                  isActive
                    ? 'text-primary border-b-2 border-primary pb-1'
                    : 'text-on-surface hover:text-primary pb-1 border-b-2 border-transparent'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2 lg:gap-3 shrink-0">
          <div
            className="inline-flex items-center rounded-sm bg-surface-container-low border border-outline-variant p-0.5 font-mono text-mono-sm"
            role="group"
            aria-label={lang === 'vi' ? 'Chọn ngôn ngữ' : 'Select language'}
          >
            <button
              type="button"
              onClick={() => onChangeLang('vi')}
              className={`px-2 py-0.5 lg:py-1 rounded-sm transition-colors duration-state-change whitespace-nowrap ${
                lang === 'vi'
                  ? 'bg-basalt-roast text-on-basalt-roast'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              VI
            </button>
            <button
              type="button"
              onClick={() => onChangeLang('en')}
              className={`px-2 py-0.5 lg:py-1 rounded-sm transition-colors duration-state-change whitespace-nowrap ${
                lang === 'en'
                  ? 'bg-basalt-roast text-on-basalt-roast'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              EN
            </button>
          </div>

          <button
            type="button"
            onClick={() => handleNav('sample-box')}
            className={`inline-flex items-center gap-1.5 lg:gap-2 px-2.5 lg:px-4 py-1.5 lg:py-2 rounded-sm bg-surface-container-low transition-colors duration-state-change whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-primary ${
              activeRoute === 'sample-box'
                ? 'text-primary border-2 border-primary'
                : 'text-on-surface border border-outline-variant hover:border-primary'
            }`}
          >
            <span className="material-symbols-outlined text-title-md text-primary" aria-hidden="true">
              inventory_2
            </span>
            <span className="hidden lg:inline font-label text-label-lg uppercase tracking-wider">
              {t.nav_sample_box}
            </span>
            <span
              role="status"
              className="inline-flex items-center justify-center min-w-5 lg:min-w-6 h-5 lg:h-6 px-1 lg:px-1.5 rounded-full bg-basalt-roast text-on-basalt-roast"
            >
              <span className="font-label text-label-sm tabular-nums">{sampleCount}</span>
            </span>
          </button>

          {/* Mobile Hamburger Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={lang === 'vi' ? 'Mở menu' : 'Toggle menu'}
            aria-expanded={mobileMenuOpen}
            className="lg:hidden w-9 h-9 inline-flex items-center justify-center rounded-sm bg-surface-container-low border border-outline-variant text-on-surface"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          className="lg:hidden border-t border-outline-variant bg-surface px-4 py-3 flex flex-col gap-1"
          aria-label={lang === 'vi' ? 'Menu di động' : 'Mobile navigation'}
        >
          <button
            type="button"
            onClick={() => handleNav('home')}
            className={`py-2.5 text-left font-label text-label-lg uppercase tracking-wider border-b border-outline-variant ${
              activeRoute === 'home' ? 'text-primary' : 'text-on-surface'
            }`}
          >
            {t.nav_origins}
          </button>
          <button
            type="button"
            onClick={() => handleNav('product')}
            className={`py-2.5 text-left font-label text-label-lg uppercase tracking-wider border-b border-outline-variant ${
              activeRoute === 'product' ? 'text-primary' : 'text-on-surface'
            }`}
          >
            {t.nav_spec}
          </button>
          <button
            type="button"
            onClick={() => handleNav('factory')}
            className={`py-2.5 text-left font-label text-label-lg uppercase tracking-wider border-b border-outline-variant ${
              activeRoute === 'factory' ? 'text-primary' : 'text-on-surface'
            }`}
          >
            {t.nav_factory}
          </button>
          <button
            type="button"
            onClick={() => handleNav('sample-box')}
            className={`py-2.5 text-left font-label text-label-lg uppercase tracking-wider border-b border-outline-variant tabular-nums ${
              activeRoute === 'sample-box' ? 'text-primary' : 'text-on-surface'
            }`}
          >
            {t.nav_sample_box} ({sampleCount})
          </button>
          <button
            type="button"
            onClick={() => handleNav('contact')}
            className={`py-2.5 text-left font-label text-label-lg uppercase tracking-wider ${
              activeRoute === 'contact' ? 'text-primary' : 'text-on-surface'
            }`}
          >
            {t.nav_contact_mobile}
          </button>
        </nav>
      )}
    </header>
  );
}
