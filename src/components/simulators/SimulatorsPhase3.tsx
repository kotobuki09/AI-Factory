import { useState } from 'react';
import { Play, RotateCcw, Folder, FileText } from 'lucide-react';
import { ROUTER_QUESTIONS, scoreRouterQuiz, type RouterRoute } from '../../utils/calculators';

/* LAB 07: Workspace File Explorer */
const BASE_FILES: Record<string, { label: string; folder: string; content: string }> = {
  spec: {
    label: 'AGENT_SPEC.md',
    folder: 'root',
    content: `# AGENT_SPEC: Personal Study Agent
Mục tiêu: Lập kế hoạch học tuần từ dữ liệu thực trong context/.
Quyền hạn:
- READ-ONLY với toàn bộ thư mục context/
- WRITE-NEW chỉ trong thư mục outputs/
Quy tắc: Thiếu hạn nộp -> ghi [CẦN XÁC NHẬN].`,
  },
  skill: {
    label: 'skills/weekly_planner.md',
    folder: 'skills/',
    content: `# SKILL: Weekly Planner
Schema đầu ra bắt buộc:
| Ưu tiên | Đầu việc | Nguồn | Hạn nộp | Khung giờ đề xuất |
Chốt ở trạng thái [CHỜ SINH VIÊN DUYỆT].`,
  },
  state: {
    label: 'STATE.md',
    folder: 'root',
    content: `# STATE.md (Persistent Memory)
Last session: Phiên 01
Đã xong:
- Đọc context/syllabus_week.md
- Xuất outputs/weekly_plan.md
Việc dở cho Phiên 02:
- Rà soát phần slide cá nhân trước Thứ Ba 20:00`,
  },
  context: {
    label: 'context/syllabus_week.md',
    folder: 'context/',
    content: `- Bài tập ứng dụng chương 3 (hạn Thứ Năm 23:59)
- Họp nhóm thảo luận slide (Thứ Ba 20:00)
- Lịch rảnh tối: Thứ Hai (19h30-21h), Thứ Tư (19h30-21h30)`,
  },
};

const GENERATED_OUTPUT = {
  label: 'outputs/weekly_plan.md',
  folder: 'outputs/',
  content: `# KẾ HOẠCH TUẦN (Phiên 01 — Sinh tự động từ context/)
Nguồn đã đọc: AGENT_SPEC.md · skills/weekly_planner.md · context/syllabus_week.md

| Ưu tiên | Đầu việc | Nguồn | Hạn nộp | Khung giờ đề xuất |
| P1 | Giải bài tập ứng dụng chương 3 | syllabus_week.md | Thứ Năm 23:59 | Tối Thứ Hai (19h30–21h) |
| P2 | Chuẩn bị phần slide cá nhân | syllabus_week.md | Thứ Ba 20:00 | Trước 19h Thứ Ba |
| P3 | Rà soát lỗi & nộp thử | syllabus_week.md | Thứ Năm 23:59 | Tối Thứ Tư (19h30–20h30) |

Đã ghi nhật ký vào STATE.md · [CHỜ SINH VIÊN DUYỆT]`,
};

const COLD_SESSION_OUTPUT = {
  label: 'outputs/session2_handoff.md',
  folder: 'outputs/',
  content: `# PHIÊN 02 (COLD SESSION — KHÔNG COPY LỊCH SỬ CHAT)
Khởi động từ: AGENT_SPEC.md + STATE.md
Phát hiện: outputs/weekly_plan.md đã làm xong ở Phiên 01 -> KHÔNG lặp lại.
Thực thi việc dở tiếp theo:
- Dựng khung 5 slide cá nhân cho buổi họp Thứ Ba 20:00.
- Trạng thái context/: NGUYÊN VẸN (Read-only).`,
};

