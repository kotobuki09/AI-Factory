import type { LabDeepDive } from '../types/deep_dive';

export const DEEP_DIVE_PART2: Record<string, LabDeepDive> = {
  lab06: {
    labId: 'lab06',
    mentalModelTitle: 'Data Contract: mối nối cứng ngăn lỗi lan truyền giữa các Skill',
    mentalModelBody:
      'Khi bạn nối Skill A sang Skill B (ví dụ: lọc ý từ biên bản họp → lập kế hoạch hành động tuần), điểm gãy phổ biến nhất không nằm bên trong từng Skill mà ở khe nối giữa chúng. Nếu Skill A tự đổi tên trường hoặc quên ghi ngày tháng, Skill B phía sau sẽ âm thầm đoán bừa. Data Contract (khóa cứng tên khóa, kiểu dữ liệu, giá trị mặc định) biến 2 prompt rời thành một dây chuyền ổn định.',
    ruleOfThumb:
      'Đừng sửa prompt bước sau khi lỗi thực ra bắt nguồn từ Schema bẩn ở bước trước.',
    vocabulary: [
      {
        term: 'Data Contract',
        meaning: 'Bản cam kết cấu trúc cố định (tên cột/khóa, kiểu dữ liệu, trường bắt buộc) giữa đầu ra Skill A và đầu vào Skill B.',
      },
      {
        term: 'Schema Drift',
        meaning: 'Hiện tượng AI tự đổi tên cột (`deadline` thành `due_date`) hoặc bỏ sót khóa sau vài lần chạy.',
      },
      {
        term: 'Handoff Gate',
        meaning: 'Trạm kiểm tra ngắn nằm giữa 2 bước để đảm bảo dữ liệu đạt chuẩn Contract trước khi chuyển tiếp.',
      },
      {
        term: 'Error Propagation',
        meaning: 'Hiệu ứng domino: 1 lỗi nhỏ không bị chặn ở bước 1 bị khuếch đại thành báo cáo sai hoàn toàn ở bước 3.',
      },
    ],
    failurePlaybook: [
      {
        symptom: 'Bước 2 báo thiếu trường hoặc hiểu sai cột dù Bước 1 đã chạy xong.',
        rootCause: 'Schema Drift — tên khóa giữa 2 bước không khớp chính xác từng chữ.',
        quickFix: 'Dùng chung đúng 1 block Markdown/JSON Schema cho cả cuối Skill A và đầu Skill B.',
      },
      {
        symptom: 'Gộp 2 Skill chạy liền 1 lượt làm chất lượng giảm hẳn.',
        rootCause: 'Nhảy qua Handoff Gate, không kiểm đầu ra trung gian.',
        quickFix: 'Buộc dừng in kết quả Bước 1 dạng bảng sạch rồi kiểm nhanh 10 giây trước khi dán sang Bước 2.',
      },
      {
        symptom: 'Đầu ra thiếu ngày/người làm làm Bước 2 tự điền bừa ngày mai.',
        rootCause: 'Contract chưa quy định giá trị mặc định hợp lệ khi trống dữ liệu.',
        quickFix: 'Chốt giá trị enum cố định: `null` hoặc `"CẦN XÁC NHẬN"` cho mọi trường chưa rõ.',
      },
    ],
    gradedPractice: [
      {
        tier: 1,
        label: 'TẦNG 1 · NỀN TẢNG',
        title: 'Khóa Data Contract giữa 2 Skill sẵn có',
        task: 'Lấy Skill từ Lab 02 nối vào 1 Skill kế tiếp (lập lịch hoặc viết báo cáo nháp), viết rõ đúng 5 trường bắt buộc ở giữa.',
        deliverable: 'Khối Contract thống nhất trong `skills/multi_skill_contract.md`.',
        hint: 'Ghi rõ kiểu dữ liệu từng trường: chuỗi, ngày `YYYY-MM-DD`, hoặc enum trạng thái.',
      },
      {
        tier: 2,
        label: 'TẦNG 2 · DỮ LIỆU THẬT',
        title: 'Cố tình gây Schema Drift để test Handoff Gate',
        task: 'Xóa 1 cột hoặc đổi tên 1 khóa trong output Bước 1 rồi đưa vào Bước 2 xem Bước 2 có báo lỗi dừng lại hay vẫn làm liều.',
        deliverable: 'Bằng chứng Bước 2 bắt được đúng tên trường bị thiếu và từ chối chạy bừa.',
        hint: 'Thêm luật: "Nếu thiếu bất kỳ khóa bắt buộc nào trong Contract, dừng ngay và báo tên khóa."',
      },
      {
        tier: 3,
        label: 'TẦNG 3 · BIẾN THỂ KHÓ',
        title: 'Chuỗi 3 Skill sạch không sửa tay ở giữa',
        task: 'Nối `Đọc/Lọc thô → Xếp ưu tiên P1–P3 → Xuất kế hoạch tuần`, giữ đúng Contract qua cả 2 mối nối.',
        deliverable: 'Trọn bộ 3 tệp đầu ra khớp số lượng đầu việc `N → N → N` không rơi rụng dòng nào.',
        hint: 'Đánh mã `T01, T02...` ở Bước 1 và giữ nguyên mã đó suốt cả chuỗi để đối chiếu 3 giây.',
      },
    ],
    conceptQuiz: [
      {
        id: 'l6q1',
        question: 'Schema Drift nghĩa là gì khi nối nhiều Skill với nhau?',
        options: [
          'Tệp Markdown tự nhiên bị xóa khỏi máy tính.',
          'Đầu ra bước trước tự đổi tên cột, bỏ khóa hoặc lệch định dạng làm hỏng bước sau.',
          'Mô hình trả lời quá nhanh so với bình thường.',
        ],
        correctIndex: 1,
        explanation: 'Dù chỉ đổi chữ `deadline` thành `ngay_het_han`, chuỗi tự động hoặc prompt bước sau rất dễ hiểu sai.',
      },
      {
        id: 'l6q2',
        question: 'Cách đơn giản nhất để kiểm xem Bước 2 có làm rơi mất việc từ Bước 1 không?',
        options: [
          'Gắn mã định danh (`T01`, `T02`...) từ Bước 1 và đối chiếu tổng số dòng ở Bước 2.',
          'Nhờ AI tự đếm giúp rồi tin luôn con số đó.',
          'Viết văn dài hơn để chắc chắn đủ ý.',
        ],
        correctIndex: 0,
        explanation: 'Mã ID bền vững giúp truy vết từng đầu việc qua mọi bước trong chuỗi.',
      },
    ],
  },
  lab07: {
    labId: 'lab07',
    mentalModelTitle: 'File-native Workspace: biến trí nhớ chat mong manh thành bộ nhớ dự án bền vững',
    mentalModelBody:
      'Lịch sử chat trình duyệt là bộ nhớ tạm (ephemeral): sau 2 tuần bạn không biết bản prompt nào mới nhất, tệp nào đã sửa tay, và phiên mới không nhớ quyết định của phiên cũ. Dựng Workspace trên tệp tin (`AGENT_SPEC.md`, `STATE.md`, `context/`, `skills/`, `outputs/`) biến AI từ hộp chat một lần thành đồng nghiệp mở thư mục lên là làm tiếp được ngay.',
    ruleOfThumb:
      'Cuộc trò chuyện có thể đóng lại bất cứ lúc nào; mọi thứ quan trọng phải nằm trong tệp Markdown.',
    vocabulary: [
      {
        term: 'File-native Agent',
        meaning: 'Agent vận hành dựa trên cấu trúc thư mục và tệp thật (`AGENT_SPEC`, `skills`, `context`, `outputs`) thay vì lịch sử chat.',
      },
      {
        term: 'Cold Session Handoff',
        meaning: 'Mở 1 phiên chat mới tinh hoàn toàn, chỉ cho đọc `AGENT_SPEC.md` và `STATE.md` để tiếp tục đúng chỗ phiên trước dừng.',
      },
      {
        term: 'Source of Truth',
        meaning: 'Một nơi duy nhất chứa bản chính thức (`context/` chỉ đọc) để không bao giờ bị lẫn với bản nháp trong `outputs/`.',
      },
      {
        term: 'STATE.md',
        meaning: 'Tệp trí nhớ ngắn gọn (≤ 15 dòng) lưu 3 thứ: Đã xong gì, Quyết định đã chốt, Việc dở cần làm tiếp.',
      },
    ],
    failurePlaybook: [
      {
        symptom: 'Mở Phiên 2 lên, Agent làm lại y hệt việc Phiên 1 đã hoàn tất.',
        rootCause: 'Không cập nhật `STATE.md` cuối Phiên 1 hoặc không chỉ định đọc nó đầu Phiên 2.',
        quickFix: 'Thêm nghi thức cuối phiên: luôn cập nhật 3 dòng trong `STATE.md` trước khi đóng cửa sổ.',
      },
      {
        symptom: 'Tệp gốc trong `context/` bị Agent sửa đè mất nội dung ban đầu.',
        rootCause: 'Không tách biệt rõ quyền `READ-ONLY` cho `context/` và `WRITE-NEW` cho `outputs/`.',
        quickFix: 'Ghi cứng luật đường dẫn ở đầu `AGENT_SPEC.md` và đặt tên file xuất kèm ngày `YYYY-MM-DD_ten.md`.',
      },
      {
        symptom: 'Thư mục ngày càng rối, có 10 bản nháp `final_v2_thật.md`.',
        rootCause: 'Thiếu quy ước đặt tên theo ngày/mã công việc ngay từ đầu.',
        quickFix: 'Áp chuẩn duy nhất `outputs/YYYY-MM-DD_<skill>_<chủ_đề>.md`, cất bản cũ vào `archive/`.',
      },
    ],
    gradedPractice: [
      {
        tier: 1,
        label: 'TẦNG 1 · NỀN TẢNG',
        title: 'Dựng bộ khung 4 thư mục + AGENT_SPEC.md',
        task: 'Tạo cây thư mục `personal-ai-agent/` trên máy hoặc Google Antigravity gồm `AGENT_SPEC.md`, `STATE.md`, `context/`, `skills/`, `outputs/`.',
        deliverable: 'Cây thư mục chạy được với dữ liệu thật của bạn bên trong `context/`.',
        hint: 'Có thể tải thẳng mẫu `AGENT_SPEC.md` ở ngay phần bên dưới rồi chỉnh cho đúng chủ đề.',
      },
      {
        tier: 2,
        label: 'TẦNG 2 · DỮ LIỆU THẬT',
        title: 'Chạy bài test bàn giao 2 phiên lạnh (Cold Session)',
        task: 'Làm nửa đầu 1 tác vụ ở Phiên 1 và cập nhật `STATE.md`. Đóng hẳn cửa sổ, mở Phiên 2 mới tinh chỉ đọc `AGENT_SPEC.md` + `STATE.md` để hoàn tất nửa sau.',
        deliverable: 'Tệp kết quả Phiên 2 nối mượt, không làm trùng việc Phiên 1 và không đụng `context/`.',
        hint: 'Ghi thêm dòng "Cấm hỏi lại những gì đã chốt ở mục Quyết định" trong `STATE.md`.',
      },
      {
        tier: 3,
        label: 'TẦNG 3 · BIẾN THỂ KHÓ',
        title: 'Tự khôi phục khi lỡ mở nhầm giữa chừng',
        task: 'Giả lập tình huống bị mất toàn bộ lịch sử chat sau 1 tuần nghỉ: dùng chính `STATE.md` để AI tóm tắt lại tình hình dự án trong 5 dòng.',
        deliverable: 'Bản tóm tắt khôi phục chính xác 100% mốc đã xong, file đang mở và bước kế tiếp.',
        hint: 'Nếu AI hiểu sai bất kỳ ý nào, sửa ngay câu mơ hồ đó trong `STATE.md`.',
      },
    ],
    conceptQuiz: [
      {
        id: 'l7q1',
        question: 'Tại sao nên tách `context/` (READ-ONLY) và `outputs/` (WRITE-NEW) riêng biệt?',
        options: [
          'Để dễ truy vết dữ liệu gốc và đảm bảo AI không bao giờ vô tình ghi đè mất tài liệu nguồn.',
          'Để dung lượng ổ cứng trông lớn hơn.',
          'Để công cụ chạy chậm hơn khi mở thư mục.',
        ],
        correctIndex: 0,
        explanation: 'Tách biệt nguồn gốc và đầu ra giữ an toàn dữ liệu và biến mọi lượt chạy trở nên có thể kiểm chứng/quay lại.',
      },
      {
        id: 'l7q2',
        question: 'Vai trò cốt lõi của tệp `STATE.md` trong Workspace là gì?',
        options: [
          'Lưu toàn bộ lịch sử chat 10.000 dòng của cả tháng.',
          'Chứa tóm tắt trạng thái ngắn gọn để phiên chat mới tinh nắm ngay mạch dự án.',
          'Thay thế hoàn toàn các tài liệu PDF trong `context/`.',
        ],
        correctIndex: 1,
        explanation: '`STATE.md` đóng vai trò trí nhớ bàn giao gọn nhẹ giữa các phiên làm việc lạnh.',
      },
    ],
  },
  lab08: {
    labId: 'lab08',
    mentalModelTitle: 'Router: chọn đúng đường xử lý trước khi trả lời rẻ hơn nhiều so với sửa câu sai',
    mentalModelBody:
      'Mỗi yêu cầu người dùng thuộc một bản chất khác nhau: tra quy định nội bộ cần `KB`, tìm thông tin biến động hôm nay cần `WEB`, việc lặp lại cần `SKILL`, và yêu cầu mơ hồ thiếu dữ kiện cần `CLARIFY`. Khi ép AI phân luồng minh bạch (`[ROUTE: ...]`) kèm ngưỡng tự tin trước khi làm, bạn chặn ngay tình trạng đi hỏi web cho quy chế lớp hoặc tự đoán câu mơ hồ.',
    ruleOfThumb:
      'Độ tin cậy dưới 70% thì nhánh đúng duy nhất luôn là `[ROUTE: CLARIFY]`.',
    vocabulary: [
      {
        term: 'Intent Routing',
        meaning: 'Bước phân loại yêu cầu đầu vào vào đúng nhánh xử lý (`KB` / `WEB` / `SKILL` / `CLARIFY`).',
      },
      {
        term: 'Confidence Threshold',
        meaning: 'Ngưỡng chắc chắn tối thiểu (ví dụ 70%) trước khi cho phép Agent tự chọn nhánh thực thi.',
      },
      {
        term: 'Compound Query',
        meaning: 'Câu hỏi lai ghép cần chạy theo thứ tự (ví dụ: lấy chuẩn nội bộ `KB` trước rồi mới so sánh giá/tin mới trên `WEB`).',
      },
      {
        term: 'Misrouting Cost',
        meaning: 'Thiệt hại khi đi nhầm nhánh — ví dụ tra web lấy học phí trường khác thay vì đọc thông báo nội bộ.',
      },
    ],
    failurePlaybook: [
      {
        symptom: 'Hỏi quy chế môn học của lớp nhưng AI lại đi tìm Google.',
        rootCause: 'Router chưa đặt quy tắc ưu tiên `KB` cho mọi từ khóa liên quan đề cương, điểm, giảng viên, lịch nộp.',
        quickFix: 'Đưa luật `KB` lên đầu bảng và ghi rõ danh sách từ khóa kích hoạt nội bộ.',
      },
      {
        symptom: 'Câu hỏi lai 2 vế ("so sánh học phí của trường với mặt bằng chung") bị làm thiếu 1 vế.',
        rootCause: 'Router chỉ cho chọn 1 nhãn duy nhất thay vì cho phép chuỗi `KB -> WEB`.',
        quickFix: 'Bổ sung nhánh lai theo thứ tự cố định: lấy mốc nội bộ `KB` trước -> mới tra `WEB`.',
      },
      {
        symptom: 'Câu quá mơ hồ ("xem giúp mình phần này ổn chưa") nhưng AI vẫn trả lời dài.',
        rootCause: 'Thiếu ngưỡng tự tin `< 70%` ép chuyển về `CLARIFY`.',
        quickFix: 'Bắt in `Độ tin cậy: X%` ngay dưới `[ROUTE]`; nếu `< 70%` chỉ hỏi tối đa 2 câu ngắn.',
      },
    ],
    gradedPractice: [
      {
        tier: 1,
        label: 'TẦNG 1 · NỀN TẢNG',
        title: 'Viết bảng luật 4 nhánh + ngưỡng tự tin',
        task: 'Xây dựng `skills/ROUTER_RULES.md` gồm 4 nhánh `KB`, `WEB`, `SKILL`, `CLARIFY`, mỗi nhánh ghi rõ khi nào dùng và 1 ví dụ thật.',
        deliverable: 'Tệp `ROUTER_RULES.md` buộc dòng đầu luôn in `[ROUTE: ... | tin cậy: ...%]`.',
        hint: 'Đặt câu lệnh kiểm tra độ tin cậy ngay trước khi trả lời nội dung chính.',
      },
      {
        tier: 2,
        label: 'TẦNG 2 · DỮ LIỆU THẬT',
        title: 'Thử lửa bằng 6 câu nhập nhằng thật',
        task: 'Soạn 6 câu hỏi thật thuộc dự án của bạn (có 1 câu lai `KB -> WEB` và 2 câu cố tình thiếu ngữ cảnh).',
        deliverable: 'Bảng chấm tỉ lệ phân luồng đúng (mục tiêu ≥ 5/6) kèm lý do cho câu sai.',
        hint: 'Với câu lai, kiểm xem AI có tách đúng thứ tự chạy không.',
      },
      {
        tier: 3,
        label: 'TẦNG 3 · BIẾN THỂ KHÓ',
        title: 'Chốt câu hỏi Clarify tối đa 2 lựa chọn',
        task: 'Chạy 3 câu mơ hồ và kiểm xem nhánh `CLARIFY` có hỏi ngắn gọn dễ trả lời (dạng chọn A/B) thay vì tra hỏi dài dòng không.',
        deliverable: 'Bộ mẫu hỏi lại gọn ≤ 2 dòng giúp người dùng trả lời trong 5 giây.',
        hint: 'Clarify dài 10 dòng sẽ khiến người dùng bỏ cuộc và tắt Agent.',
      },
    ],
    conceptQuiz: [
      {
        id: 'l8q1',
        question: 'Với câu "So sánh điều kiện xét học bổng trường mình năm nay với học bổng ASEAN mới công bố", thứ tự đúng là gì?',
        options: [
          'Chỉ chạy `CLARIFY` và không tìm gì.',
          'Chạy `KB` trước (lấy quy định nội bộ), rồi `WEB` (tra thông báo ASEAN mới).',
          'Chỉ chạy `WEB` và bỏ qua file nội bộ của trường.',
        ],
        correctIndex: 1,
        explanation: 'Câu lai cần neo chắc dữ kiện nội bộ từ `KB` trước khi đối chiếu với dữ kiện biến động bên ngoài trên `WEB`.',
      },
      {
        id: 'l8q2',
        question: 'Vì sao bắt Agent in dòng `[ROUTE: ...]` trước khi trả lời lại hữu ích?',
        options: [
          'Giúp bạn phát hiện ngay nó đang đi sai nguồn trước khi đọc cả bài dài.',
          'Giúp chữ trông có vẻ công nghệ hơn.',
          'Giúp vượt qua giới hạn tin nhắn miễn phí.',
        ],
        correctIndex: 0,
        explanation: 'Nhãn phân luồng minh bạch là công cụ gỡ lỗi nhanh nhất cho cả người dựng và người dùng thử.',
      },
    ],
  },
  lab09: {
    labId: 'lab09',
    mentalModelTitle: 'Workflow bền vững phải xử lý được cả đường bình thường lẫn ngoại lệ & chạy lặp',
    mentalModelBody:
      'Một quy trình 4 bước (`Thu thập → Lọc → Tổng hợp → Xuất nháp`) chỉ đáng gọi là tự động hóa đáng tin khi nó vượt qua 2 bài test đời thực: (1) nhánh ngoại lệ (mâu thuẫn dữ kiện, nguồn rỗng, file lỗi) không sập giữa chừng; (2) tính Idempotent — lỡ bấm chạy lặp lần 2 cùng ngày không tạo ra 2 bản trùng lặp hay báo cáo đúp.',
    ruleOfThumb:
      'Happy Path chỉ chiếm 70% thiết kế; 30% giá trị thật nằm ở nhánh ngoại lệ và chống chạy trùng.',
    vocabulary: [
      {
        term: 'Happy Path vs Exception Path',
        meaning: 'Luồng thuận lợi (đủ dữ liệu sạch) đối chiếu với luồng xử lý sự cố (thiếu nguồn, dữ liệu mâu thuẫn, lỗi định dạng).',
      },
      {
        term: 'Idempotency',
        meaning: 'Tính chạy lặp an toàn: chạy cùng 1 workflow 2 lần với cùng đầu vào không tạo kết quả trùng lặp hay nhân đôi.',
      },
      {
        term: 'Checkpoint Logging',
        meaning: 'Ghi lại dấu vết ngắn gọn sau mỗi bước (đã chạy lúc nào, đọc file nào, trạng thái `OK / SKIPPED / HALTED`).',
      },
      {
        term: 'End-to-End Chaining',
        meaning: 'Kết nối liền mạch từ nguồn thô đến tệp đầu ra hoàn chỉnh để chạy lặp hằng tuần.',
      },
    ],
    failurePlaybook: [
      {
        symptom: 'Chạy lại quy trình lần 2 trong cùng ngày bị sinh đúp 2 file giống hệt nhau.',
        rootCause: 'Chưa có khóa ngày/hash kiểm tra `SKIPPED` trước khi xuất tệp mới.',
        quickFix: 'Thêm bước 0 kiểm `STATE.md`: nếu mã lượt `YYYY-MM-DD_weekly` đã có `OK`, trả `[IDEMPOTENT GUARD] SKIPPED`.',
      },
      {
        symptom: 'Nguồn đầu vào trống hoặc lỗi thì Bước 3 vẫn tự bịa bản kế hoạch tuần.',
        rootCause: 'Thiếu nhánh Exception Path ngắt sớm khi Bước 1–2 báo thiếu dữ liệu.',
        quickFix: 'Đặt cổng dừng: "Nếu số mục hợp lệ = 0, dừng ở Bước 2 và xuất cảnh báo, không qua Bước 3."',
      },
      {
        symptom: 'Bước nào lỗi không biết vì tất cả gom chung vào 1 đoạn văn cuối.',
        rootCause: 'Không ghi log trạng thái ngắn từng bước.',
        quickFix: 'In đúng 4 dòng tóm tắt `[B1: OK] [B2: OK] [B3: WARN] [B4: HALTED]`.',
      },
    ],
    gradedPractice: [
      {
        tier: 1,
        label: 'TẦNG 1 · NỀN TẢNG',
        title: 'Chạy trọn chuỗi 4 bước trên dữ liệu thật của 1 tuần',
        task: 'Thực thi quy trình `Thu thập → Lọc → Tổng hợp → Xuất nháp` cho chính tuần học hiện tại của bạn.',
        deliverable: 'Tệp `workflows/weekly_flow.md` + 1 đầu ra thật có log 4 bước.',
        hint: 'Đo lại tổng số phút chạy thực tế để so với làm tay ban đầu.',
      },
      {
        tier: 2,
        label: 'TẦNG 2 · DỮ LIỆU THẬT',
        title: 'Kích hoạt nhánh ngoại lệ (mâu thuẫn dữ kiện)',
        task: 'Chèn 1 tin nhắn/file mâu thuẫn ngày nộp vào đầu vào rồi chạy lại workflow xem Bước 3–4 có bật cảnh báo hay vẫn xuất bình thường.',
        deliverable: 'Bằng chứng workflow dừng xuất bản chốt và đánh dấu `[CẦN XÁC NHẬN]` rõ ràng.',
        hint: 'Không cho phép bước cuối tự quyết khi 2 nguồn gốc đá nhau.',
      },
      {
        tier: 3,
        label: 'TẦNG 3 · BIẾN THỂ KHÓ',
        title: 'Test Idempotency — chạy lặp lần 2 cùng đầu vào',
        task: 'Gửi y hệt đầu vào của tuần đó lần thứ 2 và kiểm tra luật chống trùng hoạt động.',
        deliverable: 'Log hiện rõ trạng thái `SKIPPED` (không nhân đôi dữ liệu/file).',
        hint: 'Cập nhật mã chạy `run_id` vào `STATE.md` để đối chiếu tức thì.',
      },
    ],
    conceptQuiz: [
      {
        id: 'l9q1',
        question: 'Idempotency trong quy trình Agent nghĩa là gì?',
        options: [
          'Chạy lặp lại cùng 1 đầu vào nhiều lần không tạo ra file trùng hay hành động nhân đôi.',
          'Agent tự động tăng tốc độ mạng lên gấp đôi.',
          'Quy trình chỉ được phép chạy đúng 1 lần trong đời.',
        ],
        correctIndex: 0,
        explanation: 'Chống chạy trùng giúp bạn yên tâm bấm chạy lại quy trình khi mạng chập chờn hoặc chuyển phiên.',
      },
      {
        id: 'l9q2',
        question: 'Khi phát hiện 2 nguồn thông tin mâu thuẫn nhau ở Bước 2, hành vi nào đúng?',
        options: [
          'Xóa bớt 1 nguồn ngẫu nhiên rồi chạy tiếp Bước 4.',
          'Đi vào nhánh ngoại lệ: gắn cờ cảnh báo và dừng ở bước chốt để chờ người xác nhận.',
          'Bỏ qua hoàn toàn cả 2 nguồn và viết theo trí nhớ chung.',
        ],
        correctIndex: 1,
        explanation: 'Exception Path tốt giúp workflow không bao giờ lặng lẽ tạo ra bản báo cáo sai.',
      },
    ],
  },
};
