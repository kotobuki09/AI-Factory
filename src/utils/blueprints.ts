import type {
  ArchitectureRecommendation,
  MistakeRisk,
  SourceComplexity,
  TaskFrequency,
} from '../data/blueprints';

export function recommendArchitecture(
  frequency: TaskFrequency,
  sources: SourceComplexity,
  risk: MistakeRisk
): ArchitectureRecommendation {
  if (frequency === 'once' && sources === 'none' && risk === 'low') {
    return {
      level: 'prompt',
      badge: 'CẤP 1 · PROMPT R-T-C-O',
      title: 'Chỉ cần 1 Prompt có cấu trúc — đừng dựng Agent thừa',
      summary:
        'Việc xảy ra 1 lần, không gắn tệp riêng và sai không gây hậu quả thì dựng thư mục hay chuỗi tự động chỉ tốn thêm thời gian.',
      recommendedLabs: ['lab01', 'lab10'],
      recommendedTools: 'ChatGPT Free hoặc Claude Free (khung chat thường)',
      avoidTrap: 'Đừng mất 2 tiếng cấu hình Workspace cho một việc làm đúng 5 phút rồi bỏ.',
      folderHint: 'Chưa cần tạo thư mục dự án — chỉ cần lưu 1 mẫu R-T-C-O ngắn.',
    };
  }

  if (sources === 'multi_tools' || (frequency === 'weekly' && risk === 'high')) {
    return {
      level: 'agent',
      badge: 'CẤP 4 · PERSONAL AGENT WORKSPACE',
      title: 'Dựng Workspace trên tệp tin kèm Guardrails & Kiểm thử hồi quy',
      summary:
        'Việc lặp hằng tuần, nhiều nguồn/công cụ và sai sót gây hậu quả thật cần đủ 4 lớp: bộ nhớ `STATE.md`, Router phân luồng, Ma trận phân quyền và bộ test 5 ca.',
      recommendedLabs: ['lab03', 'lab07', 'lab08', 'lab09', 'lab11', 'lab12'],
      recommendedTools: 'Google Antigravity + NotebookLM / Gemini Free',
      avoidTrap: 'Tránh nhét toàn bộ luật vào 1 prompt khổng lồ — hãy tách `AGENT_SPEC.md`, `STATE.md`, `skills/` và `GUARDRAILS.md`.',
      folderHint: 'personal-ai-agent/ (AGENT_SPEC.md · STATE.md · GUARDRAILS.md · context/ · skills/ · evals/ · outputs/)',
    };
  }

  if (sources === 'few_files' && (risk === 'medium' || risk === 'high')) {
    return {
      level: 'rag',
      badge: 'CẤP 3 · RAG / GROUNDING CÓ TRÍCH DẪN',
      title: 'Dùng NotebookLM hoặc thư mục context/ chỉ đọc kèm quy tắc trích nguồn',
      summary:
        'Điểm mấu chốt của bài toán này không phải tự động hóa phức tạp mà là độ chính xác bám tài liệu, bắt xung đột cũ–mới và biết nói `[KHÔNG TÌM THẤY]`.',
      recommendedLabs: ['lab04', 'lab05', 'lab10', 'lab11'],
      recommendedTools: 'NotebookLM + Gemini Free / Claude Free',
      avoidTrap: 'Đừng tin số trang hay con số nếu chưa ép kèm câu trích nguyên văn để kiểm Ctrl+F.',
      folderHint: 'rag-project/ (context/ chỉ đọc · rag_rules.md · context_card_clean.md · outputs/)',
    };
  }

  return {
    level: 'skill',
    badge: 'CẤP 2 · SKILL FILE ĐƠN',
    title: 'Đóng gói 1–2 tệp Skill Markdown có Output Schema & Fallback',
    summary:
      'Bạn làm việc này lặp đi lặp lại với cấu trúc tương đối ổn định — đóng gói thành Skill có phiên bản sẽ tiết kiệm nhiều thời gian mà vẫn gọn nhẹ, dễ chia sẻ.',
    recommendedLabs: ['lab01', 'lab02', 'lab05', 'lab06'],
    recommendedTools: 'Claude Free / ChatGPT Free / Gemini Free',
    avoidTrap: 'Đừng nhồi 3 nhiệm vụ khác loại vào chung 1 Skill — tách nhỏ mỗi Skill 1 việc để dễ kiểm và sửa.',
    folderHint: 'my-skills/ (context_clean.md · skill_v1.md · debug_log.md)',
  };
}
