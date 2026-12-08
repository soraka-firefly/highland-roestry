import { useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import {
  COFFEE_LOTS,
  DEFAULT_SAMPLE_CART,
  Language,
  PageRoute,
  SampleCartItem,
  SampleWeightOption,
} from './data/coffeeData';
import { UI_COPY } from './data/translations';
import { ContactExportPage } from './pages/ContactExportPage';
import { FactoryProfilePage } from './pages/FactoryProfilePage';
import { HomePage } from './pages/HomePage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { SampleBoxPage } from './pages/SampleBoxPage';

const ROUTE_TITLES: Record<PageRoute, Record<Language, string>> = {
  home: {
    vi: 'Highland Roastery Trade — Xuất Khẩu Cà Phê Nhân Xanh Đặc Sản Việt Nam',
    en: 'Highland Roastery Trade — Vietnamese Green Coffee Exporter',
  },
  product: {
    vi: 'Chi tiết Lô hàng B2B — Highland Roastery Trade',
    en: 'B2B Lot Specification — Highland Roastery Trade',
  },
  factory: {
    vi: 'Hồ sơ Năng lực Nhà máy — Highland Roastery Trade',
    en: 'Factory Profile & QC — Highland Roastery Trade',
  },
  'sample-box': {
    vi: 'Giỏ Mẫu B2B — Highland Roastery Trade',
    en: 'B2B Sample Box — Highland Roastery Trade',
  },
  contact: {
    vi: 'Liên hệ & Văn phòng Xuất khẩu — Highland Roastery Trade',
    en: 'Contact & Export Desk — Highland Roastery Trade',
  },
};

function parseRouteFromHash(): { route: PageRoute; lotId?: string } {
  const hash = window.location.hash.replace(/^#/, '');
  const [routePart, lotPart] = hash.split('/');
  if (
    routePart === 'home' ||
    routePart === 'product' ||
    routePart === 'factory' ||
    routePart === 'sample-box' ||
    routePart === 'contact'
  ) {
    return { route: routePart, lotId: lotPart };
  }
  return { route: 'home' };
}

export default function App() {
  const [lang, setLang] = useState<Language>(() => {
    try {
      return localStorage.getItem('hrt_lang') === 'en' ? 'en' : 'vi';
    } catch {
      return 'vi';
    }
  });

  const [activeRoute, setActiveRoute] = useState<PageRoute>(() => parseRouteFromHash().route);
  const [selectedLotId, setSelectedLotId] = useState<string>(
    () => parseRouteFromHash().lotId || COFFEE_LOTS[0].id
  );

  const [sampleItems, setSampleItems] = useState<SampleCartItem[]>(() => {
    try {
      const saved = localStorage.getItem('hrt_sample_box');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // Ignore storage errors and use default
    }
    return DEFAULT_SAMPLE_CART;
  });

  const [toast, setToast] = useState<{ message: string; showAction: boolean } | null>(null);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = ROUTE_TITLES[activeRoute][lang];
    try {
      localStorage.setItem('hrt_lang', lang);
    } catch {
      // Ignore storage errors
    }
  }, [lang, activeRoute]);

  useEffect(() => {
    try {
      localStorage.setItem('hrt_sample_box', JSON.stringify(sampleItems));
    } catch {
      // Ignore storage errors
    }
  }, [sampleItems]);

  useEffect(() => {
    const onHashChange = () => {
      const parsed = parseRouteFromHash();
      setActiveRoute(parsed.route);
      if (parsed.lotId && COFFEE_LOTS.some((l) => l.id === parsed.lotId)) {
        setSelectedLotId(parsed.lotId);
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 3500);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const handleNavigate = (route: PageRoute, lotId?: string) => {
    if (lotId && COFFEE_LOTS.some((l) => l.id === lotId)) {
      setSelectedLotId(lotId);
      window.location.hash = `${route}/${lotId}`;
    } else {
      window.location.hash = route;
    }
    setActiveRoute(route);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAddSample = (lotId: string) => {
    const lot = COFFEE_LOTS.find((l) => l.id === lotId);
    if (!lot) return;
    const t = UI_COPY[lang];
    const exists = sampleItems.some((item) => item.lotId === lotId);
    if (exists) {
      setToast({
        message: `${t.toast_already_in_box} #${lot.code}`,
        showAction: true,
      });
      return;
    }
    setSampleItems((prev) => [...prev, { lotId, weight: '300g-green' }]);
    setToast({
      message: `${t.toast_added_sample} #${lot.code}`,
      showAction: true,
    });
  };

  const handleChangeWeight = (lotId: string, weight: SampleWeightOption) => {
    setSampleItems((prev) =>
      prev.map((item) => (item.lotId === lotId ? { ...item, weight } : item))
    );
  };

  const handleRemoveSample = (lotId: string) => {
    const lot = COFFEE_LOTS.find((l) => l.id === lotId);
    const t = UI_COPY[lang];
    setSampleItems((prev) => prev.filter((item) => item.lotId !== lotId));
    if (lot) {
      setToast({
        message: `${t.toast_removed_sample} #${lot.code}`,
        showAction: false,
      });
    }
  };

  const sampleLotIds = sampleItems.map((item) => item.lotId);
  const t = UI_COPY[lang];

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface font-body antialiased">
      <Header
        lang={lang}
        onChangeLang={setLang}
        activeRoute={activeRoute}
        onNavigate={(route) => handleNavigate(route)}
        sampleCount={sampleItems.length}
      />

      <main className="flex-1 flex flex-col">
        {activeRoute === 'home' && (
          <HomePage
            lang={lang}
            onNavigate={handleNavigate}
            onAddSample={handleAddSample}
            sampleLotIds={sampleLotIds}
          />
        )}
        {activeRoute === 'product' && (
          <ProductDetailPage
            lang={lang}
            selectedLotId={selectedLotId}
            onSelectLot={(lotId) => {
              setSelectedLotId(lotId);
              window.location.hash = `product/${lotId}`;
            }}
            onNavigate={(route) => handleNavigate(route)}
            onAddSample={handleAddSample}
            sampleLotIds={sampleLotIds}
          />
        )}
        {activeRoute === 'factory' && (
          <FactoryProfilePage lang={lang} onNavigate={(route) => handleNavigate(route)} />
        )}
        {activeRoute === 'sample-box' && (
          <SampleBoxPage
            lang={lang}
            items={sampleItems}
            onChangeWeight={handleChangeWeight}
            onRemoveItem={handleRemoveSample}
            onAddSample={handleAddSample}
            onNavigate={handleNavigate}
          />
        )}
        {activeRoute === 'contact' && <ContactExportPage lang={lang} />}
      </main>

      <Footer lang={lang} onNavigate={(route) => handleNavigate(route)} />

      {/* Non-blocking Sample Box Toast */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-4 left-4 sm:left-auto sm:w-auto z-50 bg-espresso-black text-on-espresso-black border border-outline-variant rounded-sm px-4 py-3 flex items-center justify-between gap-4 shadow-lg"
        >
          <span className="font-mono text-mono-sm">{toast.message}</span>
          {toast.showAction && activeRoute !== 'sample-box' && (
            <button
              type="button"
              onClick={() => {
                setToast(null);
                handleNavigate('sample-box');
              }}
              className="font-label text-label-sm uppercase tracking-wider text-primary-container hover:underline whitespace-nowrap shrink-0"
            >
              {t.toast_view_box}
            </button>
          )}
        </div>
      )}
    </div>
  );
}
