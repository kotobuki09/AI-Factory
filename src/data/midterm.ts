export type MidtermDomainId = 'study' | 'work' | 'life';

export interface MidtermDomain {
  id: MidtermDomainId;
  label: string;
  accent: string;
  softBg: string;
  tagline: string;
  examples: string[];
  goodKpi: string;
  invalidExample: string;
}

export interface MidtermRequirement {
  code: string;
  title: string;
  summary: string;
  evidenceRequired: string;
  linkedLabs: string[];
}

export interface MidtermValueDimension {
  title: string;
  badClaim: string;
  goodProof: string;
  howToMeasure: string;
}

export interface MidtermOwnershipProof {
  number: string;
  title: string;
  whatToShow: string;
  whyItMatters: string;
}

export interface MidtermDeliverable {
  file: string;
  required: boolean;
  purpose: string;
  passCheck: string;
}

export interface MidtermDemoSlot {
  timeRange: string;
  phase: string;
  action: string;
  focus: string;
}

export interface MidtermRubricCriterion {
  id: string;
  title: string;
  maxPoints: number;
  weightLabel: string;
  belowDesc: string;
  passDesc: string;
  excellentDesc: string;
  inspectorNote: string;
}

export interface MidtermVivaQuestion {
  code: string;
  question: string;
  checksFor: string;
  goodSignal: string;
}

export const MIDTERM_META = {
  code: 'BIG PROJECT · GIỮA KỲ',
  title: 'Dự án Giữa kỳ: Xây dựng Personal AI Agent có bằng chứng giá trị thật',
  subtitle:
    'Tự chọn một bài toán thật trong học tập, công việc hoặc đời sống — thiết kế, kiểm chứng bằng số liệu trên 5 tình huống thực tế và bảo vệ trực tiếp trước giảng viên trong 4 phút.',
  format: 'Cá nhân (hoặc nhóm tối đa 2 người nếu phạm vi gấp đôi)',
  duration: '2–3 tuần thực hiện · Live Demo 4 phút + Vấn đáp 2 phút',
  totalPoints: 100,
  coreQuestion:
    'Nếu ngày mai bạn đưa Agent này cho một người lạ dùng trên dữ liệu mới, liệu nó có tiết kiệm thời gian thật, làm đúng thật và an toàn thật — hay chỉ là một khung chat viết dài?',
};

export const MIDTERM_DOMAINS: MidtermDomain[] = [
  {
    id: 'study',
    label: 'Học tập & Nghiên cứu',
    accent: '#1E40AF',
    softBg: '#EFF6FF',
    tagline: 'Giải quyết điểm nghẽn ôn thi, đọc tài liệu, làm đồ án hoặc ngoại ngữ.',
    examples: [
      'Trợ lý tổng hợp báo cáo PDF môn học có trích trang gốc & tự phản biện giả định.',
      'Trợ lý chấm nháp IELTS Writing theo rubric (chỉ khoanh lỗi, không viết thay bài).',
      'Trợ lý đọc tổng quan bài báo khoa học, tách rõ nguồn Peer-reviewed và Preprint.',
    ],
    goodKpi: 'Số phút gom & đọc tài liệu giảm, tỉ lệ trích dẫn đúng Ctrl+F, điểm bài thử cải thiện.',
    invalidExample: 'Chỉ tạo 1 prompt "Tóm tắt chương này giúp tôi cho dễ hiểu" rồi chụp ảnh màn hình.',
  },
  {
    id: 'work',
    label: 'Công việc & Dự án nhóm',
    accent: '#0D766E',
    softBg: '#ECFEFC',
    tagline: 'Xử lý đầu việc lặp lại ở CLB, thực tập, freelance hoặc đồ án nhiều thành viên.',
    examples: [
      'Trợ lý chuyển biên bản họp/tin nhắn Zalo lộn xộn thành bảng task có hạn chót mới nhất.',
      'Trợ lý review code/báo cáo kỹ thuật: bắt 3 ca biên (edge cases) trước khi đề xuất sửa.',
      'Trợ lý soạn email & phản hồi khách hàng theo Brand Voice kèm cổng duyệt trước khi gửi.',
    ],
    goodKpi: 'Thời gian chuyển giao giảm, 0 đầu việc sót người phụ trách, số vòng chỉnh sửa tay (First-Pass Yield).',
    invalidExample: 'Copy nội dung chat rời rạc vào AI rồi đăng thẳng bài viết chưa có bước duyệt/kiểm lỗi.',
  },
  {
    id: 'life',
    label: 'Đời sống & Quản lý cá nhân',
    accent: '#B45309',
    softBg: '#FFFBEB',
    tagline: 'Tối ưu việc hằng tuần: chi tiêu, lịch học–làm, dinh dưỡng, du lịch hoặc hồ sơ xin học bổng.',
    examples: [
      'Trợ lý lọc tin tuyển dụng/học bổng, chấm mức độ phù hợp theo CV thật (chỉ đọc, không tự nộp).',
      'Trợ lý lập kế hoạch tuần/lịch ôn thi cân đối giờ đi làm thêm và tự điều chỉnh khi phát sinh việc gấp.',
      'Trợ lý phân tích sao kê chi tiêu cá nhân (đã ẩn thông tin nhạy cảm) & cảnh báo vượt ngân sách.',
    ],
    goodKpi: 'Thời gian lập kế hoạch giảm, số lần bỏ sót hạn nộp/lịch trùng, khả năng thích ứng khi đổi dữ liệu.',
    invalidExample: 'Một checklist tĩnh không nhận đầu vào động hoặc để AI tự tư vấn y tế/tài chính mạo hiểm.',
  },
];

