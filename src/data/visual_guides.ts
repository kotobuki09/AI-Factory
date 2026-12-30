import type { ArchitectureNode, LabVisualGuide } from '../types/visual_guides';
import { VISUAL_GUIDES_PART1 } from './visual_guides_part1';
import { VISUAL_GUIDES_PART2 } from './visual_guides_part2';
import { VISUAL_GUIDES_PART3 } from './visual_guides_part3';

/**
 * Full-Agent Architecture Map: shows visually how all 13 labs snap into
 * one real, measurable Personal AI Agent pipeline.
 */
export const AGENT_ARCHITECTURE_NODES: ArchitectureNode[] = [
  {
    id: 'prompt-frame',
    order: 1,
    label: 'Khung câu lệnh rõ',
    techLabel: 'R-T-C-O PROMPT',
    stage: 'intake',
    phaseId: 1,
    analogy: 'Phiếu đặt món rõ size, ít đường, không hành ngay lần đầu.',
    roleSummary: 'Biến ý định mơ hồ thành yêu cầu có Vai trò, Việc, Bối cảnh, Điều cấm và Khuôn đầu ra.',
    labIds: ['lab01'],
    col: 1,
    row: 1,
  },
  {
    id: 'skills-slot',
    order: 2,
    label: 'Thẻ kỹ năng lặp lại',
    techLabel: 'REUSABLE SKILLS',
    stage: 'intake',
    phaseId: 1,
    analogy: 'Công thức dán tường bếp: đổi nguyên liệu mỗi ngày vẫn ra đúng chuẩn.',
    roleSummary: 'Tách phần "cách làm chuẩn" thành tệp SKILL.md để dùng lại cho nhiều chủ đề khác nhau.',
    labIds: ['lab02'],
    col: 1,
    row: 2,
  },
  {
    id: 'tools-router',
    order: 3,
    label: 'Phân luồng & Công cụ',
    techLabel: 'ROUTER & TOOLS',
    stage: 'brain',
    phaseId: 3,
    analogy: 'Lễ tân chỉ đúng khoa khám + giao máy tính bấm thay vì nhẩm bằng đầu.',
    roleSummary: 'Chuyển đúng yêu cầu sang kho riêng, web mới, kỹ năng mẫu hoặc hỏi lại; cấp quyền tối thiểu.',
    labIds: ['lab03', 'lab08'],
    col: 2,
    row: 1,
  },
  {
    id: 'context-kb',
    order: 4,
    label: 'Kho tri thức & Dữ liệu sạch',
    techLabel: 'RAG & CONTEXT CARD',
    stage: 'brain',
    phaseId: 2,
    analogy: 'Thủ thư chỉ đọc sách trên bàn đã dọn sạch giấy nháp cũ.',
    roleSummary: 'Nạp tài liệu riêng, nén rác thành Context Card mới nhất và bật luật từ chối bịa đặt.',
    labIds: ['lab04', 'lab05'],
    col: 2,
    row: 2,
  },
  {
    id: 'workspace-memory',
    order: 5,
    label: 'Thư mục & Trí nhớ bền',
    techLabel: 'WORKSPACE & STATE',
    stage: 'brain',
    phaseId: 3,
    analogy: 'Cặp hồ sơ có ngăn nhãn rõ ràng và dấu kẹp trang bàn giao giữa các ca.',
    roleSummary: 'Đưa dự án ra khỏi tab chat rời sang cấu trúc AGENT_SPEC, STATE.md, context/ và outputs/.',
    labIds: ['lab07'],
    col: 3,
    row: 1,
  },
  {
    id: 'workflow-loop',
    order: 6,
    label: 'Chuỗi mô-đun & Vòng 4 bước',
    techLabel: 'MODULAR WORKFLOW',
    stage: 'brain',
    phaseId: 3,
    analogy: 'Dây chuyền làm bánh: sơ chế, dựng khung, tự kiểm rồi mới giao ra bàn.',
    roleSummary: 'Tách việc lớn thành chuỗi nhỏ dễ sửa lỗi và vận hành theo nhịp Plan → Act → Verify → Report.',
    labIds: ['lab06', 'lab09'],
    col: 3,
    row: 2,
  },
  {
    id: 'guardrails-evals',
    order: 7,
    label: 'Phản biện, An toàn & Đo lường',
    techLabel: 'CRITIC · HITL · EVALS',
    stage: 'safety',
    phaseId: 4,
    analogy: 'Biên tập viên bút đỏ, bảo vệ soi thư lạ và bài kiểm tra 5 ca trước khi xuất xưởng.',
    roleSummary: 'Tự soi lỗi bằng rubric, cách ly dữ liệu ngoài bằng <data>, đặt nút duyệt và đo ROI thật.',
    labIds: ['lab10', 'lab11', 'lab12'],
    col: 4,
    row: 1,
  },
  {
    id: 'demo-output',
    order: 8,
    label: 'Demo 3 phút & Bàn giao',
    techLabel: 'LIVE DEMO & README',
    stage: 'outcome',
    phaseId: 4,
    analogy: 'Cho người dùng lái thử trực tiếp ca khó kèm tờ hướng dẫn 3 bước.',
    roleSummary: 'Đóng gói bằng chứng trước/sau, giới hạn trung thực và chạy demo mượt cho người lạ thử.',
    labIds: ['lab13'],
    col: 4,
    row: 2,
  },
];

export const ALL_VISUAL_GUIDES: LabVisualGuide[] = [
  ...VISUAL_GUIDES_PART1,
  ...VISUAL_GUIDES_PART2,
  ...VISUAL_GUIDES_PART3,
];

const VISUAL_GUIDE_MAP: Record<string, LabVisualGuide> = Object.fromEntries(
  ALL_VISUAL_GUIDES.map((g) => [g.labId, g])
);

export function getLabVisualGuide(labId: string): LabVisualGuide | undefined {
  return VISUAL_GUIDE_MAP[labId];
}
