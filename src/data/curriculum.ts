import { LABS_PART_1 } from './labs_part1';
import { LABS_PART_2 } from './labs_part2';
import { LABS_PART_3 } from './labs_part3';
import type { LabDefinition, PacingWeek, RubricCriterion, UpgradeItem } from '../types/curriculum';

export const ALL_LABS: LabDefinition[] = [...LABS_PART_1, ...LABS_PART_2, ...LABS_PART_3];

export const ALL_LAB_IDS: string[] = ALL_LABS.map((l) => l.id);

export function getLabById(id: string): LabDefinition | undefined {
  return ALL_LABS.find((l) => l.id === id);
}

export const FREE_TOOLS = [
  'Gemini Free',
  'ChatGPT Free',
  'Claude Free',
  'NotebookLM',
  'Google Antigravity',
];

export const STARTER_TOPICS = [
  'ôn thi Kinh tế vi mô',
  'luyện đọc IELTS Reading',
  'quản lý đồ án nhóm',
  'đọc hiểu bài báo khoa học',
];

export const UPGRADE_ITEMS: UpgradeItem[] = [
  {
    area: 'Tách hẳn Lab 03 và đổi mới Lab 05 (hết trùng lặp)',
    original: 'Lab 03 (Plugins/Tools) và Lab 05 (Workspace Connectors) na ná nhau: đều nói về bật kết nối lấy dữ liệu thật.',
    upgraded: 'Gộp tư duy Read-only / Least Privilege gọn vào Lab 03. Đổi hẳn Lab 05 thành Context Engineering & Data Cleaning (dọn rác, lọc bản cũ, đóng gói Context Card sạch) kèm phòng lab Context Signal & Token.',
    impact: 'Mỗi bài giải đúng 1 nút thắt riêng biệt, nối liền mạch Lab 04 (RAG) -> Lab 05 (Dọn dữ liệu) -> Lab 06 (Multi-Skill).',
  },
  {
    area: 'Thương hiệu & ngôn ngữ giảng dạy tự nhiên',
    original: 'Tên gọi còn chung chung, nhiều tiêu đề nghe cứng như bản dịch máy.',
    upgraded: 'Thương hiệu mới "Xưởng Agent" với bảng màu giấy in risograph ấm (#FAF9F6), dấu triện XA, giọng hướng dẫn gần gũi kiểu mentor kèm "Mẹo thực chiến" và "Lỗi hay gặp" ở cả 13 bài.',
    impact: 'Sinh viên đọc dễ chịu, vào thẳng việc ngay mà không thấy nặng nề.',
  },
  {
    area: 'Sợi chỉ đỏ dự án & nút chọn nhanh chủ đề',
    original: 'Mỗi lab phải tự gõ lại đề tài riêng lẻ và sinh viên dễ bí ý tưởng ở ô trống.',
    upgraded: 'Đặt 1 lần trên Bản đồ (có sẵn 4 gợi ý chọn nhanh); chủ đề tự điền thẳng vào toàn bộ prompt mẫu A vs. B và phiếu ghi chú của cả 13 bài.',
    impact: 'Giảm 80% thao tác lặp, giữ trọn một dự án xuyên suốt học kỳ.',
  },
  {
    area: 'Thanh nhảy nhanh 13 bài & tiện ích xuất nộp bài',
    original: 'Muốn xem lại bài cũ phải quay ngược về trang Bản đồ, đổi máy tính phòng lab là mất sạch tiến độ.',
    upgraded: 'Thêm thanh nhảy nhanh 01–13 ngay trong trang bài học, nút chép bảng ROI Markdown ở Lab 12 sang Lab 13 và xuất/nhập JSON sao lưu.',
    impact: 'Tiện cho cả học trên lớp lẫn tự ôn tập tại nhà.',
  },
  {
    area: 'Nâng độ khó tăng dần LV 1 -> LV 5 & xóa bài rập khuôn',
    original: 'Nhiều bài lặp lại ví dụ quen (lịch ôn thi 7 ngày, họp nhóm), còn dễ và chưa thử thách xử lý lỗi thật.',
    upgraded: 'Bổ sung thang độ khó 5 cấp rõ rệt (Cơ bản -> Trung cấp -> Thực chiến -> Nâng cao -> Chuyên sâu) và 13 "Đề bài thực chiến" khác hẳn nhau: tài liệu mâu thuẫn, Indirect Prompt Injection ẩn, ngân sách ngữ cảnh, STATE.md nhớ xuyên phiên, bộ kiểm thử hồi quy và Cold-Start Stranger Test.',
    impact: 'Sinh viên không thể chỉ copy-paste prompt mẫu để qua bài — phải giải quyết bài toán bẩn ngoài đời thật.',
  },
  {
    area: 'Nâng cấp các phòng mô phỏng tương tác',
    original: 'Một vài widget chỉ hiển thị tĩnh 1 ví dụ, chưa có phản hồi tiến trình.',
    upgraded: 'Lab 01 có 3 tình huống mẫu; Lab 04 đếm câu bẫy đã thử; Lab 05 là Context Signal & Token Lab mới tinh; Lab 12 chép thẳng bảng Markdown; Lab 13 có thẻ nhịp Demo 3 phút.',
    impact: 'Học sinh thử tay xong hiểu ngay bản chất trước khi mở công cụ AI bên ngoài.',
  },
];