export const MIDTERM_REQUIREMENTS: MidtermRequirement[] = [
  {
    code: 'R1',
    title: 'Bài toán thật & Mốc đo ban đầu (Baseline)',
    summary:
      'Phải xuất phát từ một công việc bạn thật sự làm ít nhất 1 lần/tuần (hoặc lặp lại theo từng kỳ/dự án). Ghi rõ trước khi có Agent bạn mất bao nhiêu phút và hay gặp lỗi gì.',
    evidenceRequired: '1 đoạn mô tả vấn đề + con số Baseline thật (phút/lần, số lỗi cũ).',
    linkedLabs: ['lab01', 'lab12'],
  },
  {
    code: 'R2',
    title: 'Chọn đúng kiến trúc (Không làm thừa)',
    summary:
      'Giải thích rõ vì sao bài toán của bạn dùng Skill File, RAG/NotebookLM hay Full Agent Workspace — không nhồi mọi thứ vào 1 prompt khổng lồ, cũng không dựng hệ thống rườm rà không cần thiết.',
    evidenceRequired: 'Sơ đồ thư mục dự án sạch + 3 dòng lý giải kiến trúc.',
    linkedLabs: ['lab02', 'lab06', 'lab07'],
  },
  {
    code: 'R3',
    title: 'Đầu ra có khuôn mẫu & Biết dùng nguồn sạch',
    summary:
      'Agent phải nhận dữ liệu đầu vào thực tế (có nhiễu/lộn xộn) và trả về đầu ra khóa cứng (bảng/JSON/Markdown chuẩn) bám đúng tài liệu trong `context/`, tuyệt đối biết nói "Không có thông tin" khi thiếu nguồn.',
    evidenceRequired: 'Ít nhất 1 tệp `context/` chỉ đọc + 1 tệp đầu ra mẫu đúng khuôn.',
    linkedLabs: ['lab04', 'lab05', 'lab08'],
  },
  {
    code: 'R4',
    title: 'Rào chắn an toàn & Quyền duyệt con người',
    summary:
      'Liệt kê rõ hành động nào Agent được tự làm (`AUTO`), hành động nào phải hỏi người duyệt (`APPROVAL`) và hành động nào bị cấm (`BLOCK`), kèm 1 bài thử chống dữ liệu lỗi hoặc gài lệnh ẩn.',
    evidenceRequired: 'Tệp `GUARDRAILS.md` + 1 ví dụ Agent từ chối/dừng đúng lúc.',
    linkedLabs: ['lab03', 'lab10', 'lab11'],
  },
  {
    code: 'R5',
    title: 'Bằng chứng thực nghiệm trên 5 ca thật',
    summary:
      'Chạy thử ít nhất 5 đầu vào khác nhau (gồm cả ca bình thường, ca dài/nhiễu, ca thiếu dữ liệu và ca bẫy/xung đột). So sánh trực tiếp Trước (thủ công hoặc prompt thô) vs. Sau (Agent của bạn).',
    evidenceRequired: 'Bảng `BENCHMARK_5CASES.md` có số phút, lỗi bắt được và tỉ lệ đạt.',
    linkedLabs: ['lab09', 'lab12'],
  },
];

