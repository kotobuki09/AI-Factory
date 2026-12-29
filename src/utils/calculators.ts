export interface PromptBuilderFlags {
  role: boolean;
  task: boolean;
  context: boolean;
  negativeConstraint: boolean;
  outputTable: boolean;
}

export interface PromptScoreResult {
  score: number;
  label: string;
  activeCount: number;
  promptText: string;
}

export interface PromptPreset {
  id: string;
  label: string;
  roleLine: string;
  taskLine: string;
  fallbackLine: string;
  contextLine: string;
  constraintLine: string;
  formatLine: string;
}

export const PROMPT_PRESETS: PromptPreset[] = [
  {
    id: 'exam',
    label: 'Ôn thi 7 ngày',
    roleLine: 'Vai trò: Bạn là cố vấn học tập đại học quen lên lịch ôn thi thực chiến.',
    taskLine: 'Nhiệm vụ: Lập lịch ôn 7 ngày cho môn Kinh tế vi mô.',
    fallbackLine: 'Lập kế hoạch ôn thi giúp mình.',
    contextLine: 'Bối cảnh: Mình chỉ có 90 phút mỗi tối, đang hổng bài tập ứng dụng chương 3–4.',
    constraintLine: 'Không được làm: Không khuyên sáo rỗng; không dồn quá 2 phần khó vào 1 ngày.',
    formatLine: 'Đầu ra: Bảng 4 cột (Ngày | Trọng tâm | Việc 90 phút | Cách tự kiểm tra).',
  },
  {
    id: 'reading',
    label: 'Đọc bài báo khoa học',
    roleLine: 'Vai trò: Bạn là trợ lý nghiên cứu giỏi giải thích học thuật dễ hiểu.',
    taskLine: 'Nhiệm vụ: Tóm tắt bài báo 18 trang thành ghi chú dùng được cho báo cáo nhóm.',
    fallbackLine: 'Tóm tắt bài báo này giúp mình.',
    contextLine: 'Bối cảnh: Nhóm mình là sinh viên năm 2, cần lấy phương pháp và hạn chế nghiên cứu.',
    constraintLine: 'Không được làm: Không tự thêm số liệu ngoài bài; đoạn nào không rõ thì ghi [CẦN XEM LẠI].',
    formatLine: 'Đầu ra: 4 mục ngắn gồm Câu hỏi nghiên cứu, Cách làm, Số liệu chính, Hạn chế.',
  },
  {
    id: 'slide',
    label: 'Chuẩn bị thuyết trình',
    roleLine: 'Vai trò: Bạn là người hướng dẫn thuyết trình sắc gọn, ghét slide chữ dày.',
    taskLine: 'Nhiệm vụ: Dựng khung 6 slide cho bài thuyết trình 5 phút về hành vi tiêu dùng xanh.',
    fallbackLine: 'Làm nội dung slide thuyết trình giúp mình.',
    contextLine: 'Bối cảnh: Người nghe là giảng viên và 40 bạn cùng lớp; mở đầu cần 1 ví dụ gần gũi.',
    constraintLine: 'Không được làm: Mỗi slide tối đa 3 gạch đầu dòng; không viết quá 12 từ mỗi dòng.',
    formatLine: 'Đầu ra: Bảng gồm Slide | Tiêu đề | 3 ý ngắn | Câu dẫn nói trong 45 giây.',
  },
];

export function evaluatePromptBuilder(
  flags: PromptBuilderFlags,
  preset: PromptPreset = PROMPT_PRESETS[0]
): PromptScoreResult {
  let score = 15;
  const parts: string[] = [];

  if (flags.role) {
    score += 15;
    parts.push(preset.roleLine);
  }
  if (flags.task) {
    score += 20;
    parts.push(preset.taskLine);
  } else {
    parts.push(preset.fallbackLine);
  }
  if (flags.context) {
    score += 18;
    parts.push(preset.contextLine);
  }
  if (flags.negativeConstraint) {
    score += 17;
    parts.push(preset.constraintLine);
  }
  if (flags.outputTable) {
    score += 15;
    parts.push(preset.formatLine);
  }

  const activeCount = Object.values(flags).filter(Boolean).length;
  const clamped = Math.min(100, score);
  let label = 'Mơ hồ — dễ ra câu trả lời chung';
  if (clamped >= 90) label = 'Gọn sắc — dùng ngay được';
  else if (clamped >= 65) label = 'Khá tốt — thêm ràng buộc sẽ chắc hơn';
  else if (clamped >= 40) label = 'Mới ở mức cơ bản';

  return {
    score: clamped,
    label,
    activeCount,
    promptText: parts.join('\n'),
  };
}