export function WorkspaceFileExplorer({ accent }: { accent: string }) {
  const [selectedKey, setSelectedKey] = useState<string>('spec');
  const [running, setRunning] = useState(false);
  const [sessionStage, setSessionStage] = useState<0 | 1 | 2>(0);

  const files: Record<string, { label: string; folder: string; content: string }> = {
    ...BASE_FILES,
    ...(sessionStage >= 1 ? { output: GENERATED_OUTPUT } : {}),
    ...(sessionStage >= 2 ? { session2: COLD_SESSION_OUTPUT } : {}),
  };
  const activeFile = files[selectedKey] ?? BASE_FILES.spec;

  const handleRun = (targetStage: 1 | 2) => {
    setRunning(true);
    setTimeout(() => {
      setSessionStage(targetStage);
      setSelectedKey(targetStage === 1 ? 'output' : 'session2');
      setRunning(false);
    }, 520);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#DFDCD3] pb-3">
        <div className="inline-flex items-center gap-2 font-mono text-xs font-bold text-[#14151A]">
          <Folder className="h-4 w-4" style={{ color: accent }} />
          personal-ai-agent/
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => handleRun(1)}
            disabled={running}
            className="inline-flex items-center gap-1.5 border-[1.5px] border-[#14151A] px-3.5 py-2 text-xs font-bold text-white whitespace-nowrap transition-opacity disabled:opacity-60"
            style={{ backgroundColor: accent }}
          >
            <Play className="h-3.5 w-3.5" />
            {running && sessionStage === 0 ? 'Đang chạy Phiên 1...' : 'Chạy Phiên 1'}
          </button>
          <button
            type="button"
            onClick={() => handleRun(2)}
            disabled={running || sessionStage < 1}
            className="border-[1.5px] border-[#14151A] bg-white px-3.5 py-2 text-xs font-bold text-[#14151A] whitespace-nowrap transition-colors hover:bg-[#F3F1EC] disabled:opacity-40"
          >
            Chạy Phiên 2 (Cold Session)
          </button>
          {sessionStage > 0 && (
            <button
              type="button"
              onClick={() => {
                setSessionStage(0);
                setSelectedKey('spec');
              }}
              className="inline-flex items-center gap-1.5 border-[1.5px] border-[#DFDCD3] bg-white px-3 py-2 text-xs font-semibold text-[#3B3E47] hover:border-[#14151A]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Đặt lại
            </button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <div className="space-y-1.5 border-[1.5px] border-[#DFDCD3] bg-[#F3F1EC] p-3 lg:col-span-4">
          {Object.entries(files).map(([key, file]) => {
            const active = selectedKey === key;
            const isOutput = key === 'output' || key === 'session2';
            return (
              <button
                key={key}
                type="button"
                onClick={() => setSelectedKey(key)}
                className={`flex w-full items-center gap-2 border px-3 py-2 text-left font-mono text-xs transition-colors ${
                  active
                    ? 'border-[#14151A] bg-white font-bold text-[#14151A]'
                    : 'border-transparent text-[#3B3E47] hover:bg-white'
                }`}
              >
                <FileText className="h-3.5 w-3.5 shrink-0" style={{ color: isOutput ? accent : '#5E626E' }} />
                <span className="truncate">{file.label}</span>
              </button>
            );
          })}
          {sessionStage === 0 && (
            <div className="px-3 py-2 font-mono text-[11px] text-[#7A7F8B]">
              outputs/ (trống — nhấn Chạy Phiên 1)
            </div>
          )}
        </div>

        <div className="border-[1.5px] border-[#14151A] bg-[#14151A] p-4 text-white lg:col-span-8">
          <div className="mb-2 flex items-center justify-between border-b border-[#2E313B] pb-2 font-mono text-xs">
            <span className="text-[#FDBA74]">{activeFile.label}</span>
            <span className="text-[#9CA3AF]">
              {selectedKey === 'context' ? 'READ-ONLY' : selectedKey === 'output' ? 'GENERATED' : 'SPEC / SKILL'}
            </span>
          </div>
          <pre className="whitespace-pre-wrap font-mono text-xs leading-relaxed text-[#E5E7EB]">
            {activeFile.content}
          </pre>
        </div>
      </div>
    </div>
  );
}

/* LAB 08: Router Challenge Game */
const ROUTES: RouterRoute[] = ['KB', 'WEB', 'SKILL', 'CLARIFY'];

export function RouterChallengeGame({ accent }: { accent: string }) {
  const [answers, setAnswers] = useState<Record<string, RouterRoute | undefined>>({});
  const stats = scoreRouterQuiz(answers);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#DFDCD3] pb-3">
        <div className="font-mono text-sm font-bold tabular-nums text-[#14151A]">
          Điểm hiện tại: <span style={{ color: accent }}>{stats.correct} / {stats.total}</span>
          <span className="ml-3 text-xs font-normal text-[#5E626E]">(Đã trả lời {stats.answered}/{stats.total})</span>
        </div>
        <button
          type="button"
          onClick={() => setAnswers({})}
          className="inline-flex items-center gap-1.5 border-[1.5px] border-[#DFDCD3] bg-white px-3 py-1.5 text-xs font-semibold text-[#3B3E47] hover:border-[#14151A]"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Chơi lại
        </button>
      </div>

      {stats.answered === stats.total && stats.correct === stats.total && (
        <div className="border-[1.5px] border-[#0D766E] bg-[#ECFEFC] px-4 py-3 text-sm font-semibold text-[#115E59]">
          Hoàn hảo {stats.total}/{stats.total} — bạn đã phân luồng chuẩn cả câu đơn, câu lai KB -&gt; WEB lẫn ca thiếu tự tin. Đem nguyên bộ luật này vào `ROUTER_RULES.md`.
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {ROUTER_QUESTIONS.map((item, idx) => {
          const picked = answers[item.id];
          const isRight = picked === item.expected;
          return (
            <div key={item.id} className="flex flex-col justify-between border-[1.5px] border-[#14151A] bg-white p-4">
              <div>
                <div className="font-mono text-xs font-bold text-[#5E626E]">YÊU CẦU 0{idx + 1}</div>
                <p className="mt-1.5 text-sm font-semibold text-[#14151A]">{item.request}</p>
              </div>

              <div className="mt-4 space-y-3">
                <div className="grid grid-cols-4 gap-1.5">
                  {ROUTES.map((route) => {
                    const selected = picked === route;
                    let cls = 'border-[#DFDCD3] bg-[#F3F1EC] text-[#14151A] hover:border-[#14151A]';
                    if (selected && route === item.expected) cls = 'border-[#0D766E] bg-[#0D766E] text-white';
                    else if (selected && route !== item.expected) cls = 'border-[#A91D3A] bg-[#A91D3A] text-white';
                    return (
                      <button
                        key={route}
                        type="button"
                        onClick={() => setAnswers((prev) => ({ ...prev, [item.id]: route }))}
                        className={`border-[1.5px] py-1.5 font-mono text-[11px] font-bold transition-colors ${cls}`}
                      >
                        {route}
                      </button>
                    );
                  })}
                </div>
                {picked && (
                  <p className={`text-xs leading-relaxed ${isRight ? 'text-[#0D766E]' : 'text-[#A91D3A]'}`}>
                    <strong>{isRight ? 'Chính xác.' : `Chưa đúng (đáp án: ${item.expected}).`}</strong> {item.reason}
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* LAB 09: 4-Step Chain Runner */
const CHAIN_SCENARIOS = [
  {
    id: 'syllabus',
    label: 'Email đổi hạn nộp bài',
    steps: [
      { title: 'Trigger', log: 'Nhận email mới: "[Môn học] Cập nhật hạn nộp báo cáo sang thứ Năm 23:59".' },
      { title: 'Extract', log: 'JSON: { task: "Báo cáo cuối kỳ", deadline: "Thứ Năm 23:59", change: "Sớm hơn 1 ngày" }.' },
      { title: 'Analyze', log: 'Đối chiếu schedule.md: Phát hiện trùng buổi tập thuyết trình tối thứ Tư.' },
      { title: 'Action', log: 'Ghi outputs/action_draft.md + gắn nhãn [CHỜ SINH VIÊN DUYỆT].' },
    ],
  },
  {
    id: 'notes',
    label: 'Ghi chú buổi họp nhóm mới',
    steps: [
      { title: 'Trigger', log: 'Phát hiện tệp mới context/meeting_note_w9.md.' },
      { title: 'Extract', log: 'JSON: 4 đầu việc, 1 đầu việc thiếu người phụ trách ([CẦN XÁC NHẬN]).' },
      { title: 'Analyze', log: 'Xếp ưu tiên P1 cho phần dữ liệu thô để kịp ghép slide.' },
      { title: 'Action', log: 'Tạo outputs/team_recap_draft.md dưới 120 từ chờ gửi nhóm.' },
    ],
  },
  {
    id: 'conflict',
    label: 'Exception Path: Tin mâu thuẫn',
    steps: [
      { title: 'Trigger', log: 'Phát hiện ID #MAIL-209 chưa có trong STATE.md -> Bắt đầu xử lý.' },
      { title: 'Extract', log: 'JSON: 2 hạn nộp đá nhau (21/05 vs 22/05) và 1 việc thiếu người phụ trách.' },
      { title: 'Analyze', log: 'Rẽ NHÁNH NGOẠI LỆ (Exception Path) -> không tự đoán, gắn cờ [HOLD / CẦN DUYỆT].' },
      { title: 'Action', log: 'Xuất outputs/hold_items.md gợi ý câu hỏi xác nhận gửi trưởng nhóm.' },
    ],
  },
];

export function FourStepChainRunner({ accent }: { accent: string }) {
  const [scenarioId, setScenarioId] = useState('syllabus');
  const [currentStep, setCurrentStep] = useState(0); // 0 idle, 1..4 running/done
  const [running, setRunning] = useState(false);
  const [runCount, setRunCount] = useState(0);
  const [idempotentSkipped, setIdempotentSkipped] = useState(false);

  const scenario = CHAIN_SCENARIOS.find((s) => s.id === scenarioId) ?? CHAIN_SCENARIOS[0];

  const runChain = (isReplay = false) => {
    if (isReplay && runCount >= 1) {
      setIdempotentSkipped(true);
      return;
    }
    setIdempotentSkipped(false);
    setRunning(true);
    setCurrentStep(1);
    let step = 1;
    const timer = window.setInterval(() => {
      step += 1;
      if (step <= 4) {
        setCurrentStep(step);
      } else {
        window.clearInterval(timer);
        setRunning(false);
        setRunCount((c) => c + 1);
      }
    }, 420);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#DFDCD3] pb-3">
        <div className="flex flex-wrap gap-2">
          {CHAIN_SCENARIOS.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => {
                setScenarioId(s.id);
                setCurrentStep(0);
                setRunning(false);
                setRunCount(0);
                setIdempotentSkipped(false);
              }}
              className={`border-[1.5px] px-3 py-2 text-xs font-bold whitespace-nowrap ${
                scenarioId === s.id ? 'border-[#14151A] bg-[#14151A] text-white' : 'border-[#DFDCD3] bg-white text-[#3B3E47]'
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => runChain(false)}
            disabled={running}
            className="inline-flex items-center gap-1.5 border-[1.5px] border-[#14151A] px-3.5 py-2 text-xs font-bold text-white whitespace-nowrap disabled:opacity-60"
            style={{ backgroundColor: accent }}
          >
            <Play className="h-3.5 w-3.5" />
            {running ? 'Đang thực thi...' : 'Chạy chuỗi 4 bước'}
          </button>
          <button
            type="button"
            onClick={() => runChain(true)}
            disabled={running || runCount === 0}
            className="border-[1.5px] border-[#14151A] bg-white px-3 py-2 text-xs font-bold text-[#14151A] whitespace-nowrap disabled:opacity-40"
          >
            Chạy lặp lần 2 (test trùng)
          </button>
        </div>
      </div>

      {idempotentSkipped && (
        <div className="border-[1.5px] border-[#0D766E] bg-[#ECFEFC] px-4 py-3 font-mono text-xs font-semibold text-[#115E59]">
          [IDEMPOTENT GUARD] SKIPPED: ID dữ liệu đã được xử lý ở lần chạy trước trong STATE.md — không nhân đôi đầu việc trong outputs/.
        </div>
      )}

      <div className="h-2.5 w-full border border-[#14151A] bg-[#F3F1EC]">
        <div
          className="h-full transition-all duration-300"
          style={{ width: `${(currentStep / 4) * 100}%`, backgroundColor: scenarioId === 'conflict' ? '#A91D3A' : accent }}
        />
      </div>

      <div className="grid grid-cols-1 gap-3 md:grid-cols-4">
        {scenario.steps.map((st, idx) => {
          const stepNum = idx + 1;
          const reached = currentStep >= stepNum;
          const isWarn = scenarioId === 'conflict' && reached && stepNum >= 3;
          return (
            <div
              key={st.title}
              className={`border-[1.5px] p-4 transition-colors ${
                isWarn
                  ? 'border-[#A91D3A] bg-[#FFF1F3] shadow-[2px_2px_0px_#A91D3A]'
                  : reached
                  ? 'border-[#14151A] bg-white shadow-[2px_2px_0px_#14151A]'
                  : 'border-[#DFDCD3] bg-[#F3F1EC] text-[#7A7F8B]'
              }`}
            >
              <div className="font-mono text-xs font-bold" style={{ color: isWarn ? '#A91D3A' : reached ? accent : '#7A7F8B' }}>
                0{stepNum} · {st.title.toUpperCase()}
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[#3B3E47]">
                {reached ? st.log : 'Đang chờ bàn giao từ bước trước...'}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