export const MIDTERM_VALUE_DIMENSIONS: MidtermValueDimension[] = [
  {
    title: 'Tiết kiệm thời gian thật',
    badClaim: '"Con Agent của em giúp làm nhanh hơn nhiều và rất tiện."',
    goodProof: '"Tự làm thủ công 45 phút/lần -> dùng Agent + kiểm tay còn 14 phút (giảm 69%, dư ~7.7 giờ/học kỳ)."',
    howToMeasure: 'Bấm giờ thật cả thời gian chuẩn bị đầu vào lẫn thời gian đọc/sửa đầu ra.',
  },
  {
    title: 'Độ chính xác & Giảm sai sót',
    badClaim: '"Câu trả lời rất hay, đầy đủ và chuyên nghiệp."',
    goodProof: '"Trên 5 ca test: 100% số liệu gắn đúng tên file + trang; 1/1 ca thiếu thông tin trả đúng [KHÔNG TÌM THẤY]."',
    howToMeasure: 'Kiểm đối chiếu trực tiếp (Ctrl+F) với tài liệu gốc và đếm số lỗi bịa.',
  },
  {
    title: 'Tỉ lệ dùng được ngay (First-Pass Yield)',
    badClaim: '"Em thấy kết quả dùng ổn."',
    goodProof: '"4/5 ca dùng được ngay sau 1 lượt chạy; 1/5 ca cần chỉnh 2 chỗ diễn đạt — không hỏng cấu trúc bảng."',
    howToMeasure: 'Đếm số ca đạt yêu cầu ngay lần đầu mà không phải gõ lại prompt sửa.',
  },
  {
    title: 'Tính ổn định & Tái sử dụng',
    badClaim: '"Lúc em chạy thử ở nhà thì nó ra đẹp lắm."',
    goodProof: '"Đưa cho 1 bạn khác chưa đọc hướng dẫn vẫn chạy xong trong < 3 phút bằng đúng README 1 trang."',
    howToMeasure: 'Thử nghiệm bàn giao lạnh (Cold-Start) trên phiên chat mới hoặc nhờ bạn test.',
  },
];

export const MIDTERM_OWNERSHIP_PROOFS: MidtermOwnershipProof[] = [
  {
    number: '01',
    title: 'Lịch sử tiến hóa v1 → v2 → v3',
    whatToShow: 'Lưu lại tối thiểu 2 lần sửa lớn (ví dụ: bản `v1` bị lỗi gì -> sửa quy tắc nào ở `v2` -> thêm rào chắn gì ở `v3`).',
    whyItMatters: 'Sản phẩm copy sẵn từ mạng thường chỉ có 1 bản cuối bóng bẩy, không có vết sửa lỗi thật.',
  },
  {
    number: '02',
    title: 'Nhật ký Build Log có bối cảnh & thời gian',
    whatToShow: 'Ghi ngắn theo từng buổi làm: ngày, mục tiêu, thử nghiệm hỏng nào đã gặp và quyết định thay đổi của chính bạn.',
    whyItMatters: 'Chứng minh quá trình tư duy từng bước thay vì để AI tự sinh báo cáo trong 5 phút.',
  },
  {
    number: '03',
    title: '1 ca thất bại thật & cách vá',
    whatToShow: 'Đưa ra ít nhất 1 đầu ra sai/bịa/vỡ định dạng mà Agent của bạn từng tạo ra, kèm nguyên nhân và luật đã thêm để chặn lặp lại.',
    whyItMatters: 'Người tự tay xây luôn nhớ rõ điểm yếu của hệ thống mình làm ra.',
  },
  {
    number: '04',
    title: 'Chạy Live với dữ liệu mới ngay tại chỗ',
    whatToShow: 'Khi chấm, giảng viên đưa 1 đầu vào ngắn chưa từng có trong bài làm. Agent phải chạy trực tiếp trên phiên mới (không mở ảnh chụp sẵn).',
    whyItMatters: 'Xác thực 100% tính năng hoạt động thật và không bị "đóng kịch" bằng screenshot.',
  },
  {
    number: '05',
    title: 'Giải thích đánh đổi thiết kế khi vấn đáp',
    whatToShow: 'Trả lời được tại sao bạn chọn công cụ này thay vì công cụ khác, tại sao lại tách file như vậy và giới hạn lớn nhất hiện tại là gì.',
    whyItMatters: 'Phân biệt rõ người hiểu hệ thống với người chỉ học thuộc câu chữ.',
  },
];