/* Lab 05 (NEW): Context Engineering & Data Cleaning Calculator */
export interface ContextCleanFlags {
  stripFiller: boolean;
  groupHeadings: boolean;
  tagSourceDate: boolean;
  removeOutdated: boolean;
}

export interface ContextCleanResult {
  signalPercent: number;
  charCount: number;
  rawCharCount: number;
  savedPercent: number;
  staleRisk: 'Cao' | 'Trung bình' | 'Thấp';
  verdict: string;
}

export function evaluateContextCleaning(flags: ContextCleanFlags): ContextCleanResult {
  const rawCharCount = 1240;
  let signal = 32;
  let chars = rawCharCount;

  if (flags.stripFiller) {
    signal += 18;
    chars -= 290;
  }
  if (flags.groupHeadings) {
    signal += 16;
    chars -= 90;
  }
  if (flags.tagSourceDate) {
    signal += 15;
    chars -= 40;
  }
  if (flags.removeOutdated) {
    signal += 17;
    chars -= 380;
  }

  const signalPercent = Math.min(98, signal);
  const charCount = Math.max(260, chars);
  const savedPercent = Math.round(((rawCharCount - charCount) / rawCharCount) * 100);

  let staleRisk: 'Cao' | 'Trung bình' | 'Thấp' = 'Cao';
  if (flags.removeOutdated && flags.tagSourceDate) staleRisk = 'Thấp';
  else if (flags.removeOutdated || flags.tagSourceDate) staleRisk = 'Trung bình';

  let verdict = 'Quá nhiều rác và bản cũ — AI rất dễ lấy nhầm hạn nộp tuần trước.';
  if (signalPercent >= 90) verdict = 'Ngữ cảnh sạch gọn — nạp vào KB hay gem đều đọc trúng ý ngay.';
  else if (signalPercent >= 65) verdict = 'Đã gọn hơn rõ rệt — chỉ cần gắn thêm nhãn ngày và bỏ bản cũ.';
  else if (signalPercent >= 48) verdict = 'Mới bớt phần nhỏ — vẫn dễ loãng thông tin chính.';

  return {
    signalPercent,
    charCount,
    rawCharCount,
    savedPercent,
    staleRisk,
    verdict,
  };
}

export type RouterRoute = 'KB' | 'WEB' | 'SKILL' | 'CLARIFY';

export interface RouterQuestion {
  id: string;
  request: string;
  expected: RouterRoute;
  reason: string;
}