export const PACING_PLAN: PacingWeek[] = [
  { week: 'Tuần 1', labId: 'lab01', phase: 1, focus: 'Structured Prompting (R-T-C-O)', deliverable: 'Bảng đối chiếu A/B đầu tiên', inClassMinutes: '45p' },
  { week: 'Tuần 2', labId: 'lab02', phase: 1, focus: 'Đóng gói Skill & Locked Schema', deliverable: 'Tệp SKILL.md chạy 3 mẫu thô', inClassMinutes: '50p' },
  { week: 'Tuần 3', labId: 'lab03', phase: 1, focus: 'Tool Calling & Least Privilege (Read-only)', deliverable: 'Bằng chứng bắt ảo giác + check quyền', inClassMinutes: '50p' },
  { week: 'Tuần 4', labId: 'lab04', phase: 2, focus: 'RAG, Abstention & Chốt đề tài', deliverable: 'Khóa chủ đề + Baseline Metric', inClassMinutes: '60p' },
  { week: 'Tuần 5', labId: 'lab05', phase: 2, focus: 'Context Engineering & Data Cleaning (MỚI)', deliverable: 'Context Card sạch [Nguồn | Ngày]', inClassMinutes: '50p' },
  { week: 'Tuần 6', labId: 'lab06', phase: 2, focus: 'Multi-Skill + Data Contract', deliverable: 'Chuỗi Extractor-Analyzer-Writer', inClassMinutes: '50p' },
  { week: 'Tuần 7', labId: 'lab07', phase: 3, focus: 'Workspace trên Google Antigravity', deliverable: 'Cây thư mục + AGENT_SPEC.md', inClassMinutes: '60p' },
  { week: 'Tuần 8', labId: 'lab08', phase: 3, focus: 'Bộ định tuyến ROUTER_RULES.md', deliverable: '4 nhánh phân luồng + Điểm 4/4', inClassMinutes: '45p' },
  { week: 'Tuần 9', labId: 'lab09', phase: 3, focus: 'Workflow khép kín 4 bước', deliverable: 'Kịch bản Trigger -> Action', inClassMinutes: '55p' },
  { week: 'Tuần 10', labId: 'lab10', phase: 4, focus: 'Critic Loop & Graceful Fallback', deliverable: 'Nhật ký Draft V1 -> Final V2', inClassMinutes: '45p' },
  { week: 'Tuần 11', labId: 'lab11', phase: 4, focus: 'Guardrails, HITL & <data>', deliverable: 'GUARDRAILS.md chặn Injection', inClassMinutes: '45p' },
  { week: 'Tuần 12', labId: 'lab12', phase: 4, focus: 'Benchmark 5 Test Cases & ROI', deliverable: 'Bảng đo Before/After + 1 cải tiến', inClassMinutes: '55p' },
  { week: 'Tuần 13', labId: 'lab13', phase: 4, focus: 'Đóng gói & Live Demo 3 phút', deliverable: 'README.md + Báo cáo 65/65', inClassMinutes: '60p' },
];

