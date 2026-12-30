import { useEffect, useState } from 'react';
import { Check, Copy, Plus, RotateCcw, Trash2 } from 'lucide-react';
import { CodeBlock } from '../CodeBlock';
import {
  MODEL_MATCH_QUESTIONS,
  PROMPT_BUG_CASES,
  RAW_MESSY_CHAT_SAMPLE,
} from '../../data/bonus_labs';
import {
  extractStructuredSampleTasks,
  scoreModelMatchQuiz,
  type FrictionNote,
} from '../../utils/bonus';

const TOOL_OPTIONS = ['NotebookLM', 'Gemini Free', 'Claude Free', 'ChatGPT Free'] as const;

/* BONUS 01: Model Selection Quiz */
export function ModelSelectorQuiz({
  bestScore,
  onRecordBest,
}: {
  bestScore: number;
  onRecordBest: (score: number) => void;
}) {
  const [picks, setPicks] = useState<Record<string, string>>({});
  const score = scoreModelMatchQuiz(MODEL_MATCH_QUESTIONS, picks);

  useEffect(() => {
    if (score.correct > bestScore) {
      onRecordBest(score.correct);
    }
  }, [score.correct, bestScore, onRecordBest]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#DFDCD3] pb-3 font-mono text-xs tabular-nums">
        <span className="font-bold text-[#14151A]">CHỌN CÔNG CỤ MIỄN PHÍ ĐÚNG VIỆC</span>
        <div className="flex items-center gap-4 text-[#5E626E]">
          <span>
            Đúng: <strong className="text-[#14151A]">{score.correct} / {score.total}</strong>
          </span>
          <span>
            Kỷ lục: <strong className="text-[#1E40AF]">{bestScore} / {score.total}</strong>
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
        {MODEL_MATCH_QUESTIONS.map((q, idx) => {
          const picked = picks[q.id];
          const isCorrect = picked === q.recommended;
          return (
            <div key={q.id} className="flex flex-col justify-between border border-[#DFDCD3] bg-[#FAF9F6] p-4">
              <div className="space-y-2.5">
                <div className="font-mono text-[10px] font-bold text-[#1E40AF]">
                  TÌNH HUỐNG 0{idx + 1}
                </div>
                <p className="text-xs font-semibold leading-relaxed text-[#14151A]">{q.task}</p>
                <div className="grid grid-cols-2 gap-1.5">
                  {TOOL_OPTIONS.map((tool) => {
                    const active = picked === tool;
                    const right = tool === q.recommended;
                    return (
                      <button
                        key={tool}
                        type="button"
                        onClick={() => setPicks((prev) => ({ ...prev, [q.id]: tool }))}
                        className="border px-2 py-1.5 font-mono text-[11px] font-bold transition-colors"
                        style={{
                          borderColor: active
                            ? right
                              ? '#0D766E'
                              : '#A91D3A'
                            : '#DFDCD3',
                          backgroundColor: active
                            ? right
                              ? '#ECFEFC'
                              : '#FFF1F3'
                            : '#FFFFFF',
                          color: active
                            ? right
                              ? '#0D766E'
                              : '#A91D3A'
                            : '#3B3E47',
                        }}
                      >
                        {tool}
                      </button>
                    );
                  })}
                </div>
              </div>
              {picked && (
                <p
                  className={`mt-2.5 text-[11px] leading-relaxed ${
                    isCorrect ? 'font-semibold text-[#0D766E]' : 'text-[#A91D3A]'
                  }`}
                >
                  {isCorrect ? 'Chuẩn: ' : `Gợi ý đúng là ${q.recommended}: `}
                  {q.reason}
                </p>
              )}
            </div>
          );
        })}
      </div>

      <div className="flex justify-end">
        <button
          type="button"
          onClick={() => setPicks({})}
          className="inline-flex items-center gap-1.5 border border-[#DFDCD3] bg-white px-3 py-1.5 text-xs font-semibold text-[#3B3E47] hover:border-[#14151A]"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Làm lại
        </button>
      </div>
    </div>
  );
}

