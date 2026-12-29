export type TaskFrequency = 'once' | 'sometimes' | 'weekly';
export type SourceComplexity = 'none' | 'few_files' | 'multi_tools';
export type MistakeRisk = 'low' | 'medium' | 'high';

export type ArchitectureLevel = 'prompt' | 'skill' | 'rag' | 'agent';

export interface ArchitectureRecommendation {
  level: ArchitectureLevel;
  badge: string;
  title: string;
  summary: string;
  recommendedLabs: string[];
  recommendedTools: string;
  avoidTrap: string;
  folderHint: string;
}

export interface MajorBlueprint {
  id: string;
  major: string;
  shortMajor: string;
  accent: string;
  softBg: string;
  agentTitle: string;
  topicPreset: string;
  recommendedLevel: ArchitectureLevel;
  primaryTool: string;
  toolCombo: string;
  baselineMinutes: string;
  problem: string;
  folderTree: string;
  metricsToTrack: [string, string, string];
  criticalGuardrail: string;
  firstExperiment: string;
  markdownContent: string;
}

export const MAJOR_BLUEPRINTS: MajorBlueprint[] = [
  {
    id: 'econ-marketing',
    major: 'Kinh tế · Tài chính · Marketing',
    shortMajor: 'Kinh tế / MKT',
    accent: '#1E40AF',
    softBg: '#EFF6FF',
    agentTitle: 'Trợ lý tổng hợp báo cáo thị trường & phản biện giả định',
    topicPreset: 'Phân tích báo cáo thị trường & đối chiếu số liệu',
    recommendedLevel: 'agent',
    primaryTool: 'Gemini Free',
    toolCombo: 'NotebookLM (đọc PDF báo cáo) + Gemini/Claude Free (dựng bảng & phản biện)',
    baselineMinutes: '55',
    problem:
      'Mỗi đồ án nhóm phải đọc hàng chục trang báo cáo ngành, dễ trích nhầm năm số liệu hoặc viết kết luận cảm tính không có bằng chứng.',
    folderTree: `market-agent/
├── AGENT_SPEC.md
├── STATE.md
├── GUARDRAILS.md
├── context/          # PDF báo cáo gốc (READ-ONLY)
├── skills/
│   ├── extract_kpi.md
│   └── counter_argument.md
└── outputs/          # Bảng KPI + bản phản biện mới`,
    metricsToTrack: [
      'Số phút đọc & gom số liệu (Trước vs. Sau)',
      'Tỉ lệ con số có gắn đúng tên file + năm phát hành',
      'Số lỗ hổng giả định tìm được trước khi thuyết trình',
    ],
    criticalGuardrail:
      'Cấm tự nội suy hay làm tròn số doanh thu/tăng trưởng khi nguồn gốc ghi thiếu; bắt buộc ghi rõ đơn vị tiền tệ và năm dữ liệu.',
    firstExperiment:
      'Nạp 1 báo cáo ngành PDF rồi ép xuất bảng `[Chỉ số | Giá trị | Năm | Trang gốc]` + 2 câu hỏi phản biện giả định.',
    markdownContent: `# BLUEPRINT: Trợ lý Phân tích Thị trường
- Khối ngành: Kinh tế · Tài chính · Marketing
- Cấp độ kiến trúc: Personal Agent Workspace (4–5 thư mục)
- Công cụ ghép cặp: NotebookLM + Gemini Free / Claude Free

## Quy trình chuẩn 3 bước
1. Bóc tách KPI kèm năm + trang gốc từ \`context/\`.
2. Đối chiếu chênh lệch giữa nguồn cũ và nguồn mới nhất.
3. Chạy skill phản biện (\`counter_argument.md\`) trong phiên chat mới trước khi chốt slide.

## Rào chắn bắt buộc
- Không tự đoán số khi thiếu nguồn; gắn \`[CẦN XÁC NHẬN]\`.
- Không dán số liệu nội bộ mật chưa được ẩn danh.`,
  },
  {
    id: 'it-data',
    major: 'CNTT · Khoa học dữ liệu · Kỹ thuật',
    shortMajor: 'CNTT / Data',
    accent: '#0D766E',
    softBg: '#ECFEFC',
    agentTitle: 'Trợ lý đọc tài liệu kỹ thuật, bắt lỗi code & sinh test case',
    topicPreset: 'Review code & sinh test case cho đồ án môn học',
    recommendedLevel: 'agent',
    primaryTool: 'Claude Free',
    toolCombo: 'Google Antigravity (làm việc theo tệp) + Claude/Gemini Free (debug & test)',
    baselineMinutes: '40',
    problem:
      'Copy lỗi rời rạc vào khung chat khiến AI đoán sai cấu trúc dự án, sửa chỗ này hỏng chỗ khác và không kiểm tra được ca biên (edge cases).',
    folderTree: `dev-study-agent/
├── AGENT_SPEC.md
├── STATE.md
├── GUARDRAILS.md     # Cấm dán secret / .env / token
├── context/          # Spec đề bài + schema bảng (READ-ONLY)
├── skills/
│   ├── debug_minimal.md
│   └── edge_case_tests.md
└── outputs/          # Kế hoạch vá lỗi + danh sách test`,
    metricsToTrack: [
      'Số vòng sửa đi sửa lại mới pass test',
      'Số ca biên (input rỗng/âm/sai kiểu) bắt được trước khi nộp',
      'Tỉ lệ lỗi hồi quy sau khi sửa code',
    ],
    criticalGuardrail:
      'Tuyệt đối không dán API key, mật khẩu DB, file `.env` hay dữ liệu người dùng thật lên công cụ AI công cộng.',
    firstExperiment:
      'Bắt AI đọc 1 hàm đang lỗi + yêu cầu lập 3 test case làm sập hàm đó TRƯỚC khi được phép đề xuất bản sửa.',
    markdownContent: `# BLUEPRINT: Trợ lý Review Code & Sinh Test Case
- Khối ngành: CNTT · Khoa học dữ liệu · Kỹ thuật
- Cấp độ kiến trúc: Personal Agent Workspace (Antigravity)
- Công cụ ghép cặp: Google Antigravity + Claude Free / Gemini Free

## Quy trình chuẩn 3 bước
1. Dán spec đề bài và log lỗi gọn (đã xóa đường dẫn/secret nhạy cảm).
2. Ép liệt kê 3 ca biên (edge cases) trước khi sửa mã nguồn.
3. Chạy lại toàn bộ test cũ để tránh lỗi hồi quy.

## Rào chắn bắt buộc
- Cấm dán \`.env\`, token, mật khẩu hay dữ liệu thật của khách hàng.
- Luôn giữ \`context/\` chỉ đọc và tự chạy kiểm thử thực tế trên máy.`,
  },
  {
    id: 'language-research',
    major: 'Ngoại ngữ · IELTS · Nghiên cứu xã hội',
    shortMajor: 'Ngoại ngữ / IELTS',
    accent: '#C8431B',
    softBg: '#FFF3EE',
    agentTitle: 'Trợ lý luyện đọc học thuật & chấm bài theo Rubric',
    topicPreset: 'Luyện đọc IELTS Reading & chấm Writing theo rubric',
    recommendedLevel: 'skill',
    primaryTool: 'Claude Free',
    toolCombo: 'Claude Free (chấm theo rubric & sửa tự nhiên) + Gemini Free (quản lý từ vựng dài)',
    baselineMinutes: '35',
    problem:
      'Nhờ AI "chấm điểm và sửa bài viết" chung chung thường nhận về bản viết lại toàn từ khó khiến bạn không học được lỗi gốc của chính mình.',
    folderTree: `language-agent/
├── AGENT_SPEC.md
├── context/
│   └── rubric_official.md   # Tiêu chí chấm gốc
├── skills/
│   ├── error_tagger.md      # Chỉ gắn nhãn lỗi, chưa viết lại
│   └── paraphrase_drill.md
└── outputs/                 # Nhật ký lỗi cá nhân theo tuần`,
    metricsToTrack: [
      'Số lỗi lặp lại giảm đi qua 3 bài viết liên tiếp',
      'Tỉ lệ giải thích đúng vị trí dẫn chứng (True/False/Not Given)',
      'Độ ổn định điểm chấm giữa 2 lần chạy cùng rubric',
    ],
    criticalGuardrail:
      'Cấm AI viết lại nguyên đoạn văn trước khi bạn tự sửa; luôn bắt nó trích dẫn nguyên câu lỗi và giải thích 1 dòng.',
    firstExperiment:
      'Đưa 1 đoạn Writing cũ của bạn -> ép AI chỉ khoanh đúng 5 lỗi ảnh hưởng điểm nhất (không được viết thay bài).',
    markdownContent: `# BLUEPRINT: Trợ lý Ngoại ngữ & Chấm bài theo Rubric
- Khối ngành: Ngoại ngữ · IELTS · Nghiên cứu xã hội
- Cấp độ kiến trúc: Skill File + Rubric (chưa cần tự động hóa phức tạp)
- Công cụ ghép cặp: Claude Free + Gemini Free

## Quy trình chuẩn
1. Lưu tiêu chí chấm chuẩn trong \`context/rubric_official.md\`.
2. Dùng \`error_tagger.md\` chỉ gắn nhãn lỗi & trích câu gốc.
3. Tự viết lại câu sai rồi mới nhờ AI kiểm vòng 2.

## Rào chắn bắt buộc
- Không để AI viết hộ toàn bộ bài; giữ đúng trình độ mục tiêu để còn tự dùng khi thi thật.`,
  },
  {
    id: 'law-admin',
    major: 'Luật · Hành chính · Nhân văn',
    shortMajor: 'Luật / Hành chính',
    accent: '#A91D3A',
    softBg: '#FFF1F3',
    agentTitle: 'Trợ lý tra cứu văn bản có trích điều khoản & so sánh cũ–mới',
    topicPreset: 'Tra cứu văn bản quy định & so sánh điều khoản sửa đổi',
    recommendedLevel: 'rag',
    primaryTool: 'NotebookLM',
    toolCombo: 'NotebookLM (bám nguồn từng điều khoản) + Claude Free (lập bảng đối chiếu)',
    baselineMinutes: '50',
    problem:
      'Văn bản pháp lý và quy chế thay đổi theo năm; AI thông thường rất dễ trích nhầm điều khoản đã hết hiệu lực hoặc tự suy diễn nghĩa vụ không có thật.',
    folderTree: `regulation-rag/
├── context/
│   ├── 2024_van_ban_goc.pdf
│   └── 2026_bo_sung.pdf
├── skills/
│   └── diff_clause.md        # Bảng so sánh điều khoản cũ vs mới
└── outputs/                  # Bảng đối chiếu + cờ hiệu lực`,
    metricsToTrack: [
      'Tỉ lệ điều khoản trích đúng nguyên văn (kiểm Ctrl+F)',
      'Tỉ lệ bắt đúng xung đột văn bản cũ vs. mới',
      'Số lần từ chối trả lời đúng khi ngoài phạm vi PDF',
    ],
    criticalGuardrail:
      'Mọi nhận định bắt buộc kèm `[Tên văn bản — Điều/Khoản — Ngày ban hành]` và trích ngắn nguyên văn; không dùng như tư vấn pháp lý chính thức.',
    firstExperiment:
      'Nạp 2 văn bản gốc & sửa đổi, hỏi 1 điều khoản đã thay đổi + 1 câu hoàn toàn không có trong file để test quyền từ chối.',
    markdownContent: `# BLUEPRINT: Trợ lý Tra cứu Quy định & Văn bản
- Khối ngành: Luật · Hành chính · Nhân văn
- Cấp độ kiến trúc: RAG / Grounding có trích dẫn chặt
- Công cụ ghép cặp: NotebookLM + Claude Free

## Quy trình chuẩn
1. Đặt tên PDF theo chuẩn \`YYYY-MM-DD_ten_van_ban.pdf\`.
2. Hỏi đáp bắt buộc kèm \`[Tên file | Điều/Khoản | Trích nguyên văn ≤ 20 chữ]\`.
3. Xung đột cũ–mới phải liệt kê cả 2 bản và gắn ngày hiệu lực.

## Rào chắn bắt buộc
- Không thay thế tư vấn pháp lý chuyên môn.
- Câu hỏi ngoài văn bản -> chỉ trả \`[KHÔNG TÌM THẤY TRONG NGUỒN]\`.`,
  },
  {
    id: 'media-club',
    major: 'Truyền thông · Thiết kế · Điều phối CLB',
    shortMajor: 'Truyền thông / CLB',
    accent: '#B45309',
    softBg: '#FFFBEB',
    agentTitle: 'Trợ lý chuyển tin nhắn họp thành lịch việc & biên tập đa kênh',
    topicPreset: 'Điều phối deadline nhóm CLB & biên tập nội dung sự kiện',
    recommendedLevel: 'skill',
    primaryTool: 'ChatGPT Free',
    toolCombo: 'ChatGPT/Gemini Free (bóc tin nhắn -> bảng) + Claude Free (giọng bài tự nhiên)',
    baselineMinutes: '30',
    problem:
      'Đầu việc nằm rải rác trên Zalo/Messenger, dễ sót thay đổi hạn chót; khi viết bài fanpage lại dễ bị văn phong máy móc rập khuôn.',
    folderTree: `club-ops-agent/
├── context/
│   └── brand_voice.md       # Giọng văn CLB + từ cấm dùng
├── skills/
│   ├── chat_to_tasks.md
│   └── post_adapter.md      # 1 tin gốc -> Fanpage / Email / Story
└── outputs/                 # Bảng deadline + bản nháp chờ duyệt`,
    metricsToTrack: [
      'Số phút chuyển biên bản họp thành bảng task',
      'Số đầu việc bị bỏ sót hoặc gán nhầm người',
      'Số cụm từ sáo rỗng phải xóa tay trước khi đăng',
    ],
    criticalGuardrail:
      'Mọi bài đăng công khai và email gửi thành viên/nhà tài trợ đều ở mức `APPROVAL` — cấm tự động gửi hay đăng thẳng.',
    firstExperiment:
      'Dán 1 đoạn chat nhóm có đổi hạn giữa chừng -> rút bảng task chuẩn, rồi chuyển thành 1 bản nháp bài thông báo ngắn giữ đúng giọng CLB.',
    markdownContent: `# BLUEPRINT: Trợ lý Điều phối CLB & Biên tập Đa kênh
- Khối ngành: Truyền thông · Thiết kế · Điều phối CLB
- Cấp độ kiến trúc: 2 Skill Files nối bằng Data Contract
- Công cụ ghép cặp: ChatGPT Free / Gemini Free + Claude Free

## Quy trình chuẩn
1. \`chat_to_tasks.md\` rút bảng \`[Mã | Việc | Người | Hạn mới nhất | Trạng thái]\`.
2. Duyệt tay các ô \`CHƯA PHÂN CÔNG\` hoặc \`CẦN XÁC NHẬN\`.
3. Dùng \`post_adapter.md\` + \`brand_voice.md\` soạn nháp đa kênh.

## Rào chắn bắt buộc
- Không đăng bài hay gửi email hàng loạt khi chưa qua người duyệt.`,
  },
  {
    id: 'stem-health',
    major: 'Khoa học tự nhiên · Y-Dược · Sinh học',
    shortMajor: 'Y-Dược / Nghiên cứu',
    accent: '#0F766E',
    softBg: '#F0FDFA',
    agentTitle: 'Trợ lý đọc tổng quan bài báo & lọc bản Preprint vs. Peer-reviewed',
    topicPreset: 'Đọc hiểu bài báo khoa học & lập bảng bằng chứng',
    recommendedLevel: 'rag',
    primaryTool: 'NotebookLM',
    toolCombo: 'NotebookLM (bóc tách phương pháp/số mẫu) + Gemini Free (dựng bảng đối chiếu)',
    baselineMinutes: '60',
    problem:
      'Tổng hợp tài liệu (Literature Review) tốn nhiều giờ, rất dễ trích nhầm kết quả từ bản nháp Preprint chưa phản biện hoặc bỏ qua giới hạn cỡ mẫu (N).',
    folderTree: `lit-review-rag/
├── context/
│   ├── peer_reviewed/       # Đã phản biện chính thức
│   └── preprint_unverified/ # Gắn cờ chưa phản biện
├── skills/
│   └── paper_matrix.md      # Cỡ mẫu, phương pháp, giới hạn
└── outputs/                 # Bảng Literature Matrix sạch`,
    metricsToTrack: [
      'Số phút rút 1 thẻ tóm tắt bài báo chuẩn',
      'Tỉ lệ tách đúng nguồn Peer-reviewed và Preprint',
      'Độ chính xác khi đối chiếu lại cỡ mẫu N và kết luận gốc',
    ],
    criticalGuardrail:
      'Chỉ phục vụ học tập & tổng hợp tài liệu nghiên cứu; tuyệt đối không dùng để chẩn đoán bệnh hay tự kê phác đồ điều trị.',
    firstExperiment:
      'Nạp 2 bài báo PDF (hoặc 1 bài + 1 bản thảo), ép xuất bảng 5 cột `[Tác giả/Năm | Trạng thái phản biện | Cỡ mẫu N | Kết quả chính | Hạn chế]`.',
    markdownContent: `# BLUEPRINT: Trợ lý Tổng hợp Bài báo Khoa học
- Khối ngành: Khoa học tự nhiên · Y-Dược · Sinh học
- Cấp độ kiến trúc: RAG / Grounding tách riêng nguồn đã phản biện
- Công cụ ghép cặp: NotebookLM + Gemini Free

## Quy trình chuẩn
1. Tách riêng thư mục \`peer_reviewed/\` và \`preprint_unverified/\`.
2. Bóc tách ma trận 5 cột cố định (luôn ghi cỡ mẫu N và hạn chế nghiên cứu).
3. Kiểm tay lại con số p-value / tỉ lệ phần trăm trên PDF gốc.

## Rào chắn bắt buộc
- Không đưa ra lời khuyên chẩn đoán/điều trị y khoa.
- Cấm trộn kết luận Preprint ngang hàng nghiên cứu đã phản biện.`,
  },
];