export const RUBRIC_CRITERIA: RubricCriterion[] = [
  {
    criterion: 'Kiến trúc & Độ sạch dữ liệu',
    weight: '25%',
    description: 'Thư mục rõ ràng, Context Card sạch gắn ngày cập nhật, không trộn bản nháp cũ hay thông tin riêng tư.',
    passThreshold: 'Người chấm đọc README.md hiểu ngay dự án trong dưới 60 giây.',
  },
  {
    criterion: 'Grounding & Routing chuẩn',
    weight: '20%',
    description: 'Có trích dẫn nguồn rõ ràng, biết từ chối khi ngoài tài liệu (Abstention) và phân luồng đúng 4 nhánh.',
    passThreshold: 'Không tự bịa trong câu hỏi bẫy Out-of-Doc.',
  },
  {
    criterion: 'An toàn & Human-in-the-Loop',
    weight: '20%',
    description: 'Chỉ cấp quyền Đọc (Read-only), dừng ở bản nháp chờ duyệt và bọc thẻ <data> chống Prompt Injection.',
    passThreshold: 'Chặn được ít nhất 1 kịch bản gài lệnh giả.',
  },
  {
    criterion: 'Bằng chứng định lượng (Benchmark)',
    weight: '20%',
    description: 'Đủ 5 Test Case thực tế (đã cộng phút Review), bảng tiết kiệm thời gian và 1 vòng tối ưu rõ.',
    passThreshold: 'Số liệu logic, khớp đúng mốc Baseline từ Lab 04.',
  },
  {
    criterion: 'Live Demo 3 phút & Oral Audit',
    weight: '15%',
    description: 'Trình bày mạch lạc tròn 3 phút, chạy demo sống và nói thẳng giới hạn hiện tại.',
    passThreshold: 'Trả lời gọn gàng ≥ 3/5 câu vấn đáp dưới 30 giây/câu.',
  },
];

export const TOOL_MATRIX = [
  {
    tool: 'ChatGPT Free',
    strength: 'Soạn thảo nhanh, chạy Prompt/Skill cơ bản, Web Search giới hạn.',
    bestFor: 'Lab 01, 02, 03, 06, 10',
    limit: 'Giới hạn lượt gửi file và công cụ nâng cao mỗi ngày.',
  },
  {
    tool: 'Claude Free',
    strength: 'Tuân thủ bảng Markdown/JSON cực sạch, đọc hiểu và lọc Context dài tốt.',
    bestFor: 'Lab 01, 02, 05, 06, 08, 10, 11',
    limit: 'Giới hạn số tin nhắn theo khung giờ cao điểm.',
  },
  {
    tool: 'Gemini Free',
    strength: 'Kết nối sẵn Workspace (@Gmail, @Drive, @Calendar) và tạo Gem tái sử dụng.',
    bestFor: 'Lab 02, 03, 08, 12',
    limit: 'Nên kiểm tra kỹ chế độ chỉ đọc khi bật tiện ích mở rộng.',
  },
  {
    tool: 'NotebookLM',
    strength: 'Trích dẫn thẳng tới từng trang PDF bài giảng, ít bịa nhất khi hỏi tài liệu.',
    bestFor: 'Lab 04, 05, 08, 12',
    limit: 'Không thay thế được chuỗi quy trình nhiều bước.',
  },
  {
    tool: 'Google Antigravity',
    strength: 'Quản lý trọn vẹn thư mục dự án (AGENT_SPEC, skills/, context/, outputs/).',
    bestFor: 'Lab 07, 08, 09, 11, 13',
    limit: 'Cần giữ tên file gọn không dấu và sao lưu định kỳ.',
  },
];