/* BONUS 02: Prompt Bug Spotter */
export function PromptDebuggerLab() {
  const [caseIdx, setCaseIdx] = useState(0);
  const [foundIds, setFoundIds] = useState<string[]>([]);
  const activeCase = PROMPT_BUG_CASES[caseIdx];

  const switchCase = (idx: number) => {
    setCaseIdx(idx);
    setFoundIds([]);
  };

  const toggleBug = (id: string) => {
    setFoundIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const allFound = foundIds.length === activeCase.bugs.length;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#DFDCD3] pb-3">
        <div className="flex flex-wrap gap-2">
          {PROMPT_BUG_CASES.map((c, idx) => (
            <button
              key={c.id}
              type="button"
              onClick={() => switchCase(idx)}
              className={`border px-3 py-1.5 text-xs font-bold transition-colors ${
                idx === caseIdx
                  ? 'border-[#14151A] bg-[#14151A] text-white'
                  : 'border-[#DFDCD3] bg-white text-[#3B3E47] hover:border-[#14151A]'
              }`}
            >
              {c.title}
            </button>
          ))}
        </div>
        <span className="font-mono text-xs font-bold tabular-nums text-[#0D766E]">
          Đã bắt: {foundIds.length} / {activeCase.bugs.length} lỗi
        </span>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div className="space-y-3">
          <div className="border-[1.5px] border-[#A91D3A] bg-[#FFF1F3] p-3.5">
            <div className="font-mono text-[10px] font-bold text-[#A91D3A]">PROMPT ĐANG BỊ LỖI</div>
            <p className="mt-1.5 text-xs leading-relaxed text-[#14151A]">
              &ldquo;{activeCase.brokenPrompt}&rdquo;
            </p>
          </div>
          <div className="space-y-2">
            <div className="font-mono text-[10px] font-bold text-[#5E626E]">
              TICK VÀO CÁC LỖI BẠN THẤY ĐỂ MỞ CÁCH SỬA:
            </div>
            {activeCase.bugs.map((bug) => {
              const checked = foundIds.includes(bug.id);
              return (
                <label
                  key={bug.id}
                  className="block cursor-pointer border border-[#DFDCD3] bg-[#FAF9F6] p-3 text-xs hover:border-[#14151A]"
                >
                  <div className="flex items-start gap-2.5">
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleBug(bug.id)}
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 accent-[#0D766E]"
                    />
                    <span className="font-semibold text-[#14151A]">{bug.label}</span>
                  </div>
                  {checked && (
                    <p className="mt-1.5 pl-6 text-[11px] font-medium text-[#0D766E]">
                      Cách sửa: {bug.fix}
                    </p>
                  )}
                </label>
              );
            })}
          </div>
        </div>

        <div className="flex flex-col justify-between gap-2">
          {allFound ? (
            <CodeBlock
              code={activeCase.fixedPrompt}
              label="BẢN SỬA HOÀN CHỈNH"
              language="FIXED"
              variant="accent"
              accent="#0D766E"
              accentEnd="#059669"
              metaText="Sẵn sàng dùng thật"
            />
          ) : (
            <div className="flex h-full flex-col justify-between border-[1.5px] border-[#14151A] bg-[#14151A] p-4 text-white">
              <div>
                <div className="mb-2 flex items-center justify-between font-mono text-[10px]">
                  <span className="font-bold text-[#93C5FD]">MỞ KHÓA KHI TÌM ĐỦ LỖI</span>
                  <span className="text-[#9CA3AF]">
                    Còn {activeCase.bugs.length - foundIds.length} lỗi
                  </span>
                </div>
                <p className="text-xs leading-relaxed text-[#9CA3AF]">
                  Đánh dấu hết {activeCase.bugs.length} lỗi ở cột trái để đối chiếu với bản prompt đã tái cấu trúc sạch.
                </p>
              </div>
            </div>
          )}
          {allFound && (
            <div className="border border-[#0D766E] bg-[#ECFEFC] px-3 py-2 text-[11px] font-medium text-[#0D766E]">
              + Hết mâu thuẫn, rõ định dạng, có sẵn luật khi thiếu dữ liệu.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* BONUS 03: Messy Chat -> Clean Table / JSON */
export function ChatToSchemaExtractor() {
  const [dropChatter, setDropChatter] = useState(false);
  const [resolveLatestDeadline, setResolveLatestDeadline] = useState(false);
  const [flagMissingOwner, setFlagMissingOwner] = useState(false);
  const [viewMode, setViewMode] = useState<'table' | 'json'>('table');

  const rows = extractStructuredSampleTasks({
    dropChatter,
    resolveLatestDeadline,
    flagMissingOwner,
  });

  const jsonOutput = JSON.stringify(rows, null, 2);

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <div className="space-y-3 lg:col-span-5">
          <div className="border border-[#DFDCD3] bg-[#F3F1EC] p-3.5">
            <div className="font-mono text-[10px] font-bold text-[#5E626E]">
              TIN NHẮN NHÓM GỐC (LỘN XỘN)
            </div>
            <pre className="mt-2 whitespace-pre-wrap font-mono text-[11px] leading-relaxed text-[#14151A]">
              {RAW_MESSY_CHAT_SAMPLE}
            </pre>
          </div>

          <div className="space-y-2">
            {[
              {
                checked: dropChatter,
                toggle: () => setDropChatter((v) => !v),
                label: 'Bỏ câu tán gẫu (hỏi quán cà phê)',
              },
              {
                checked: resolveLatestDeadline,
                toggle: () => setResolveLatestDeadline((v) => !v),
                label: 'Lấy hạn mới nhất (17:00 Thứ 6 thay vì Thứ 5)',
              },
              {
                checked: flagMissingOwner,
                toggle: () => setFlagMissingOwner((v) => !v),
                label: 'Gắn "CHƯA PHÂN CÔNG" thay vì đoán bừa tên',
              },
            ].map((rule) => (
              <label
                key={rule.label}
                className="flex cursor-pointer items-center gap-2.5 border border-[#DFDCD3] bg-white px-3 py-2 text-xs font-semibold text-[#14151A] hover:border-[#14151A]"
              >
                <input
                  type="checkbox"
                  checked={rule.checked}
                  onChange={rule.toggle}
                  className="h-3.5 w-3.5 shrink-0 accent-[#C8431B]"
                />
                {rule.label}
              </label>
            ))}
          </div>
        </div>

        <div className="flex flex-col space-y-2.5 lg:col-span-7">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-[11px] font-bold text-[#C8431B]">
              ĐẦU RA ({rows.length} DÒNG)
            </span>
            <div className="inline-flex border border-[#14151A]">
              <button
                type="button"
                onClick={() => setViewMode('table')}
                className={`px-3 py-1 font-mono text-[11px] font-bold ${
                  viewMode === 'table' ? 'bg-[#14151A] text-white' : 'bg-white text-[#3B3E47]'
                }`}
              >
                Bảng
              </button>
              <button
                type="button"
                onClick={() => setViewMode('json')}
                className={`px-3 py-1 font-mono text-[11px] font-bold ${
                  viewMode === 'json' ? 'bg-[#14151A] text-white' : 'bg-white text-[#3B3E47]'
                }`}
              >
                JSON
              </button>
            </div>
          </div>

          {viewMode === 'table' ? (
            <div className="overflow-x-auto border-[1.5px] border-[#14151A] bg-white">
              <table className="w-full min-w-[460px] border-collapse text-xs">
                <thead>
                  <tr className="border-b-[1.5px] border-[#14151A] bg-[#F3F1EC] text-left font-mono text-[11px]">
                    <th className="p-2.5">Mã</th>
                    <th className="p-2.5">Việc cần làm</th>
                    <th className="p-2.5">Người làm</th>
                    <th className="p-2.5">Hạn nộp</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((row) => (
                    <tr
                      key={row.id}
                      className={`border-b border-[#E5E1D8] last:border-b-0 ${
                        row.id === 'NOISE' ? 'bg-[#FFF1F3] text-[#A91D3A]' : ''
                      }`}
                    >
                      <td className="p-2.5 font-mono font-bold">{row.id}</td>
                      <td className="p-2.5 font-medium">{row.task}</td>
                      <td className="p-2.5 font-mono">{row.owner}</td>
                      <td className="p-2.5 font-mono">{row.deadline}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <CodeBlock
              code={jsonOutput}
              label="extracted_tasks.json"
              language="JSON"
              variant="accent"
              accent="#C8431B"
              accentEnd="#D97706"
              showLineNumbers
              maxHeightClass="max-h-[300px]"
              downloadFileName="extracted_tasks.json"
            />
          )}
        </div>
      </div>
    </div>
  );
}

/* BONUS 04: Blind Usability Friction Log */
export function FrictionLogBuilder({
  notes,
  onAddNote,
  onDeleteNote,
  onNotify,
}: {
  notes: FrictionNote[];
  onAddNote: (issue: string, fix: string) => void;
  onDeleteNote: (id: string) => void;
  onNotify: (msg: string) => void;
}) {
  const [issue, setIssue] = useState('');
  const [fix, setFix] = useState('');
  const [copied, setCopied] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!issue.trim()) return;
    onAddNote(issue.trim(), fix.trim() || 'Chưa chốt cách sửa');
    setIssue('');
    setFix('');
  };

  const handleCopyMarkdown = () => {
    const lines = [
      '| Điểm người thử bị vấp | Cách đã sửa |',
      '| --- | --- |',
      ...(notes.length > 0
        ? notes.map((n) => `| ${n.issue} | ${n.fix} |`)
        : ['| (Chưa có ghi chép) | ... |']),
    ].join('\n');
    navigator.clipboard?.writeText(lines).catch(() => {});
    setCopied(true);
    onNotify('Đã sao chép bảng nhật ký dùng thử');
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="space-y-4">
      <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-3 md:grid-cols-12">
        <input
          type="text"
          value={issue}
          onChange={(e) => setIssue(e.target.value)}
          placeholder="Điểm bạn cùng lớp bị vấp (VD: không biết dán file vào đâu)"
          className="border-[1.5px] border-[#14151A] bg-white px-3 py-2 text-xs text-[#14151A] md:col-span-5"
        />
        <input
          type="text"
          value={fix}
          onChange={(e) => setFix(e.target.value)}
          placeholder="Cách bạn sẽ sửa (VD: thêm ví dụ 3 dòng ở README)"
          className="border-[1.5px] border-[#14151A] bg-white px-3 py-2 text-xs text-[#14151A] md:col-span-5"
        />
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-1.5 border-[1.5px] border-[#14151A] bg-[#A91D3A] px-3 py-2 text-xs font-bold text-white hover:opacity-90 md:col-span-2"
        >
          <Plus className="h-3.5 w-3.5" />
          Ghi lại
        </button>
      </form>

      <div className="overflow-x-auto border border-[#DFDCD3] bg-white">
        <table className="w-full min-w-[440px] border-collapse text-xs">
          <thead>
            <tr className="border-b border-[#DFDCD3] bg-[#F3F1EC] text-left font-mono text-[11px]">
              <th className="p-2.5 w-[44%]">Điểm vấp thực tế</th>
              <th className="p-2.5 w-[44%]">Cách vá lỗi</th>
              <th className="p-2.5 w-[12%] text-right">Xóa</th>
            </tr>
          </thead>
          <tbody>
            {notes.length === 0 ? (
              <tr>
                <td colSpan={3} className="p-4 text-center text-[#5E626E]">
                  Chưa có dòng nào — thêm ghi chép từ lần nhờ bạn cùng lớp dùng thử.
                </td>
              </tr>
            ) : (
              notes.map((n) => (
                <tr key={n.id} className="border-b border-[#E5E1D8] last:border-b-0">
                  <td className="p-2.5 text-[#14151A]">{n.issue}</td>
                  <td className="p-2.5 font-medium text-[#0D766E]">{n.fix}</td>
                  <td className="p-2.5 text-right">
                    <button
                      type="button"
                      onClick={() => onDeleteNote(n.id)}
                      aria-label="Xóa ghi chú"
                      className="inline-flex p-1 text-[#5E626E] hover:text-[#A91D3A]"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div className="flex justify-end">
        <button
          type="button"
          onClick={handleCopyMarkdown}
          className="inline-flex items-center gap-1.5 border border-[#14151A] bg-white px-3 py-1.5 font-mono text-[11px] font-bold text-[#14151A] hover:bg-[#F3F1EC]"
        >
          {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
          {copied ? 'Đã copy bảng' : 'Copy bảng Markdown'}
        </button>
      </div>
    </div>
  );
}