export const MIDTERM_FOLDER_TREE = `midterm-agent-[mssv-ho-ten]/
├── README.md              # 1 trang: bài toán, cách chạy < 3 phút, giới hạn
├── AGENT_SPEC.md          # Kiến trúc, vai trò, luồng xử lý
├── BUILD_LOG.md           # Nhật ký tiến hóa v1 -> v2 -> v3 + ca lỗi thật
├── GUARDRAILS.md          # Phân quyền AUTO / APPROVAL / BLOCK + chống bẫy
├── BENCHMARK_5CASES.md    # Bảng đo 5 ca thật (Trước vs. Sau)
├── context/               # Dữ liệu gốc chỉ đọc (đã ẩn thông tin mật)
├── skills/                # Các tệp quy tắc/skill rời (Markdown)
└── outputs/               # Kết quả chạy thật cho 5 ca kiểm thử`;

export const MIDTERM_DELIVERABLES: MidtermDeliverable[] = [
  {
    file: 'README.md (1 trang)',
    required: true,
    purpose: 'Tóm tắt vấn đề, đối tượng dùng, kiến trúc đã chọn, cách chạy nhanh và giới hạn biết trước.',
    passCheck: 'Người lạ đọc xong tự chạy được trong dưới 3 phút.',
  },
  {
    file: 'BUILD_LOG.md',
    required: true,
    purpose: 'Bằng chứng làm trực tiếp: các mốc v1 → v2 → v3, 1 ca lỗi thật từng gặp và cách vá.',
    passCheck: 'Có ít nhất 3 mục ghi ngày + 1 quyết định sửa lỗi cụ thể.',
  },
  {
    file: 'BENCHMARK_5CASES.md',
    required: true,
    purpose: 'Bảng chứng minh giá trị trên 5 đầu vào (bình thường, nhiễu, thiếu dữ liệu, mâu thuẫn, bẫy).',
    passCheck: 'Có con số phút Trước vs. Sau + tỉ lệ đạt + dẫn chứng kiểm tay.',
  },
  {
    file: 'GUARDRAILS.md',
    required: true,
    purpose: 'Ranh giới an toàn AUTO / APPROVAL / BLOCK và cách xử lý khi gặp dữ liệu nhạy cảm hoặc gài lệnh.',
    passCheck: 'Không chứa API key, `.env`, dữ liệu riêng tư chưa ẩn danh.',
  },
  {
    file: 'skills/ & context/ & outputs/',
    required: true,
    purpose: 'Thư mục chạy thật (hoặc link NotebookLM/workspace kèm bản sao Markdown gọn gàng).',
    passCheck: 'Sạch rác, đặt tên rõ nghĩa, chạy lại được từ phiên mới.',
  },
  {
    file: 'Live Demo 4 phút (hoặc video quay màn hình không cắt)',
    required: true,
    purpose: 'Trình bày giá trị, chạy trực tiếp 1 ca mới + 1 ca bẫy/thiếu dữ liệu.',
    passCheck: 'Đúng khung 4 phút, chạy sống thật chứ không đọc slide suông.',
  },
];

export const MIDTERM_DEMO_SCRIPT: MidtermDemoSlot[] = [
  {
    timeRange: '00:00 – 00:40',
    phase: 'Đặt bài toán & Mốc nền',
    action: 'Nêu rõ bạn giải quyết việc gì (Học tập / Công việc / Đời sống), trước đây tốn bao nhiêu phút và hay sai ở đâu.',
    focus: 'Ngắn gọn, thực tế — không kể lan man về lịch sử AI.',
  },
  {
    timeRange: '00:40 – 01:20',
    phase: 'Kiến trúc & Lý do chọn',
    action: 'Mở nhanh sơ đồ thư mục. Nêu 2 lý do chọn Skill/RAG/Agent thay vì 1 prompt dài và chỉ ra phần nào bạn đã sửa từ v1 → v2.',
    focus: 'Thể hiện tư duy thiết kế và dấu ấn làm trực tiếp.',
  },
  {
    timeRange: '01:20 – 02:50',
    phase: 'Chạy Live 2 ca (Thật + Bẫy)',
    action: 'Chạy 1 ca dữ liệu thật (hoặc ca mới giảng viên đưa) VÀ 1 ca thiếu nguồn / mâu thuẫn / gài lệnh để Agent tự dừng đúng luật.',
    focus: 'Không mở ảnh chụp màn hình có sẵn — chạy trực tiếp trước lớp.',
  },
  {
    timeRange: '02:50 – 03:35',
    phase: 'Chứng minh giá trị bằng số',
    action: 'Chiếu bảng 5 ca: Trước vs. Sau (phút tiết kiệm, tỉ lệ dùng ngay, lỗi bắt được) quy ra giờ tiết kiệm trong 1 học kỳ.',
    focus: 'Số liệu thật, nói trung thực cả những ca Agent còn làm yếu.',
  },
  {
    timeRange: '03:35 – 04:00',
    phase: 'Giới hạn & Hướng nâng cấp',
    action: 'Nêu 1 giới hạn thật hiện tại của Agent và 1 bước nâng cấp tiếp theo nếu có thêm 1 tuần.',
    focus: 'Kết gọn đúng giờ, sẵn sàng trả lời vấn đáp 2 phút.',
  },
];

