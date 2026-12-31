import { useEffect, useState } from 'react';
import { Menu, Search, X } from 'lucide-react';

interface HeaderProps {
  currentRoute: string;
  onNavigate: (route: string) => void;
  onOpenExport: () => void;
  onOpenSearch: () => void;
  showProgressBar: boolean;
  accentColor: string;
  accentGradient?: string;
}

export function Header({
  currentRoute,
  onNavigate,
  onOpenExport,
  onOpenSearch,
  showProgressBar,
  accentColor,
  accentGradient,
}: HeaderProps) {
  const [scrollPercent, setScrollPercent] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [currentRoute]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  useEffect(() => {
    if (!showProgressBar) {
      setScrollPercent(0);
      return;
    }
    const onScroll = () => {
      const doc = document.documentElement;
      const total = doc.scrollHeight - doc.clientHeight;
      const next = total > 0 ? Math.min(100, Math.max(0, (window.scrollY / total) * 100)) : 0;
      setScrollPercent(next);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [showProgressBar, currentRoute]);

  const navItems = [
    { label: 'Bản đồ', route: 'map' },
    { label: 'Giữa kỳ', route: 'midterm', highlight: true },
    { label: 'Thiết kế', route: 'blueprints' },
    { label: 'Bài tập phụ', route: 'practice' },
    { label: 'Lộ trình', route: 'plan' },
    { label: 'Lab 01', route: 'lab01', desktopOnly: true },
    { label: 'Lab 13', route: 'lab13', desktopOnly: true },
  ];

  const handleNav = (route: string) => {
    setMobileOpen(false);
    onNavigate(route);
  };

  return (
    <header className="sticky top-0 z-40 border-b-[1.5px] border-[#14151A] bg-[#FAF9F6]/95 backdrop-blur-sm no-print">
      <div className="mx-auto flex h-14 max-w-[1400px] items-center justify-between gap-4 px-4 sm:h-16 sm:gap-8 sm:px-6">
        {/* Zone 1: Geometric Hanko Monogram + Single-line Brand Wordmark */}
        <a
          href="#/"
          onClick={(e) => {
            e.preventDefault();
            handleNav('map');
          }}
          className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 text-[#14151A]"
        >
          <svg
            width="28"
            height="28"
            viewBox="0 0 28 28"
            fill="none"
            aria-hidden="true"
            className="shrink-0"
          >
            <rect x="1" y="1" width="26" height="26" rx="2" fill="#A91D3A" stroke="#14151A" strokeWidth="1.5" />
            <text
              x="14"
              y="18.5"
              textAnchor="middle"
              fill="#FAF9F6"
              fontFamily="JetBrains Mono, monospace"
              fontSize="11"
              fontWeight="800"
              letterSpacing="0.04em"
            >
              XA
            </text>
          </svg>
          <span className="text-base font-extrabold tracking-tight sm:text-lg">
            Xưởng Agent
          </span>
        </a>

        {/* Zone 2: Desktop / Tablet concise single-line nav links */}
        <nav aria-label="Điều hướng chính" className="hidden items-center gap-4 md:flex lg:gap-6">
          {navItems.map((item) => {
            const active = currentRoute === item.route;
            return (
              <a
                key={item.route}
                href={item.route === 'map' ? '#/' : `#/${item.route}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNav(item.route);
                }}
                className={`${item.desktopOnly ? 'hidden lg:inline ' : ''}text-sm font-semibold whitespace-nowrap shrink-0 transition-colors hover:text-[#14151A] ${
                  active
                    ? 'text-[#14151A] underline decoration-2 underline-offset-8'
                    : item.highlight
                    ? 'text-[#A91D3A]'
                    : 'text-[#5E626E]'
                }`}
                style={{ textDecorationColor: active ? accentColor : undefined }}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Quick Lookup + Primary action + Mobile Menu Toggle */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Tìm nhanh bài học và thuật ngữ (Ctrl+K)"
            title="Tìm nhanh (Ctrl+K)"
            className="inline-flex h-9 items-center gap-1.5 border-[1.5px] border-[#DFDCD3] bg-white px-2.5 text-xs font-bold text-[#3B3E47] whitespace-nowrap shrink-0 transition-colors hover:border-[#14151A] hover:text-[#14151A]"
          >
            <Search className="h-3.5 w-3.5" />
            <span className="hidden lg:inline">Tìm</span>
            <kbd className="hidden border border-[#DFDCD3] bg-[#F3F1EC] px-1 font-mono text-[10px] text-[#5E626E] xl:inline">
              Ctrl K
            </kbd>
          </button>

          <button
            type="button"
            onClick={onOpenExport}
            className="border-[1.5px] border-[#14151A] bg-[#14151A] px-2.5 py-2 text-xs font-bold text-[#FAF9F6] whitespace-nowrap shrink-0 transition-colors hover:bg-[#1E40AF] hover:border-[#1E40AF] sm:px-4"
          >
            <span className="sm:hidden">Ghi chú</span>
            <span className="hidden sm:inline">Ghi chú & Sao lưu</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Đóng menu điều hướng' : 'Mở menu điều hướng'}
            aria-expanded={mobileOpen}
            className="inline-flex h-9 w-9 items-center justify-center border-[1.5px] border-[#14151A] bg-white text-[#14151A] md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Điều hướng di động"
          className="border-t border-[#DFDCD3] bg-white px-4 py-3 shadow-md md:hidden"
        >
          <div className="grid grid-cols-2 gap-2">
            {navItems.map((item) => {
              const active = currentRoute === item.route;
              return (
                <a
                  key={item.route}
                  href={item.route === 'map' ? '#/' : `#/${item.route}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNav(item.route);
                  }}
                  className={`border-[1.5px] px-3 py-2.5 text-sm font-bold transition-colors last:odd:col-span-2 last:odd:text-center ${
                    active
                      ? 'border-[#14151A] bg-[#14151A] text-white'
                      : item.highlight
                      ? 'border-[#A91D3A] bg-[#FFF1F3] text-[#A91D3A]'
                      : 'border-[#DFDCD3] bg-[#FAF9F6] text-[#14151A]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </div>
        </nav>
      )}

      {/* Thin scroll reading-progress bar with animated phase gradient */}
      {showProgressBar && (
        <div className="h-[3.5px] w-full bg-[#ECE9E1]" aria-hidden="true">
          <div
            className="phase-rail-animated h-full transition-[width,background] duration-150"
            style={{
              width: `${scrollPercent}%`,
              backgroundImage: accentGradient ?? undefined,
              backgroundColor: accentGradient ? undefined : accentColor,
            }}
          />
        </div>
      )}
    </header>
  );
}
