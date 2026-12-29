import { ArrowRight } from 'lucide-react';
import {
  ALL_LABS,
  PACING_PLAN,
  RUBRIC_CRITERIA,
  TOOL_MATRIX,
  UPGRADE_ITEMS,
} from '../data/curriculum';
import { getPhaseMeta } from '../data/phases';

export function PlanView({ onOpenLab }: { onOpenLab: (route: string) => void }) {
  return (
    <div className="mx-auto max-w-[1400px] space-y-12 px-4 py-8 sm:px-6 sm:py-12">
      <section className="space-y-4 border-b-[1.5px] border-[#14151A] pb-8">
        <div className="font-mono text-xs font-bold text-[#1E40AF]">
          XƯỞNG AGENT · BLUEPRINT & NÂNG CẤP
        </div>
        <h1 className="text-3xl font-extrabold tracking-tight text-[#14151A] sm:text-5xl">
          Lộ trình 13 tuần & những gì đã nâng cấp
        </h1>
        <p className="max-w-[72ch] text-base leading-relaxed text-[#3B3E47]">
          Toàn bộ điểm cải tiến so với bản gốc — bao gồm tách hẳn Lab 03 khỏi Lab 05, nâng thang độ khó LV 1 → LV 5 không dập khuôn, ma trận công cụ miễn phí và thang chấm bảo vệ Live Demo.
        </p>
        <div className="flex flex-wrap gap-2.5 pt-1">
          <button
            type="button"
            onClick={() => onOpenLab('midterm')}
            className="inline-flex items-center gap-1.5 border-[1.5px] border-[#14151A] bg-[#A91D3A] px-3.5 py-2 text-xs font-bold text-white hover:opacity-90"
          >
            Mở Dự án Giữa kỳ (100đ)
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => onOpenLab('blueprints')}
            className="inline-flex items-center gap-1.5 border-[1.5px] border-[#14151A] bg-[#0D766E] px-3.5 py-2 text-xs font-bold text-white hover:opacity-90"
          >
            Mở Xưởng Thiết kế (6 ngành)
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => onOpenLab('practice')}
            className="inline-flex items-center gap-1.5 border-[1.5px] border-[#14151A] bg-[#C8431B] px-3.5 py-2 text-xs font-bold text-white hover:opacity-90"
          >
            Mở 4 Bài tập phụ
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </section>

      {/* Difficulty Escalation Overview */}
      <section className="space-y-4">
        <h2 className="text-2xl font-extrabold text-[#14151A]">
          01. Đường cong độ khó tăng dần (LV 1 → LV 5)
        </h2>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {[
            { lv: 1, title: 'Cơ bản', range: 'Lab 01–02', focus: 'Đặt ràng buộc xung đột & test Skill bằng dữ liệu lỗi.', color: '#1E40AF' },
            { lv: 2, title: 'Trung cấp', range: 'Lab 03–05', focus: 'Kiểm toán số/link thật, bẫy 2 tài liệu cũ–mới, ép ngân sách ≤ 350 từ.', color: '#0D766E' },
            { lv: 3, title: 'Thực chiến', range: 'Lab 06–08', focus: 'Đổi đầu ra không vỡ Contract, nhớ xuyên phiên STATE.md, câu hỏi lai.', color: '#C8431B' },
            { lv: 4, title: 'Nâng cao', range: 'Lab 09–11', focus: 'Nhánh lỗi idempotent, Blind Red-Team Critic, Injection ngụy trang.', color: '#B45309' },
            { lv: 5, title: 'Chuyên sâu', range: 'Lab 12–13', focus: 'Bộ kiểm thử hồi quy 5 dạng ca & Cold-Start Stranger Test.', color: '#A91D3A' },
          ].map((tier) => (
            <div key={tier.lv} className="border-[1.5px] border-[#14151A] bg-white p-4">
              <div className="flex items-baseline justify-between gap-2 font-mono text-xs font-bold">
                <span style={{ color: tier.color }}>LV {tier.lv}</span>
                <span className="text-[#5E626E]">{tier.range}</span>
              </div>
              <h3 className="mt-1.5 text-base font-extrabold text-[#14151A]">{tier.title}</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#3B3E47]">{tier.focus}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Upgrades Table */}
      <section className="space-y-4">
        <h2 className="text-2xl font-extrabold text-[#14151A]">
          02. So sánh bản gốc vs. phiên bản Xưởng Agent
        </h2>
        <div className="overflow-x-auto border-[1.5px] border-[#14151A] bg-white">
          <table className="w-full min-w-[720px] border-collapse text-sm">
            <thead>
              <tr className="border-b-[1.5px] border-[#14151A] bg-[#F3F1EC] text-left font-mono text-xs">
                <th className="p-4 w-[20%]">Hạng mục</th>
                <th className="p-4 w-[26%] text-[#5E626E]">Bản gốc</th>
                <th className="p-4 w-[32%] text-[#1E40AF]">Phiên bản cải tiến</th>
                <th className="p-4 w-[22%]">Tác động thực tế</th>
              </tr>
            </thead>
            <tbody>
              {UPGRADE_ITEMS.map((item) => (
                <tr key={item.area} className="border-b border-[#E5E1D8] last:border-b-0">
                  <td className="p-4 font-bold text-[#14151A]">{item.area}</td>
                  <td className="p-4 text-[#5E626E]">{item.original}</td>
                  <td className="p-4 font-medium text-[#14151A]">{item.upgraded}</td>
                  <td className="p-4 text-xs font-semibold text-[#0D766E]">{item.impact}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 13-week pacing guide */}
      <section className="space-y-4">
        <h2 className="text-2xl font-extrabold text-[#14151A]">
          03. Lộ trình triển khai 13 tuần
        </h2>
        <div className="overflow-x-auto border-[1.5px] border-[#14151A] bg-white">
          <table className="w-full min-w-[760px] border-collapse text-sm">
            <thead>
              <tr className="border-b-[1.5px] border-[#14151A] bg-[#F3F1EC] text-left font-mono text-xs">
                <th className="p-3.5">Tuần</th>
                <th className="p-3.5">Lab</th>
                <th className="p-3.5">Cấp độ</th>
                <th className="p-3.5">Trọng tâm</th>
                <th className="p-3.5">Đầu ra cần có</th>
                <th className="p-3.5">Thời lượng</th>
                <th className="p-3.5 text-right">Mở bài</th>
              </tr>
            </thead>
            <tbody>
              {PACING_PLAN.map((row) => {
                const phase = getPhaseMeta(row.phase);
                const lab = ALL_LABS.find((l) => l.id === row.labId);
                return (
                  <tr key={row.labId} className="border-b border-[#E5E1D8] last:border-b-0">
                    <td className="p-3.5 font-mono text-xs font-bold tabular-nums text-[#5E626E]">
                      {row.week}
                    </td>
                    <td className="p-3.5 font-mono text-xs font-bold" style={{ color: phase.accent }}>
                      {row.labId.toUpperCase()}
                    </td>
                    <td className="p-3.5 font-mono text-xs font-bold text-[#14151A]">
                      {lab ? `LV ${lab.difficultyLevel}` : '—'}
                    </td>
                    <td className="p-3.5 font-semibold text-[#14151A]">{row.focus}</td>
                    <td className="p-3.5 text-[#3B3E47]">{row.deliverable}</td>
                    <td className="p-3.5 font-mono text-xs tabular-nums text-[#5E626E]">
                      {row.inClassMinutes}
                    </td>
                    <td className="p-3.5 text-right">
                      <button
                        type="button"
                        onClick={() => onOpenLab(row.labId)}
                        className="inline-flex items-center gap-1 font-mono text-xs font-bold hover:underline"
                        style={{ color: phase.accent }}
                      >
                        Vào lab <ArrowRight className="h-3 w-3" />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* Tool Matrix & Rubric */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        <section className="space-y-4">
          <h2 className="text-2xl font-extrabold text-[#14151A]">
            04. Ma trận công cụ miễn phí
          </h2>
          <div className="space-y-3">
            {TOOL_MATRIX.map((t) => (
              <div key={t.tool} className="border-[1.5px] border-[#14151A] bg-white p-4">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-base font-extrabold text-[#14151A]">{t.tool}</h3>
                  <span className="font-mono text-xs text-[#1E40AF]">{t.bestFor}</span>
                </div>
                <p className="mt-1.5 text-sm text-[#3B3E47]">{t.strength}</p>
                <p className="mt-1 text-xs text-[#5E626E]">Lưu ý giới hạn: {t.limit}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-extrabold text-[#14151A]">
            05. Rubric chấm Live Demo & Oral Audit
          </h2>
          <div className="space-y-3">
            {RUBRIC_CRITERIA.map((r) => (
              <div key={r.criterion} className="border-[1.5px] border-[#14151A] bg-white p-4">
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="text-base font-extrabold text-[#14151A]">{r.criterion}</h3>
                  <span className="font-mono text-sm font-bold tabular-nums text-[#A91D3A]">
                    {r.weight}
                  </span>
                </div>
                <p className="mt-1.5 text-sm text-[#3B3E47]">{r.description}</p>
                <p className="mt-1.5 text-xs font-semibold text-[#0D766E]">
                  Ngưỡng đạt: {r.passThreshold}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
