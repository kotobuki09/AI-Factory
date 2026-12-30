import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, BookOpen, Compass, Layers, Search, X } from 'lucide-react';
import { ALL_LABS } from '../data/curriculum';
import { LAB_DEEP_DIVES } from '../data/deep_dive';
import { BONUS_LABS } from '../data/bonus_labs';
import { getPhaseMeta } from '../data/phases';
import { getLabVisualGuide } from '../data/visual_guides';

interface QuickLookupModalProps {
  open: boolean;
  onClose: () => void;
  onNavigate: (route: string) => void;
}

type ResultKind = 'page' | 'lab' | 'term' | 'bonus';

interface LookupEntry {
  id: string;
  kind: ResultKind;
  title: string;
  subtitle: string;
  route: string;
  anchor?: string;
  accent: string;
  searchBlob: string;
}

const STATIC_PAGES: LookupEntry[] = [
  {
    id: 'page-map',
    kind: 'page',
    title: 'Bản đồ nhiệm vụ & Kiến trúc tổng thể',
    subtitle: 'Tổng quan 13 bài Lab và sơ đồ 8 linh kiện Personal AI Agent',
    route: 'map',
    accent: '#1E40AF',
    searchBlob: 'ban do tong quan kien truc map architecture',
  },
  {
    id: 'page-midterm',
    kind: 'page',
    title: 'Dự án Giữa kỳ (Big Project)',
    subtitle: 'Đề bài, chứng minh giá trị Trước/Sau, kịch bản Demo 4 phút và Rubric 100 điểm',
    route: 'midterm',
    accent: '#A91D3A',
    searchBlob: 'du an giua ky big project rubric demo midterm',
  },
  {
    id: 'page-blueprints',
    kind: 'page',
    title: 'Xưởng Thiết kế (6 bản vẽ chuyên ngành)',
    subtitle: 'Chọn cấp độ Agent phù hợp và tải khung thư mục theo ngành học',
    route: 'blueprints',
    accent: '#0D766E',
    searchBlob: 'xuong thiet ke blueprints chuyen nganh kien truc',
  },
  {
    id: 'page-practice',
    kind: 'page',
    title: '4 Bài tập phụ thực chiến',
    subtitle: 'Chọn công cụ miễn phí, bắt lỗi prompt, bóc tin nhắn JSON và test người lạ',
    route: 'practice',
    accent: '#C8431B',
    searchBlob: 'bai tap phu thuc chien practice json debug model',
  },
  {
    id: 'page-plan',
    kind: 'page',
    title: 'Lộ trình 13 tuần',
    subtitle: 'Kế hoạch học từng bước từ LV 1 đến LV 5',
    route: 'plan',
    accent: '#1E40AF',
    searchBlob: 'lo trinh 13 tuan plan schedule',
  },
];

function buildIndex(): LookupEntry[] {
  const labEntries: LookupEntry[] = ALL_LABS.map((lab) => {
    const phase = getPhaseMeta(lab.phase);
    const guide = getLabVisualGuide(lab.id);
    return {
      id: `lab-${lab.id}`,
      kind: 'lab',
      title: `Lab ${String(lab.number).padStart(2, '0')} · ${lab.title}`,
      subtitle: guide?.oneLineAnalogy ?? lab.overview,
      route: lab.id,
      accent: phase.accent,
      searchBlob: `${lab.id} ${lab.title} ${lab.englishSubtitle} ${lab.overview} ${guide?.oneLineAnalogy ?? ''} ${lab.tools}`.toLowerCase(),
    };
  });

  const termEntries: LookupEntry[] = [];
  for (const deep of Object.values(LAB_DEEP_DIVES)) {
    const lab = ALL_LABS.find((l) => l.id === deep.labId);
    const accent = lab ? getPhaseMeta(lab.phase).accent : '#1E40AF';
    for (const vocab of deep.vocabulary) {
      termEntries.push({
        id: `term-${deep.labId}-${vocab.term}`,
        kind: 'term',
        title: vocab.term,
        subtitle: `${deep.labId.toUpperCase()} · ${vocab.meaning}`,
        route: deep.labId,
        anchor: 'sec-deep',
        accent,
        searchBlob: `${vocab.term} ${vocab.meaning} ${deep.labId}`.toLowerCase(),
      });
    }
  }

  const bonusEntries: LookupEntry[] = BONUS_LABS.map((b) => ({
    id: `bonus-${b.id}`,
    kind: 'bonus',
    title: `${b.code} · ${b.title}`,
    subtitle: b.summary,
    route: 'practice',
    anchor: `bonus-${b.id}`,
    accent: b.accent,
    searchBlob: `${b.code} ${b.title} ${b.englishSubtitle} ${b.summary}`.toLowerCase(),
  }));

  return [...STATIC_PAGES, ...labEntries, ...bonusEntries, ...termEntries];
}

const KIND_META: Record<ResultKind, { label: string; icon: typeof BookOpen }> = {
  page: { label: 'TRANG', icon: Compass },
  lab: { label: 'LAB', icon: Layers },
  term: { label: 'TỪ ĐIỂN', icon: BookOpen },
  bonus: { label: 'BÀI PHỤ', icon: Compass },
};

