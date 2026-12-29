import { useState } from 'react';
import { Check, Eye, EyeOff } from 'lucide-react';
import type { LabDeepDive } from '../types/deep_dive';
import {
  countTierChecks,
  scoreLabConceptQuiz,
  type LabDeepState,
} from '../utils/deep_dive';

function renderInlineCode(text: string) {
  const parts = text.split(/(`[^`]+`)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
      return (
        <code
          key={idx}
          className="border border-[#DFDCD3] bg-[#F3F1EC] px-1 py-[1px] font-mono text-[0.92em] font-semibold text-[#14151A]"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    return part;
  });
}

interface DeepKnowledgePanelProps {
  deep: LabDeepDive;
  accent: string;
  softBg: string;
  state: LabDeepState;
  onSelectQuizOption: (questionId: string, optionIndex: number) => void;
}

export function DeepKnowledgePanel({
  deep,
  accent,
  softBg,
  state,
  onSelectQuizOption,
}: DeepKnowledgePanelProps) {
  const quizScore = scoreLabConceptQuiz(deep.conceptQuiz, state.quizPicks);

  return (
    <section id="sec-deep" className="scroll-mt-24 space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div className="space-y-1.5">
          <div className="font-mono text-xs font-bold" style={{ color: accent }}>
            KIẾN THỨC CHUYÊN SÂU · TỪ ĐIỂN & BẮT LỖI NHANH
          </div>
          <h2 className="text-2xl font-extrabold text-[#14151A] sm:text-3xl">
            {deep.mentalModelTitle}
          </h2>
        </div>
        <span className="font-mono text-xs font-bold tabular-nums text-[#14151A]">
          Kiểm tra nhanh: {quizScore.correct} / {quizScore.total} câu đúng
        </span>
      </div>

      {/* Mental model + Rule of Thumb */}
      <div
        className="border-[1.5px] border-[#14151A] p-5 sm:p-6"
        style={{ backgroundColor: softBg }}
      >
        <p className="max-w-[82ch] text-sm leading-relaxed text-[#14151A]">
          {renderInlineCode(deep.mentalModelBody)}
        </p>
        <div className="mt-4 border-t border-dashed border-[#14151A]/30 pt-3 text-sm font-extrabold text-[#14151A]">
          <span className="mr-2 font-mono text-xs" style={{ color: accent }}>
            CÂU CHỐT DỄ NHỚ:
          </span>
          {renderInlineCode(deep.ruleOfThumb)}
        </div>
      </div>

      {/* Split: Vocabulary + 2-question Concept Check */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <div className="border-[1.5px] border-[#14151A] bg-white p-5 lg:col-span-6">
          <div className="mb-3 font-mono text-xs font-bold text-[#5E626E]">
            TỪ ĐIỂN THỰC CHIẾN TRONG BÀI
          </div>
          <dl className="space-y-3">
            {deep.vocabulary.map((item) => (
              <div key={item.term} className="border-b border-[#ECE9E1] pb-2.5 last:border-b-0 last:pb-0">
                <dt className="font-mono text-xs font-extrabold" style={{ color: accent }}>
                  {item.term}
                </dt>
                <dd className="mt-1 text-xs leading-relaxed text-[#3B3E47]">{renderInlineCode(item.meaning)}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="border-[1.5px] border-[#14151A] bg-white p-5 lg:col-span-6">
          <div className="mb-3 flex items-center justify-between gap-2">
            <span className="font-mono text-xs font-bold text-[#5E626E]">
              KIỂM TRA HIỂU BẢN CHẤT (2 CÂU)
            </span>
            {quizScore.correct === quizScore.total && (
              <span className="font-mono text-[11px] font-bold text-[#0D766E]">
                Đạt 2/2
              </span>
            )}
          </div>
          <div className="space-y-4">
            {deep.conceptQuiz.map((q, qIdx) => {
              const picked = state.quizPicks[q.id];
              const isAnswered = typeof picked === 'number';
              const isCorrect = picked === q.correctIndex;
              return (
                <div key={q.id} className="space-y-2 border-b border-[#ECE9E1] pb-4 last:border-b-0 last:pb-0">
                  <p className="text-xs font-bold leading-snug text-[#14151A]">
                    Câu {qIdx + 1}: {renderInlineCode(q.question)}
                  </p>
                  <div className="space-y-1.5">
                    {q.options.map((opt, optIdx) => {
                      const active = picked === optIdx;
                      const rightOpt = optIdx === q.correctIndex;
                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => onSelectQuizOption(q.id, optIdx)}
                          className="flex w-full items-start justify-between gap-2 border px-3 py-2 text-left text-xs transition-colors"
                          style={{
                            borderColor: active
                              ? rightOpt
                                ? '#0D766E'
                                : '#A91D3A'
                              : '#DFDCD3',
                            backgroundColor: active
                              ? rightOpt
                                ? '#ECFEFC'
                                : '#FFF1F3'
                              : '#FAF9F6',
                            color: '#14151A',
                          }}
                        >
                          <span className="leading-snug">{renderInlineCode(opt)}</span>
                          {active && rightOpt && (
                            <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0D766E]" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                  {isAnswered && (
                    <p
                      className={`text-[11px] leading-relaxed ${
                        isCorrect ? 'font-medium text-[#0D766E]' : 'text-[#A91D3A]'
                      }`}
                    >
                      {isCorrect ? 'Chính xác: ' : 'Chưa đúng: '}
                      {renderInlineCode(q.explanation)}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Failure Playbook Table */}
      <div className="overflow-x-auto border-[1.5px] border-[#14151A] bg-white">
        <table className="w-full min-w-[600px] border-collapse text-xs">
          <thead>
            <tr className="border-b-[1.5px] border-[#14151A] bg-[#F3F1EC] text-left font-mono text-[11px]">
              <th className="w-[30%] p-3">Triệu chứng hay gặp</th>
              <th className="w-[30%] p-3 text-[#5E626E]">Nguyên nhân gốc</th>
              <th className="w-[40%] p-3" style={{ color: accent }}>
                Cách sửa ngay
              </th>
            </tr>
          </thead>
          <tbody>
            {deep.failurePlaybook.map((row) => (
              <tr key={row.symptom} className="border-b border-[#E5E1D8] last:border-b-0">
                <td className="p-3 font-semibold text-[#14151A]">{renderInlineCode(row.symptom)}</td>
                <td className="p-3 text-[#5E626E]">{renderInlineCode(row.rootCause)}</td>
                <td className="p-3 font-medium text-[#14151A]">{renderInlineCode(row.quickFix)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

interface GradedPracticePanelProps {
  deep: LabDeepDive;
  accent: string;
  state: LabDeepState;
  onToggleTier: (index: 0 | 1 | 2) => void;
}

export function GradedPracticePanel({
  deep,
  accent,
  state,
  onToggleTier,
}: GradedPracticePanelProps) {
  const [openHints, setOpenHints] = useState<Record<number, boolean>>({});
  const doneCount = countTierChecks(state);

  const toggleHint = (tier: number) => {
    setOpenHints((prev) => ({ ...prev, [tier]: !prev[tier] }));
  };

  return (
    <section id="sec-ladder" className="scroll-mt-24 space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div className="space-y-1.5">
          <div className="font-mono text-xs font-bold" style={{ color: accent }}>
            BÀI THỰC HÀNH PHÂN 3 TẦNG · TỪ DỄ ĐẾN KHÓ
          </div>
          <h2 className="text-2xl font-extrabold text-[#14151A] sm:text-3xl">
            Luyện sâu dần trên chính dữ liệu của bạn
          </h2>
        </div>
        <span className="font-mono text-sm font-extrabold tabular-nums text-[#14151A]">
          {doneCount} / 3 tầng xong
        </span>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        {deep.gradedPractice.map((item, idx) => {
          const checked = state.tierChecks[idx];
          const hintOpen = Boolean(openHints[item.tier]);
          const borderColor = item.tier === 3 ? '#A91D3A' : item.tier === 2 ? accent : '#14151A';

          return (
            <div
              key={item.tier}
              className="flex flex-col justify-between border-[1.5px] bg-white p-5"
              style={{ borderColor: checked ? '#0D766E' : borderColor }}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className="font-mono text-[11px] font-extrabold"
                    style={{ color: checked ? '#0D766E' : borderColor }}
                  >
                    {item.label}
                  </span>
                  <label className="inline-flex cursor-pointer items-center gap-1.5 font-mono text-[11px] font-bold text-[#14151A]">
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => onToggleTier(idx as 0 | 1 | 2)}
                      className="h-3.5 w-3.5 accent-[#0D766E]"
                    />
                    {checked ? 'Xong' : 'Đánh dấu'}
                  </label>
                </div>

                <h3 className="text-base font-extrabold leading-snug text-[#14151A]">
                  {item.title}
                </h3>

                <p className="text-xs leading-relaxed text-[#3B3E47]">{renderInlineCode(item.task)}</p>

                <div className="border-t border-dashed border-[#DFDCD3] pt-2.5 text-xs">
                  <span className="font-mono text-[10px] font-bold text-[#5E626E]">
                    ĐẦU RA CẦN NỘP:
                  </span>
                  <p className="mt-1 font-medium leading-relaxed text-[#14151A]">
                    {renderInlineCode(item.deliverable)}
                  </p>
                </div>
              </div>

              <div className="mt-4 space-y-2 border-t border-[#E5E1D8] pt-3">
                <button
                  type="button"
                  onClick={() => toggleHint(item.tier)}
                  className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold text-[#3B3E47] hover:text-[#14151A]"
                >
                  {hintOpen ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                  {hintOpen ? 'Ẩn gợi ý' : 'Xem gợi ý'}
                </button>
                {hintOpen && (
                  <p className="bg-[#FAF9F6] p-2.5 text-[11px] leading-relaxed text-[#3B3E47]">
                    {renderInlineCode(item.hint)}
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