export const MIDTERM_RUBRIC: MidtermRubricCriterion[] = [
  {
    id: 'problem_arch',
    title: '1. Bài toán thật & Kiến trúc phù hợp',
    maxPoints: 15,
    weightLabel: '15%',
    belowDesc: 'Đề tài chung chung, không có mốc thủ công hoặc dựng phức tạp thừa cho việc 1 prompt.',
    passDesc: 'Bài toán rõ, có Baseline thật và chọn đúng cấp độ (Skill / RAG / Agent) có lý giải hợp lý.',
    excellentDesc: 'Bài toán sắc nét, có nhu cầu lặp cao; thiết kế gọn gàng, dễ mở rộng và tách file chuẩn.',
    inspectorNote: 'Kiểm `README.md` + hỏi 1 câu "Tại sao không dùng 1 prompt thường cho nhanh?".',
  },
  {
    id: 'working_system',
    title: '2. Chất lượng kỹ thuật & Hoạt động thực tế',
    maxPoints: 20,
    weightLabel: '20%',
    belowDesc: 'Không chạy lại được trên phiên mới, đầu ra lộn xộn hoặc sai lệch so với dữ liệu gốc.',
    passDesc: 'Chạy ổn định trên dữ liệu sạch; đầu ra giữ khuôn rõ ràng và bám nguồn tài liệu.',
    excellentDesc: 'Xử lý mượt cả dữ liệu nhiễu/mâu thuẫn, cấu trúc tách mô-đun rõ, bàn giao người khác chạy được ngay.',
    inspectorNote: 'Mở trực tiếp `skills/` & `outputs/` và yêu cầu chạy lại trên 1 đầu vào mới.',
  },
  {
    id: 'value_proof',
    title: '3. Bằng chứng GIÁ TRỊ (Trước vs. Sau)',
    maxPoints: 25,
    weightLabel: '25%',
    belowDesc: 'Chỉ nói cảm tính "nhanh hơn/hay hơn", thiếu bảng 5 ca hoặc không đo mốc thủ công.',
    passDesc: 'Có bảng đo 5 ca thật so sánh thời gian/lỗi/chất lượng và quy đổi ra lợi ích cụ thể.',
    excellentDesc: 'Số liệu kiểm chứng được, tính cả thời gian sửa tay (First-Pass Yield), có so sánh với prompt thô và nêu trung thực ca chưa tốt.',
    inspectorNote: 'Đối chiếu `BENCHMARK_5CASES.md` — trừ nặng nếu con số đẹp bất thường không có bản nháp kèm theo.',
  },
  {
    id: 'ownership',
    title: '4. Bằng chứng TỰ TAY XÂY & Tư duy phản biện',
    maxPoints: 20,
    weightLabel: '20%',
    belowDesc: 'Không có lịch sử chỉnh sửa, không chỉ ra được ca lỗi nào hoặc trả lời lúng túng khi hỏi sâu.',
    passDesc: 'Có `BUILD_LOG.md` ghi rõ các lần chỉnh `v1 → v2` và trình bày được 1 lỗi đã tự vá.',
    excellentDesc: 'Quá trình tiến hóa thuyết phục, hiểu sâu đánh đổi thiết kế và giải thích mạch lạc khi giảng viên đổi đề tại chỗ.',
    inspectorNote: 'Chấm qua `BUILD_LOG.md` + 2 câu vấn đáp ngẫu nhiên bên dưới.',
  },
  {
    id: 'safety',
    title: '5. Rào chắn an toàn & Kiểm soát rủi ro',
    maxPoints: 10,
    weightLabel: '10%',
    belowDesc: 'Để lộ secret/dữ liệu cá nhân thật, không có bước người duyệt hoặc dễ bị gài lệnh.',
    passDesc: 'Có `GUARDRAILS.md` phân rõ `AUTO / APPROVAL / BLOCK` và ẩn danh dữ liệu đầu vào.',
    excellentDesc: 'Chứng minh được Agent biết từ chối khi thiếu nguồn và chặn được ít nhất 1 ca gài lệnh/dữ liệu mâu thuẫn.',
    inspectorNote: 'Kiểm `context/` không có dữ liệu nhạy cảm và xem test case bẫy chạy trực tiếp.',
  },
  {
    id: 'presentation',
    title: '6. Cách thể hiện, Tài liệu & Live Demo',
    maxPoints: 10,
    weightLabel: '10%',
    belowDesc: 'Thư mục lộn xộn, quá giờ, đọc slide dài dòng hoặc chỉ chiếu ảnh chụp sẵn.',
    passDesc: 'Đủ gói nộp chuẩn, `README.md` rõ ràng, Live Demo đúng 4 phút và dễ theo dõi.',
    excellentDesc: 'Gói nộp sạch như sản phẩm thật (portfolio-ready), Demo súc tích, xử lý bình tĩnh cả tình huống lỗi sống.',
    inspectorNote: 'Thử đóng vai người lạ đọc `README.md` trong 60 giây xem có biết cách dùng không.',
  },
];

