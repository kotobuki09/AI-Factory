import { useEffect, useState } from 'react';

interface HeaderProps {
  currentRoute: string;
  onNavigate: (route: string) => void;
  onOpenExport: () => void;
  showProgressBar: boolean;
  accentColor: string;
}

export function Header({
  currentRoute,
  onNavigate,
  onOpenExport,
  showProgressBar,
  accentColor,
}: HeaderProps) {
  const [scrollPercent, setScrollPercent] = useState(0);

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
    { label: 'Lộ trình', route: 'plan' },
    { label: 'Bài tập phụ', route: 'practice' },
    { label: 'Lab 01', route: 'lab01' },
    { label: 'Lab 13', route: 'lab13' },
  ];

  return (
    <header className="sticky top-0 z-40 border-b-[1.5px] border-[#14151A] bg-[#FAF9F6]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-14 max-w-[1400px] items-center justify-between gap-4 px-4 sm:h-16 sm:gap-8 sm:px-6">
        {/* Zone 1: Geometric Hanko Monogram + Single-line Brand Wordmark */}
        <a
          href="#/"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('map');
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

        {/* Zone 2: 5 concise single-line nav links */}
        <nav aria-label="Điều hướng chính" className="hidden items-center gap-6 md:flex">
          {navItems.map((item) => {
            const active = currentRoute === item.route;
            return (
              <a
                key={item.route}
                href={item.route === 'map' ? '#/' : `#/${item.route}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(item.route);
                }}
                className={`text-sm font-semibold whitespace-nowrap shrink-0 transition-colors hover:text-[#14151A] ${
                  active
                    ? 'text-[#14151A] underline decoration-2 underline-offset-8'
                    : 'text-[#5E626E]'
                }`}
                style={{ textDecorationColor: active ? accentColor : undefined }}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenExport}
            className="border-[1.5px] border-[#14151A] bg-[#14151A] px-3.5 py-2 text-xs font-bold text-[#FAF9F6] whitespace-nowrap shrink-0 transition-colors hover:bg-[#1E40AF] hover:border-[#1E40AF] sm:px-4"
          >
            Xuất báo cáo
          </button>
        </div>
      </div>

      {/* Thin scroll reading-progress bar on Lab views */}
      {showProgressBar && (
        <div className="h-[3px] w-full bg-[#ECE9E1]" aria-hidden="true">
          <div
            className="h-full transition-[width] duration-75"
            style={{ width: `${scrollPercent}%`, backgroundColor: accentColor }}
          />
        </div>
      )}
    </header>
  );
}