export function QuickLookupModal({ open, onClose, onNavigate }: QuickLookupModalProps) {
  const [query, setQuery] = useState('');
  const [filterKind, setFilterKind] = useState<'all' | ResultKind>('all');
  const inputRef = useRef<HTMLInputElement | null>(null);

  const index = useMemo(() => buildIndex(), []);

  useEffect(() => {
    if (!open) return;
    setQuery('');
    const t = window.setTimeout(() => inputRef.current?.focus(), 30);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return index
      .filter((entry) => {
        if (filterKind !== 'all' && entry.kind !== filterKind) return false;
        if (!q) return entry.kind !== 'term';
        return entry.searchBlob.includes(q);
      })
      .slice(0, 18);
  }, [index, query, filterKind]);

  if (!open) return null;

  const handleSelect = (entry: LookupEntry) => {
    onNavigate(entry.route);
    onClose();
    if (entry.anchor) {
      window.setTimeout(() => {
        document.getElementById(entry.anchor!)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 120);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/50 p-4 pt-16 sm:pt-24 no-print"
      role="dialog"
      aria-modal="true"
      aria-label="Tìm nhanh bài học và từ điển AI Agent"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="phase-stage-enter w-full max-w-2xl overflow-hidden border-[1.5px] border-[#14151A] bg-white shadow-[6px_6px_0px_#14151A]">
        {/* Search Input */}
        <div className="flex items-center gap-3 border-b-[1.5px] border-[#14151A] bg-[#FAF9F6] px-4 py-3">
          <Search className="h-4 w-4 shrink-0 text-[#5E626E]" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Tìm bài lab, thuật ngữ (RAG, HITL, Router, Schema, Injection)..."
            className="w-full bg-transparent text-sm font-medium text-[#14151A] placeholder:text-[#8E929E] focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="text-xs font-semibold text-[#5E626E] hover:text-[#14151A]"
            >
              Xóa
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng tìm nhanh"
            className="border border-[#DFDCD3] bg-white p-1 text-[#5E626E] hover:border-[#14151A] hover:text-[#14151A]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Category Filter Strip */}
        <div className="flex flex-wrap items-center gap-1.5 border-b border-[#ECE9E1] bg-white px-4 py-2">
          {(
            [
              { id: 'all', label: 'Tất cả' },
              { id: 'lab', label: '13 bài Lab' },
              { id: 'term', label: 'Từ điển thuật ngữ' },
              { id: 'bonus', label: 'Bài tập phụ' },
              { id: 'page', label: 'Trang chính' },
            ] as const
          ).map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setFilterKind(f.id)}
              className={`border px-2.5 py-1 font-mono text-[10px] font-bold transition-colors ${
                filterKind === f.id
                  ? 'border-[#14151A] bg-[#14151A] text-white'
                  : 'border-[#DFDCD3] bg-[#FAF9F6] text-[#3B3E47] hover:border-[#14151A]'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Results */}
        <div className="max-h-[55vh] overflow-y-auto divide-y divide-[#ECE9E1]">
          {results.length === 0 ? (
            <div className="px-4 py-8 text-center text-sm text-[#5E626E]">
              Không tìm thấy kết quả khớp với “{query}”. Thử từ khác như <strong>RAG</strong>, <strong>Prompt</strong>, <strong>HITL</strong> hoặc <strong>Eval</strong>.
            </div>
          ) : (
            results.map((entry) => {
              const meta = KIND_META[entry.kind];
              const Icon = meta.icon;
              return (
                <button
                  key={entry.id}
                  type="button"
                  onClick={() => handleSelect(entry)}
                  className="flex w-full items-start justify-between gap-3 px-4 py-3 text-left transition-colors hover:bg-[#FAF9F6]"
                >
                  <div className="flex min-w-0 items-start gap-3">
                    <span
                      className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center border"
                      style={{ borderColor: entry.accent, color: entry.accent }}
                    >
                      <Icon className="h-3.5 w-3.5" />
                    </span>
                    <div className="min-w-0 space-y-0.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="truncate text-sm font-extrabold text-[#14151A]">
                          {entry.title}
                        </span>
                        <span
                          className="font-mono text-[9px] font-bold"
                          style={{ color: entry.accent }}
                        >
                          {meta.label}
                        </span>
                      </div>
                      <p className="line-clamp-2 text-xs leading-relaxed text-[#5E626E]">
                        {entry.subtitle}
                      </p>
                    </div>
                  </div>
                  <ArrowRight className="mt-1.5 h-3.5 w-3.5 shrink-0 text-[#9CA3AF]" />
                </button>
              );
            })
          )}
        </div>

        {/* Shortcut Footer */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#ECE9E1] bg-[#FAF9F6] px-4 py-2 font-mono text-[10px] text-[#5E626E]">
          <span>
            Gõ từ khóa để tra cứu tức thì {index.length} mục (bài học + thuật ngữ)
          </span>
          <span>Phím tắt: Ctrl+K · Esc để đóng</span>
        </div>
      </div>
    </div>
  );
}