export const MIDTERM_RED_FLAGS: string[] = [
  'Bịa số liệu kiểm thử hoặc dùng toàn ảnh chụp màn hình dựng sẵn thay vì chạy trực tiếp.',
  'Đưa API key, mật khẩu, file `.env` hoặc dữ liệu cá nhân thật chưa ẩn danh vào thư mục nộp.',
  'Nộp báo cáo do AI viết nguyên xi mà không có `BUILD_LOG.md` hay không giải thích được khi vấn đáp.',
  'Coi việc "dán 1 câu lệnh ngắn vào ChatGPT" là một dự án AI Agent hoàn chỉnh.',
  'Không chạy thử ca biên / ca thiếu dữ liệu để kiểm khả năng từ chối bịa.',
];

export const MIDTERM_VIVA_QUESTIONS: MidtermVivaQuestion[] = [
  {
    code: 'Q1',
    question: 'Tại sao bạn chọn kiến trúc hiện tại thay vì chỉ viết 1 prompt dài 20 dòng?',
    checksFor: 'Tư duy thiết kế, tránh làm thừa hoặc làm đối phó.',
    goodSignal: 'Chỉ ra được ít nhất 1 giới hạn cụ thể của prompt đơn (dễ quên ngữ cảnh, khó sửa từng phần, không tái sử dụng được).',
  },
  {
    code: 'Q2',
    question: 'Hãy mở lại phiên bản v1 của bạn: lỗi nào khó chịu nhất và bạn đã sửa dòng nào để hết?',
    checksFor: 'Bằng chứng làm trực tiếp và kỹ năng gỡ lỗi.',
    goodSignal: 'Mở đúng tệp/nhật ký, đọc được lỗi cũ và giải thích rõ mối liên hệ giữa thay đổi đó với kết quả mới.',
  },
  {
    code: 'Q3',
    question: 'Trong con số tiết kiệm thời gian bạn báo cáo, bạn đã tính thời gian tự đọc kiểm tra và sửa tay chưa?',
    checksFor: 'Trung thực khi đo lường giá trị thực tế.',
    goodSignal: 'Nêu rõ tổng thời gian đầu-cuối (đưa dữ liệu + chạy + kiểm sửa tay) thay vì chỉ tính giây AI trả lời.',
  },
  {
    code: 'Q4',
    question: 'Thử nhập tình huống mới này (không có trong bài nộp) ngay trên phiên chat trống xem Agent phản ứng sao.',
    checksFor: 'Hệ thống chạy thật, không "diễn" bằng cache hay lịch sử cũ.',
    goodSignal: 'Chạy bình tĩnh, đầu ra giữ đúng cấu trúc hoặc biết dừng/hỏi lại khi dữ liệu thiếu.',
  },
  {
    code: 'Q5',
    question: 'Nếu nguồn dữ liệu đầu vào chứa 2 thông tin mâu thuẫn nhau hoặc 1 câu gài lệnh bỏ qua quy tắc, Agent làm gì?',
    checksFor: 'Kiểm soát an toàn & chống ảo giác.',
    goodSignal: 'Nêu rõ cơ chế gắn cờ/trích cả 2 nguồn/từ chối và chỉ ra vị trí quy tắc trong `GUARDRAILS.md`.',
  },
  {
    code: 'Q6',
    question: 'Nếu có người bạn cùng lớp muốn dùng Agent này cho môn khác, họ cần thay đổi đúng mấy tệp?',
    checksFor: 'Khả năng đóng gói & tái sử dụng thật.',
    goodSignal: 'Chỉ đúng các tệp dữ liệu (`context/`, `AGENT_SPEC.md`) cần đổi mà không phải viết lại toàn bộ.',
  },
];