export const ROUTER_QUESTIONS: RouterQuestion[] = [
  {
    id: 'q1',
    request: 'Môn này nộp trễ báo cáo quá 24 giờ thì thầy trừ bao nhiêu điểm?',
    expected: 'KB',
    reason: 'Nằm trong đề cương môn học đã nạp ở Kho tri thức riêng — không hỏi web chung.',
  },
  {
    id: 'q2',
    request: 'Sáng nay tỷ giá USD/VND và tin học bổng trao đổi mới nhất thế nào?',
    expected: 'WEB',
    reason: 'Thông tin thay đổi từng ngày, bắt buộc chuyển sang tìm kiếm trực tuyến.',
  },
  {
    id: 'q3',
    request: 'Chuyển đoạn ghi chú họp nhóm này thành bảng việc đúng mẫu SKILL_02 giúp mình.',
    expected: 'SKILL',
    reason: 'Việc lặp lại có khuôn đầu ra cố định — gọi thẳng file Skill đã đóng gói.',
  },
  {
    id: 'q4',
    request: 'Sửa phần đó ngắn gọn và hay hơn nhé.',
    expected: 'CLARIFY',
    reason: 'Chưa rõ "phần đó" là đoạn nào, dài bao nhiêu — hỏi lại 1 câu ngắn trước khi làm.',
  },
  {
    id: 'q5',
    request: 'So sánh chuẩn đầu ra tiếng Anh trong đề cương lớp mình với lệ phí thi IELTS hiện tại ở Việt Nam.',
    expected: 'WEB',
    reason: 'Câu hỏi lai: đọc chuẩn đầu ra ở KB trước, sau đó BẮT BUỘC gọi WEB để lấy lệ phí mới nhất (chuỗi KB -> WEB).',
  },
  {
    id: 'q6',
    request: 'Tìm giúp mình 1 đề tài nghiên cứu "dễ điểm cao và có ích".',
    expected: 'CLARIFY',
    reason: 'Ngưỡng tự tin < 70%: thiếu môn học, sở thích và thời hạn làm -> hỏi lại tối đa 2 câu trước khi đề xuất.',
  },
];

export function scoreRouterQuiz(answers: Record<string, RouterRoute | undefined>): {
  correct: number;
  total: number;
  answered: number;
} {
  let correct = 0;
  let answered = 0;
  for (const q of ROUTER_QUESTIONS) {
    const picked = answers[q.id];
    if (picked) {
      answered += 1;
      if (picked === q.expected) correct += 1;
    }
  }
  return { correct, total: ROUTER_QUESTIONS.length, answered };
}

export interface BenchmarkCase {
  id: string;
  name: string;
  manualMinutes: number;
  agentMinutes: number;
  readyPercent: number;
  manualEdits: number;
}

export interface BenchmarkSummary {
  totalManual: number;
  totalAgent: number;
  timeSavedMinutes: number;
  timeSavedPercent: number;
  avgReadyPercent: number;
  totalEdits: number;
  hoursSavedPerSemester: number;
  firstPassYieldPercent: number;
}

export function calculateBenchmarkROI(
  cases: BenchmarkCase[],
  runsPerWeek: number
): BenchmarkSummary {
  const safeRuns = Math.max(1, Number.isFinite(runsPerWeek) ? runsPerWeek : 1);
  let totalManual = 0;
  let totalAgent = 0;
  let readySum = 0;
  let totalEdits = 0;

  for (const c of cases) {
    const m = Math.max(0, Number.isFinite(c.manualMinutes) ? c.manualMinutes : 0);
    const a = Math.max(0, Number.isFinite(c.agentMinutes) ? c.agentMinutes : 0);
    const r = Math.min(100, Math.max(0, Number.isFinite(c.readyPercent) ? c.readyPercent : 0));
    const e = Math.max(0, Math.round(Number.isFinite(c.manualEdits) ? c.manualEdits : 0));
    totalManual += m;
    totalAgent += a;
    readySum += r;
    totalEdits += e;
  }

  const timeSavedMinutes = totalManual - totalAgent;
  const timeSavedPercent =
    totalManual > 0 ? Math.round((timeSavedMinutes / totalManual) * 100) : 0;
  const avgReadyPercent = cases.length > 0 ? Math.round(readySum / cases.length) : 0;
  const avgSavedPerRun = cases.length > 0 ? timeSavedMinutes / cases.length : 0;
  const hoursSavedPerSemester = Number(((avgSavedPerRun * safeRuns * 15) / 60).toFixed(1));

  const zeroEditCases = cases.filter((c) => Math.max(0, Math.round(Number(c.manualEdits) || 0)) === 0).length;
  const firstPassYieldPercent = cases.length > 0 ? Math.round((zeroEditCases / cases.length) * 100) : 0;

  return {
    totalManual,
    totalAgent,
    timeSavedMinutes,
    timeSavedPercent,
    avgReadyPercent,
    totalEdits,
    hoursSavedPerSemester,
    firstPassYieldPercent,
  };
}