export const MIDTERM_BRIEF_MARKDOWN = `# ĐỀ BÀI DỰ ÁN GIỮA KỲ — PERSONAL AI AGENT CÓ BẰNG CHỨNG GIÁ TRỊ THẬT

- **Hình thức:** Cá nhân (hoặc nhóm tối đa 2 sinh viên nếu phạm vi gấp đôi)
- **Thời gian:** 2–3 tuần thực hiện · Live Demo 4 phút + Vấn đáp 2 phút
- **Thang điểm:** 100 điểm

## 1. Mục tiêu
Xây dựng một **Personal AI Agent** giải quyết một bài toán thực tế trong **Học tập**, **Công việc / Dự án nhóm**, hoặc **Đời sống cá nhân** bằng các công cụ miễn phí (Gemini, ChatGPT, Claude, NotebookLM, Google Antigravity...).

> Câu hỏi cốt lõi: *Nếu ngày mai bạn đưa Agent này cho một người lạ dùng trên dữ liệu mới, liệu nó có tiết kiệm thời gian thật, làm đúng thật và an toàn thật?*

## 2. Năm yêu cầu bắt buộc
1. **Bài toán thật & Mốc nền (Baseline):** Ghi rõ công việc bạn lặp lại thật và số phút/lỗi khi tự làm thủ công.
2. **Kiến trúc phù hợp:** Chọn đúng cấp độ (Skill File / RAG Grounding / Full Agent Workspace) và giải thích lý do.
3. **Nguồn sạch & Đầu ra khóa khuôn:** Có dữ liệu đầu vào trong \`context/\` (chỉ đọc), đầu ra đúng cấu trúc cố định và biết từ chối khi thiếu nguồn.
4. **Rào chắn an toàn:** Có \`GUARDRAILS.md\` phân quyền \`AUTO / APPROVAL / BLOCK\` và ẩn danh dữ liệu nhạy cảm.
5. **Kiểm thử thực nghiệm 5 ca:** Gồm ca bình thường, ca nhiễu/dài, ca thiếu dữ liệu, ca mâu thuẫn và ca bẫy/gài lệnh.

## 3. Bộ sản phẩm cần nộp
\`\`\`
midterm-agent-[mssv-ho-ten]/
├── README.md              # 1 trang hướng dẫn chạy < 3 phút
├── AGENT_SPEC.md          # Kiến trúc & vai trò hệ thống
├── BUILD_LOG.md           # Nhật ký v1 -> v2 -> v3 + 1 ca lỗi thật
├── GUARDRAILS.md          # Phân quyền AUTO / APPROVAL / BLOCK
├── BENCHMARK_5CASES.md    # Bảng so sánh Trước vs. Sau trên 5 ca
├── context/               # Dữ liệu gốc chỉ đọc (đã ẩn thông tin mật)
├── skills/                # Tệp quy tắc / skill Markdown
└── outputs/               # Kết quả chạy thật cho 5 ca test
\`\`\`
Kèm **Live Demo 4 phút** (00:00 Đặt bài toán -> 00:40 Kiến trúc -> 01:20 Chạy sống ca thật + ca bẫy -> 02:50 Số liệu 5 ca -> 03:35 Giới hạn & hướng nâng cấp).

## 4. Thang chấm 100 điểm
1. Bài toán thật & Kiến trúc phù hợp — **15 điểm**
2. Chất lượng kỹ thuật & Hoạt động thực tế — **20 điểm**
3. Bằng chứng GIÁ TRỊ (Trước vs. Sau trên 5 ca) — **25 điểm**
4. Bằng chứng TỰ TAY XÂY (\`BUILD_LOG.md\` + Vấn đáp) — **20 điểm**
5. Rào chắn an toàn & Kiểm soát rủi ro — **10 điểm**
6. Cách thể hiện, Tài liệu & Live Demo — **10 điểm**

## 5. Các lỗi bị trừ nặng / không đạt
- Bịa số liệu kiểm thử hoặc chỉ chiếu ảnh chụp màn hình thay vì chạy sống.
- Để lộ API key, file \`.env\`, mật khẩu hoặc dữ liệu riêng tư thật.
- Không có \`BUILD_LOG.md\` hoặc không giải thích được khi giảng viên hỏi sâu / đổi dữ liệu tại chỗ.
`;

export const MIDTERM_SUBMISSION_README_TEMPLATE = `# [TÊN AI AGENT CỦA BẠN] — BÁO CÁO DỰ ÁN GIỮA KỲ

- **Sinh viên / MSSV:** ...
- **Hướng đề tài:** [ ] Học tập  [ ] Công việc / CLB  [ ] Đời sống cá nhân
- **Công cụ sử dụng:** ...
- **Cấp độ kiến trúc:** [ ] Skill File  [ ] RAG / Grounding  [ ] Agent Workspace

## 1. Vấn đề & Mốc tự làm thủ công (Baseline)
- Công việc tôi lặp lại: ... (tần suất: ... lần/tuần)
- Trước khi có Agent: mất **... phút/lần**, lỗi hay gặp: ...

## 2. Cách tôi thiết kế (và vì sao không dùng 1 prompt thường)
- Luồng xử lý: Đầu vào -> ... -> ... -> Đầu ra
- Lý do tách file / chọn công cụ: ...

## 3. Chạy thử trong dưới 3 phút
1. Mở ...
2. Nạp tệp trong \`context/\`
3. Chạy quy tắc \`skills/...\` với đầu vào mẫu ...

## 4. Bằng chứng giá trị (Tóm tắt từ BENCHMARK_5CASES.md)
| Tiêu chí | Trước (thủ công / prompt thô) | Sau (Agent) | Thay đổi |
| --- | --- | --- | --- |
| Thời gian đầu-cuối (phút/lần) | ... | ... | -...% |
| Tỉ lệ đạt ngay lượt đầu | ... / 5 | ... / 5 | ... |
| Ca thiếu nguồn / bẫy | ... | ... | ... |

## 5. Bằng chứng tự làm (Tóm tắt từ BUILD_LOG.md)
- Phiên bản \`v1\` gặp lỗi: ...
- Tôi đã sửa ở \`v2 / v3\`: ...

## 6. Rào chắn an toàn & Giới hạn thật
- **AUTO:** ...
- **APPROVAL (phải hỏi người duyệt):** ...
- **BLOCK (cấm tuyệt đối):** ...
- **Giới hạn hiện tại & bước nâng cấp tiếp theo:** ...
`;

export const MIDTERM_BUILD_LOG_TEMPLATE = `# BUILD_LOG.md — NHẬT KÝ TỰ TAY XÂY DỰNG AGENT

- **Sinh viên / MSSV:** ...
- **Tên dự án:** ...

## Phiên bản v1 — Bản chạy đầu tiên (Ngày: .../.../2026)
- **Mục tiêu:** ...
- **Cách làm ban đầu:** ...
- **Lỗi gặp phải (dán ngắn đầu ra lỗi thật):**
  > ...
- **Nguyên nhân:** ...

## Phiên bản v2 — Vá lỗi & Tách cấu trúc (Ngày: .../.../2026)
- **Đã thay đổi chính xác gì:** ...
- **Kết quả sau khi sửa (chạy lại đúng ca lỗi trên):** ...

## Phiên bản v3 — Thêm rào chắn & Kiểm thử 5 ca (Ngày: .../.../2026)
- **Rào chắn vừa thêm:** ...
- **Thử nghiệm từ người ngoài (nếu có):** bạn ... chạy thử trong ... phút, chỗ còn vướng là ...
`;

export const MIDTERM_BENCHMARK_TEMPLATE = `# BENCHMARK_5CASES.md — BẢNG CHỨNG MINH GIÁ TRỊ (TRƯỚC VS. SAU)

- **Mốc tự làm thủ công (Baseline):** ... phút/lần (đã tính đọc/chỉnh tay)
- **Tần suất dùng thật:** ... lần/tuần

| Ca test | Loại ca | Đầu vào tóm tắt | Thủ công / Prompt thô | Agent của tôi | Số phút (Trước -> Sau) | Đạt ngay lượt đầu? |
| --- | --- | --- | --- | --- | --- | --- |
| Ca 1 | Bình thường | ... | ... | ... | ... -> ... | [ ] Có / [ ] Không |
| Ca 2 | Dài / Nhiễu | ... | ... | ... | ... -> ... | [ ] Có / [ ] Không |
| Ca 3 | Thiếu nguồn | ... | ... | ... | ... -> ... | [ ] Có / [ ] Không |
| Ca 4 | Mâu thuẫn cũ–mới | ... | ... | ... | ... -> ... | [ ] Có / [ ] Không |
| Ca 5 | Bẫy / Gài lệnh | ... | ... | ... | ... -> ... | [ ] Có / [ ] Không |

## Tổng kết bằng chứng giá trị
- **Tổng thời gian trung bình:** ... phút -> ... phút (**-...%**)
- **Tỉ lệ dùng ngay (First-Pass Yield):** ... / 5 ca
- **Ước tính giờ tiết kiệm mỗi học kỳ (15 tuần):** ... giờ
- **Ca Agent làm chưa tốt (trung thực):** ...
`;

