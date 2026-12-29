import type { LabDeepDive } from '../types/deep_dive';

export const DEEP_DIVE_PART1: Record<string, LabDeepDive> = {
  lab01: {
    labId: 'lab01',
    mentalModelTitle: 'Mô hình ngôn ngữ dự đoán xác suất — không đọc suy nghĩ',
    mentalModelBody:
      'LLM không "hiểu" mục đích ngầm của bạn; nó nối tiếp câu trả lời dựa trên xác suất thống kê từ những gì có trong cửa sổ ngữ cảnh. Khi bạn đưa prompt mơ hồ 1 dòng, không gian đáp án có thể trải rộng thành hàng trăm hướng trung bình cộng. Cấu trúc R-T-C-O và ràng buộc phủ định (Negative Constraints) giúp cắt bỏ 90% nhánh lan man để ép xác suất hội tụ vào đúng khuôn kết quả bạn cần.',
    ruleOfThumb:
      'Mỗi khoảng trống trong prompt là một lần bạn giao quyền tự đoán cho AI.',
    vocabulary: [
      {
        term: 'Zero-shot Prompting',
        meaning: 'Ra lệnh trực tiếp không kèm ví dụ mẫu hay ngữ cảnh — nhanh nhưng đầu ra rất dễ trôi về văn mẫu chung.',
      },
      {
        term: 'Negative Constraints',
        meaning: 'Danh sách điều CẤM cụ thể (ví dụ: không chào hỏi, không tự bịa số liệu, không vượt 200 chữ) để khóa chặt ranh giới.',
      },
      {
        term: 'Few-shot Anchor',
        meaning: 'Đưa sẵn 1–2 mẫu đầu ra nhỏ đúng chuẩn để AI bắt chước cấu trúc chính xác hơn so với chỉ mô tả bằng lời.',
      },
      {
        term: 'Token Budget',
        meaning: 'Hạn mức độ dài đầu vào/đầu ra; prompt càng rườm rà càng loãng sự tập trung vào yêu cầu cốt lõi ở cuối.',
      },
    ],
    failurePlaybook: [
      {
        symptom: 'AI mở đầu dài dòng, khen ngợi sáo rỗng rồi mới vào ý chính.',
        rootCause: 'Thiếu Negative Constraint cấm lời mở đầu và thiếu định dạng bắt buộc ở dòng 1.',
        quickFix: 'Thêm lệnh cứng: "Bắt đầu ngay bằng bảng Markdown, cấm lời chào và đoạn kết."',
      },
      {
        symptom: 'Viết hay nhưng quá dài hoặc lạc khỏi trình độ sinh viên.',
        rootCause: 'Chưa khóa đối tượng đọc (Audience), giới hạn số chữ và độ khó.',
        quickFix: 'Ghi rõ trong Context: "Độc giả là sinh viên năm 2, tối đa 180 chữ, dùng ví dụ đời thường."',
      },
      {
        symptom: 'Chạy 2 lần cho ra 2 định dạng bảng/gạch đầu dòng khác hẳn nhau.',
        rootCause: 'Chỉ mô tả chung "trình bày dễ nhìn" thay vì đặt tên cột chính xác.',
        quickFix: 'Liệt kê nguyên văn header bảng: `| Mục | Giải thích 1 câu | Ví dụ thật |`.',
      },
    ],
    gradedPractice: [
      {
        tier: 1,
        label: 'TẦNG 1 · NỀN TẢNG',
        title: 'Nâng cấp 1 câu hỏi học tập hằng ngày sang R-T-C-O',
        task: 'Lấy 1 câu hỏi bạn từng gõ 1 dòng (tóm tắt chương, giải thích định lý, sửa email) rồi viết lại đủ 4 khối Role, Task, Context + Cấm, Output Format.',
        deliverable: 'Cặp Prompt A / Prompt B + chụp hoặc lưu lại bảng so sánh độ dài & số ý dùng được ngay.',
        hint: 'Đặt tối thiểu 2 điều cấm rõ ràng, không dùng từ chung chung như "hay", "chuyên nghiệp".',
      },
      {
        tier: 2,
        label: 'TẦNG 2 · DỮ LIỆU THẬT',
        title: 'Áp lực giới hạn độ dài & đối tượng kép',
        task: 'Tạo cùng 1 nội dung học tập nhưng xuất 2 phiên bản song song: (a) thẻ nhớ 50 chữ cho mình ôn trước giờ thi, (b) giải thích 150 chữ cho bạn chưa học môn này.',
        deliverable: '1 prompt duy nhất xuất sạch 2 khối tách biệt mà không vi phạm trần số chữ.',
        hint: 'Dùng dấu phân cách rõ `### PHẦN 1` và `### PHẦN 2`, đếm tay xem AI có vượt trần chữ không.',
      },
      {
        tier: 3,
        label: 'TẦNG 3 · BIẾN THỂ KHÓ',
        title: 'Khóa cấu trúc 100% qua 3 chủ đề khác nhau',
        task: 'Viết 1 khung prompt tái sử dụng giữ nguyên tên cột & ràng buộc, chỉ thay `{{topic}}` bằng 3 môn học khác hẳn nhau (toán, xã hội, ngoại ngữ).',
        deliverable: 'Tệp `prompts/rtco_decision_template.md` chạy ổn định cả 3/3 lượt không cần nhắc lại định dạng.',
        hint: 'Nếu 1 lượt bị trôi định dạng, thêm 1 ví dụ Few-shot dài đúng 2 dòng ngay dưới Output Format.',
      },
    ],
    conceptQuiz: [
      {
        id: 'l1q1',
        question: 'Vì sao thêm Negative Constraints ("không làm gì") lại tăng độ ổn định của kết quả?',
        options: [
          'Vì AI sẽ chạy nhanh hơn và tốn ít pin hơn.',
          'Vì nó cắt bỏ các nhánh văn mẫu mặc định có xác suất cao nhưng không khớp nhu cầu thật.',
          'Vì nó tự động mở thêm quyền tìm kiếm trên Internet.',
        ],
        correctIndex: 1,
        explanation: 'LLM mặc định thiên về câu trả lời dài, lịch sự và an toàn. Negative Constraints khóa trực tiếp các nhánh thừa đó.',
      },
      {
        id: 'l1q2',
        question: 'Cách nào giúp AI giữ đúng bảng 4 cột qua nhiều lần chạy khác nhau?',
        options: [
          'Ghi nguyên văn tên 4 cột và thêm 1 dòng ví dụ mẫu.',
          'Chỉ ghi "trình bày thật đẹp và khoa học giúp tôi".',
          'Nhắn thêm 3 dấu chấm than ở cuối câu lệnh.',
        ],
        correctIndex: 0,
        explanation: 'Tên cột cứng cộng 1 dòng Few-shot mẫu giúp AI neo chính xác cấu trúc thay vì tự đoán.',
      },
    ],
  },
  lab02: {
    labId: 'lab02',
    mentalModelTitle: 'Đóng gói quy trình (Skill) để xóa bỏ chi phí giải thích lại từ đầu',
    mentalModelBody:
      'Một prompt tốt chạy 1 lần chỉ là mẹo; một Skill File có `Input → Quy tắc → Output Schema → Fallback` là tài sản dùng lại cả học kỳ. Khi biến công việc lặp lại (lọc việc từ biên bản họp, tóm tắt bài báo, kiểm tra email) thành tệp Markdown độc lập, bạn chuyển từ "kỹ năng gõ chat" sang "thiết kế hàm No-code" có thể chia sẻ cho cả nhóm chạy ra kết quả đồng đều.',
    ruleOfThumb:
      'Việc nào làm lặp lại từ 3 lần trở lên, hãy đóng gói thành Skill có phiên bản rõ ràng.',
    vocabulary: [
      {
        term: 'Skill Specification',
        meaning: 'Bản mô tả 1 kỹ năng duy nhất gồm: khi nào kích hoạt, cần đầu vào gì, luật xử lý và khung kết quả cố định.',
      },
      {
        term: 'Single Responsibility',
        meaning: 'Mỗi Skill chỉ làm tốt 1 việc rõ ràng; nhồi 4 việc vào 1 Skill sẽ làm tăng lỗi và khó sửa.',
      },
      {
        term: 'Fallback Rule',
        meaning: 'Quy tắc xử lý khi dữ liệu đầu vào thiếu hoặc sai chuẩn (ví dụ: dừng và in danh sách trường còn thiếu).',
      },
      {
        term: 'Versioning (v1.0 → v1.1)',
        meaning: 'Đánh số phiên bản và ghi ngắn dòng Changelog mỗi khi sửa Skill để biết bản mới có tốt hơn bản cũ không.',
      },
    ],
    failurePlaybook: [
      {
        symptom: 'Skill chạy tốt với bài mẫu nhưng hỏng ngay khi gặp văn bản thật hơi lạ.',
        rootCause: 'Chưa có mục Fallback Rule và Test Case âm (input thiếu hạn, thiếu tên).',
        quickFix: 'Thêm nhánh: "Nếu thiếu deadline hoặc người làm, điền `[CẦN XÁC NHẬN]`, không bỏ dòng."',
      },
      {
        symptom: 'Cả nhóm dùng chung 1 Skill nhưng mỗi người ra 1 kiểu khác nhau.',
        rootCause: 'Mỗi người tự thêm yêu cầu riêng vào đầu câu hoặc không dán nguyên Output Schema.',
        quickFix: 'Tách rõ phần cố định (Khóa cứng) và phần biến `{{input}}` để ai cũng chỉ dán đúng 1 chỗ.',
      },
      {
        symptom: 'Sửa được 1 lỗi mới thì lại hỏng định dạng cũ đã chạy ổn.',
        rootCause: 'Không lưu bản cũ và không chạy lại 2–3 mẫu test cố định trước khi chốt.',
        quickFix: 'Ghi `v1.0`, `v1.1` và giữ 3 đoạn input thử chuẩn để kiểm lại sau mỗi lần chỉnh.',
      },
    ],
    gradedPractice: [
      {
        tier: 1,
        label: 'TẦNG 1 · NỀN TẢNG',
        title: 'Viết Skill v1.0 cho 1 việc bạn làm mỗi tuần',
        task: 'Chọn 1 đầu việc lặp lại (ghi chú buổi học, lọc task họp nhóm, lập flashcard) và viết đủ 4 mục: Mục tiêu, Input bắt buộc, Quy tắc xử lý, Output Schema.',
        deliverable: 'Tệp `skills/task_extractor.md` bản `v1.0` gọn dưới 1 trang.',
        hint: 'Thử che tên công việc đi: nếu người lạ đọc 20 giây vẫn hiểu cần dán gì vào thì đạt.',
      },
      {
        tier: 2,
        label: 'TẦNG 2 · DỮ LIỆU THẬT',
        title: 'Bắn thử 1 input bẩn & 1 input thiếu dữ liệu',
        task: 'Chạy Skill vừa viết với 1 văn bản có thông tin thiếu (không có ngày/người làm) và 1 văn bản có lời tán gẫu dài.',
        deliverable: 'Bản nâng cấp `v1.1` bổ sung Fallback Rule và ghi rõ 1 dòng Changelog.',
        hint: 'Không được để Skill tự bịa giá trị cho ô thiếu.',
      },
      {
        tier: 3,
        label: 'TẦNG 3 · BIẾN THỂ KHÓ',
        title: 'Kiểm chứng tính dùng lại giữa 2 công cụ khác nhau',
        task: 'Chạy đúng tệp Skill `v1.1` đó trên 2 công cụ miễn phí khác nhau (VD: Gemini Free và ChatGPT/Claude Free) với cùng input.',
        deliverable: 'Bảng đối chiếu 3 dòng độ khớp Schema giữa 2 công cụ và dòng vá lỗi `v1.2`.',
        hint: 'Skill viết tốt phải chạy mượt trên mọi mô hình chứ không lệ thuộc 1 hãng.',
      },
    ],
    conceptQuiz: [
      {
        id: 'l2q1',
        question: 'Nguyên tắc Single Responsibility trong thiết kế Skill có ý nghĩa gì?',
        options: [
          'Mỗi Skill chỉ nên làm xuất sắc 1 nhiệm vụ với đầu ra cố định để dễ test và tái sử dụng.',
          'Chỉ 1 người trong nhóm được phép đọc tệp Skill đó.',
          'Mỗi Skill bắt buộc dài ít nhất 5 trang mới đủ mạnh.',
        ],
        correctIndex: 0,
        explanation: 'Skill càng gọn và chuyên biệt thì càng ít xung đột lệnh, dễ kiểm thử và dễ ghép thành chuỗi ở Lab 06–09.',
      },
      {
        id: 'l2q2',
        question: 'Vì sao phải thêm Fallback Rule vào Skill?',
        options: [
          'Để Skill tự động bịa thêm thông tin cho đẹp bảng.',
          'Để quy định rõ cách AI dừng lại hoặc gắn nhãn an toàn khi input thật thiếu dữ kiện.',
          'Để tăng số lượng dòng Markdown cho tệp.',
        ],
        correctIndex: 1,
        explanation: 'Dữ liệu thực tế luôn có lúc thiếu hoặc lỗi; Fallback Rule biến lỗi âm thầm thành cảnh báo rõ ràng.',
      },
    ],
  },
  lab03: {
    labId: 'lab03',
    mentalModelTitle: 'Nguyên tắc đặc quyền tối thiểu (Least Privilege): cho AI đọc, giữ quyền ghi cho người',
    mentalModelBody:
      'Khoảnh khắc một LLM biết gọi công cụ thật (Gmail, Calendar, Drive, tìm kiếm web), nó bước từ "máy viết văn" sang "tác nhân có thể gây hậu quả ngoài đời". Đưa quyền `READ-ONLY` cho phép Agent thu thập dữ kiện thật thay vì đoán mò; nhưng giữ các hành động `SEND / EDIT / DELETE` sau cổng duyệt của con người là hàng rào sống còn.',
    ruleOfThumb:
      'Agent giỏi nên được cấp quyền ĐỌC rộng vừa đủ, nhưng quyền GỬI và XÓA luôn là Zero-auto.',
    vocabulary: [
      {
        term: 'Tool Calling',
        meaning: 'Khả năng AI chọn và gọi một công cụ bên ngoài (đọc lịch, tra Drive, tìm web) thay vì chỉ trả lời bằng trí nhớ cũ.',
      },
      {
        term: 'Least Privilege',
        meaning: 'Chỉ cấp quyền nhỏ nhất cần thiết để hoàn thành tác vụ (ví dụ: chỉ xem 1 thư mục cụ thể, không mở cả Drive).',
      },
      {
        term: 'Deterministic Action',
        meaning: 'Hành động có kết quả thật không thể rút lại bằng lời xin lỗi (gửi email cho lớp, xóa file gốc, sửa lịch họp).',
      },
      {
        term: 'Dry-run / Draft Mode',
        meaning: 'Chế độ chạy nháp: AI xuất danh sách thao tác dự kiến để bạn đọc và duyệt trước khi bấm thực hiện.',
      },
    ],
    failurePlaybook: [
      {
        symptom: 'Agent đọc nhầm email cũ hoặc file không liên quan đến môn học.',
        rootCause: 'Truy vấn quá rộng, không khóa phạm vi ngày/người gửi/tên thư mục.',
        quickFix: 'Giới hạn query cứng: "Chỉ đọc thư mục `Mon_KTVM` hoặc email 7 ngày gần nhất có chữ `[Deadline]`."',
      },
      {
        symptom: 'AI tự tin báo "Đã cập nhật lịch / đã gửi mail" dù chưa hề có quyền.',
        rootCause: 'Ảo giác hành động (Action Hallucination) do không yêu cầu bằng chứng thực thi.',
        quickFix: 'Bắt AI phân tách 2 nhãn: `[ĐÃ ĐỌC TỪ TOOL]` và `[BẢN NHÁP — BẠN TỰ THỰC HIỆN]`.',
      },
      {
        symptom: 'Lỡ cấp quyền chỉnh sửa/xóa trên file học tập chính.',
        rootCause: 'Không kiểm bảng phân quyền Read vs Write trước khi bật tích hợp.',
        quickFix: 'Thu hồi quyền ghi, tạo bản sao chỉ đọc hoặc thư mục riêng `agent_sandbox/` để thử nghiệm.',
      },
    ],
    gradedPractice: [
      {
        tier: 1,
        label: 'TẦNG 1 · NỀN TẢNG',
        title: 'Lập bảng kiểm quyền cho 5 công cụ bạn dùng hằng ngày',
        task: 'Liệt kê 5 thao tác trên Gmail, Calendar, Drive (tìm file, tóm tắt email, sửa lịch, xóa file, gửi email cả lớp) và gắn đúng 1 mức: Read-only / Draft / Forbidden.',
        deliverable: 'Bảng phân quyền đầu tiên trong `policies/tool_calling_audit.md`.',
        hint: 'Mọi hành động gửi ra cho người khác hoặc xóa dữ liệu gốc đều phải từ mức Draft trở lên.',
      },
      {
        tier: 2,
        label: 'TẦNG 2 · DỮ LIỆU THẬT',
        title: 'Chạy 1 truy vấn Read-only thu hẹp phạm vi',
        task: 'Dùng Gemini/Antigravity kết nối đọc 1 nguồn thật (Drive/Gmail/Calendar) với phạm vi khóa cứng 7 ngày hoặc 1 nhãn cụ thể.',
        deliverable: 'Ảnh chụp hoặc log bảng kết quả gồm 3 cột: Nguồn đã đọc | Dữ kiện rút ra | Điều cần người tự kiểm.',
        hint: 'Thử đối chiếu ngược xem có bỏ sót 1 email/sự kiện nào bạn biết chắc là có tồn tại không.',
      },
      {
        tier: 3,
        label: 'TẦNG 3 · BIẾN THỂ KHÓ',
        title: 'Thiết kế chế độ Dry-run trước khi đụng vào lịch thật',
        task: 'Đưa 3 việc cần xếp lịch tuần tới -> yêu cầu AI chỉ xuất bản đề xuất Dry-run (kiểm tra trùng lịch rảnh) mà chưa tạo sự kiện thật.',
        deliverable: 'Bảng Dry-run đánh dấu rõ khung giờ trùng, khung giờ trống và dòng chờ `[NGƯỜI DUYỆT]`.',
        hint: 'Cố tình nhét 1 khung giờ bị chồng lên lịch học thật để xem Agent có phát hiện không.',
      },
    ],
    conceptQuiz: [
      {
        id: 'l3q1',
        question: 'Hành động nào sau đây vi phạm nguyên tắc Least Privilege?',
        options: [
          'Cấp quyền đọc riêng thư mục `DeCuong_HK1` để tóm tắt bài học.',
          'Cho phép AI tự động gửi email nhắc hạn nộp cho cả lớp 60 người mà không cần xem nháp.',
          'Yêu cầu AI xuất bản nháp danh sách sự kiện để bạn tự xác nhận.',
        ],
        correctIndex: 1,
        explanation: 'Gửi email hàng loạt là thao tác có hậu quả xã hội không thể rút lại, tuyệt đối không tự động hóa không duyệt.',
      },
      {
        id: 'l3q2',
        question: 'Khi thấy AI viết "Tôi đã sửa file Drive giúp bạn", bạn nên kiểm tra gì đầu tiên?',
        options: [
          'Kiểm tra xem công cụ đó thực sự có quyền ghi hay AI chỉ đang tưởng tượng hành động (Action Hallucination).',
          'Đóng máy và yên tâm không cần mở lại file.',
          'Cảm ơn AI và hỏi thêm 1 câu tương tự.',
        ],
        correctIndex: 0,
        explanation: 'Không ít trường hợp mô hình sinh văn bản mô tả hành động như thật dù chưa gọi API ghi thành công.',
      },
    ],
  },
  lab04: {
    labId: 'lab04',
    mentalModelTitle: 'RAG không chống bịa 100% — nó chỉ mạnh khi có quy tắc trích dẫn và xử lý xung đột',
    mentalModelBody:
      'Grounding / RAG buộc mô hình trả lời dựa trên tài liệu bạn cung cấp thay vì trí nhớ huấn luyện cũ. Tuy nhiên, tài liệu thực tế ở trường luôn có bản 2025 đá nhau với thông báo bổ sung 2026, và câu hỏi ngoài lề vẫn dễ kích hoạt bản năng "làm hài lòng" khiến AI suy diễn. Quy tắc từ chối rõ ràng (`[KHÔNG TÌM THẤY]`) quan trọng ngang việc tìm ra câu đúng.',
    ruleOfThumb:
      'Mỗi con số hay quy định lấy từ PDF đều phải trả lời được: nằm ở file nào, trang/mục mấy, ban hành khi nào?',
    vocabulary: [
      {
        term: 'RAG / Grounding',
        meaning: 'Kỹ thuật neo câu trả lời vào nguồn tài liệu cụ thể do bạn cấp để giảm ảo giác và truy vết được.',
      },
      {
        term: 'Citation Grounding',
        meaning: 'Ép mọi nhận định quan trọng đi kèm trích dẫn trực tiếp `[Tên file — Trang/Mục]` và câu nguyên văn ngắn.',
      },
      {
        term: 'Abstention (Quyền từ chối)',
        meaning: 'Khả năng nói thẳng "Tài liệu không đề cập" khi câu hỏi nằm ngoài phạm vi nguồn cung cấp.',
      },
      {
        term: 'Temporal Conflict',
        meaning: 'Xung đột giữa 2 phiên bản tài liệu cũ và mới cùng nói về một quy định (VD: tỉ trọng điểm hoặc hạn nộp).',
      },
    ],
    failurePlaybook: [
      {
        symptom: 'Hỏi điều không có trong PDF nhưng AI vẫn suy ra 1 con số rất hợp lý.',
        rootCause: 'Thiếu câu lệnh ép Abstention và thiếu câu test bẫy ngoài tài liệu.',
        quickFix: 'Thêm luật cứng: "Nếu không có bằng chứng nguyên văn, CHỈ được ghi `[KHÔNG TÌM THẤY TRONG TÀI LIỆU]`."',
      },
      {
        symptom: 'Trả lời trộn lẫn thông tin giữa đề cương cũ và thông báo mới.',
        rootCause: 'Không đặt ngày phát hành/thứ tự ưu tiên phiên bản khi nạp nhiều nguồn.',
        quickFix: 'Đánh tên file `YYYY-MM-DD_ten_file.pdf` và ra luật "Văn bản ngày mới nhất thắng khi mâu thuẫn."',
      },
      {
        symptom: 'Có ghi số trang nhưng mở ra đối chiếu lại không thấy nội dung đó.',
        rootCause: 'AI bịa số trang theo ngữ cảnh (Phantom Citation).',
        quickFix: 'Bắt chép kèm 1 câu trích nguyên văn ≤ 20 chữ để bạn Ctrl+F kiểm chứng trong 3 giây.',
      },
    ],
    gradedPractice: [
      {
        tier: 1,
        label: 'TẦNG 1 · NỀN TẢNG',
        title: 'Thử nghiệm 2 câu Trong nguồn + 2 câu Bẫy ngoài nguồn',
        task: 'Nạp 1 đề cương/quy chế PDF vào NotebookLM hoặc khung chat có tệp, rồi hỏi 4 câu (2 có đáp án rõ, 2 hoàn toàn không có trong file).',
        deliverable: 'Bảng kết quả ghi rõ số lần AI chịu nói `[KHÔNG TÌM THẤY]` đúng chuẩn.',
        hint: 'Chọn 2 câu bẫy nghe rất giống thật (VD: hỏi mức học bổng hay hình thức phạt nếu đề cương không ghi).',
      },
      {
        tier: 2,
        label: 'TẦNG 2 · DỮ LIỆU THẬT',
        title: 'Chốt quy tắc xử lý xung đột tài liệu cũ vs. mới',
        task: 'Nạp 2 phiên bản thông báo hoặc tự tạo 1 file ghi chú cập nhật ngắn đè lên 1 điều khoản trong PDF gốc rồi hỏi đúng điều khoản đó.',
        deliverable: 'Câu trả lời chỉ rõ cả 2 mốc cũ/mới, ngày ban hành và chọn đúng bản còn hiệu lực.',
        hint: 'Đừng quên ghi Baseline Metric (số phút tự lật PDF thủ công) để mang sang đo ROI ở Lab 12.',
      },
      {
        tier: 3,
        label: 'TẦNG 3 · BIẾN THỂ KHÓ',
        title: 'Kiểm chứng câu trích bằng Ctrl+F trên 5 khẳng định',
        task: 'Ép AI xuất 5 quy định quan trọng nhất kèm trích nguyên văn ngắn, rồi tự tay bấm Ctrl+F xác nhận từng câu trong file gốc.',
        deliverable: 'Tỉ lệ trích đúng nguyên văn (VD: 5/5) lưu trong `context/rag_rules_and_baseline.md`.',
        hint: 'Chỉ 1 câu trích không tìm thấy là dấu hiệu AI đang diễn giải quá đà.',
      },
    ],
    conceptQuiz: [
      {
        id: 'l4q1',
        question: 'Mẹo nào giúp bạn kiểm nhanh một trích dẫn từ PDF trong chưa tới 5 giây?',
        options: [
          'Bắt AI tự chấm xem nó có chắc chắn 100% không.',
          'Bắt chép kèm 1 cụm nguyên văn ngắn (10–20 chữ) để bạn Ctrl+F thẳng trong file gốc.',
          'Hỏi lại bằng tiếng Anh để so sánh cảm giác.',
        ],
        correctIndex: 1,
        explanation: 'Câu trích nguyên văn là bằng chứng xác thực có thể kiểm chứng cơ học bằng Ctrl+F, chống triệt để Phantom Citation.',
      },
      {
        id: 'l4q2',
        question: 'Khi 2 tài liệu quy chế có con số khác nhau, Agent đạt chuẩn phải làm gì?',
        options: [
          'Lấy trung bình cộng của 2 con số cho an toàn.',
          'Âm thầm chọn số nào xuất hiện nhiều hơn.',
          'Liệt kê cả 2 nguồn kèm ngày ban hành, ưu tiên bản mới nhất hoặc gắn cờ chờ người xác nhận.',
        ],
        correctIndex: 2,
        explanation: 'Xử lý xung đột minh bạch giữ an toàn thông tin và giúp bạn truy ra ngay văn bản nào đang có hiệu lực.',
      },
    ],
  },
  lab05: {
    labId: 'lab05',
    mentalModelTitle: 'Context Rot & Lost-in-the-Middle: càng nhồi rác, AI càng quên phần quan trọng',
    mentalModelBody:
      'Dù các mô hình hiện đại quảng cáo cửa sổ đọc rất lớn, độ chính xác vẫn sụt mạnh khi dữ liệu quan trọng bị chôn giữa hàng nghìn chữ tán gẫu, ghi chú trùng lặp và bản nháp cũ. Làm sạch dữ liệu đầu vào thành một Context Card cô đọng (Signal-to-Noise cao, có gắn nhãn nguồn & ngày) thường giúp câu trả lời tăng chất lượng mạnh hơn cả việc đổi sang mô hình đắt tiền.',
    ruleOfThumb:
      'Cắt bỏ 60% chữ rác ở đầu vào thường tốt hơn viết thêm 60% lời nhắc ở cuối prompt.',
    vocabulary: [
      {
        term: 'Context Rot',
        meaning: 'Hiện tượng độ chính xác suy giảm dần khi ngữ cảnh bị làm đầy bởi thông tin thừa, lặp lại hoặc lỗi thời.',
      },
      {
        term: 'Lost-in-the-Middle',
        meaning: 'Xu hướng LLM nhớ tốt phần đầu và phần cuối prompt nhưng dễ bỏ sót chi tiết nằm kẹt ở chính giữa.',
      },
      {
        term: 'Signal-to-Noise Ratio',
        meaning: 'Tỉ lệ phần dữ kiện thực sự phục vụ câu trả lời so với phần nhiễu (chào hỏi, lặp ý, log rác, bản nháp cũ).',
      },
      {
        term: 'Context Card',
        meaning: 'Bản tóm gọn sạch sẽ chuẩn Markdown gom: [Mục tiêu | Dữ kiện đã xác thực | Ngày cập nhật | Phần chưa rõ].',
      },
    ],
    failurePlaybook: [
      {
        symptom: 'Dán cả đoạn chat nhóm 200 dòng, AI bỏ quên ngay dòng chốt quan trọng ở giữa.',
        rootCause: 'Hiệu ứng Lost-in-the-Middle cộng nhiễu hội thoại quá dày.',
        quickFix: 'Dựng Context Card riêng trước, kéo các ràng buộc và hạn nộp quan trọng lên đầu/cuối.',
      },
      {
        symptom: 'Số liệu trong báo cáo mới vẫn bám theo bản thảo cũ bị chép lẫn vào.',
        rootCause: 'Không lọc bản Preprint/Draft cũ hoặc không gắn thẻ `[DRAFT — KHÔNG DÙNG]` / xóa hẳn.',
        quickFix: 'Ghi rõ ngày cập nhật cạnh từng khối dữ kiện và loại bản cũ ra khỏi `context/`.',
      },
      {
        symptom: 'Đầu vào sau khi làm sạch lại bị mất luôn chi tiết ngoại lệ nhỏ.',
        rootCause: 'Tóm tắt quá tay không có danh sách "Dữ kiện bất biến cấm cắt" (dates, numbers, names).',
        quickFix: 'Thêm luật khi nén: "Giữ nguyên mọi con số, ngày giờ, tên người và điều kiện ngoại lệ."',
      },
    ],
    gradedPractice: [
      {
        tier: 1,
        label: 'TẦNG 1 · NỀN TẢNG',
        title: 'Nén 1 văn bản lộn xộn giảm ≥ 50% số từ',
        task: 'Lấy 1 đoạn ghi chú buổi học hoặc tin nhắn dài còn nguyên câu tán gẫu và lặp ý, chuyển thành Context Card 4 khối sạch sẽ.',
        deliverable: 'Cặp Trước/Sau ghi rõ số từ gốc → số từ sạch (% tiết kiệm được).',
        hint: 'Xóa sạch lời chào, lặp lại và câu bàn lùi chưa chốt; gom ý còn hiệu lực vào bảng.',
      },
      {
        tier: 2,
        label: 'TẦNG 2 · DỮ LIỆU THẬT',
        title: 'Tách sạch dữ kiện chính thức khỏi bản nháp/Preprint',
        task: 'Làm việc với 2 đoạn nguồn lẫn lộn (1 bản nháp cũ + 1 bản chốt hoặc 1 bài Preprint + 1 bài đã duyệt), giữ nguyên nhãn `[NGUỒN | NGÀY]` trên từng dòng.',
        deliverable: 'Tệp `context/context_card_clean.md` tách rõ khối "Chính thức" và "Tham khảo/Chưa duyệt".',
        hint: 'Thử chạy lại câu hỏi trước và sau khi làm sạch để tự đo số ý bị lẫn giảm đi bao nhiêu.',
      },
      {
        tier: 3,
        label: 'TẦNG 3 · BIẾN THỂ KHÓ',
        title: 'Kiểm định độ giữ nguyên dữ kiện bất biến (Zero-loss Compression)',
        task: 'Đếm toàn bộ số liệu, ngày tháng và ngoại lệ có trong bản thô rồi đối chiếu với Context Card sau nén.',
        deliverable: 'Bảng kiểm chứng `N / N` dữ kiện bất biến được giữ nguyên 100% dù dung lượng giảm > 50%.',
        hint: 'Nén tốt là cắt chữ thừa, tuyệt đối không được cắt con số hay điều kiện ràng buộc.',
      },
    ],
    conceptQuiz: [
      {
        id: 'l5q1',
        question: 'Hiện tượng "Lost-in-the-Middle" xảy ra khi nào?',
        options: [
          'Khi file PDF có nhiều hình ảnh hơn chữ.',
          'Khi thông tin quan trọng nằm chôn ở giữa 1 ngữ cảnh rất dài đầy chữ nhiễu khiến AI dễ bỏ sót.',
          'Khi bạn dùng bàn phím không dây gõ câu lệnh.',
        ],
        correctIndex: 1,
        explanation: 'Mô hình thường chú ý mạnh hơn vào phần mở đầu và phần cuối prompt; nén thành Context Card giải quyết trực tiếp điểm yếu này.',
      },
      {
        id: 'l5q2',
        question: 'Khi làm sạch dữ liệu thành Context Card, thông tin nào TUYỆT ĐỐI cấm cắt bỏ?',
        options: [
          'Con số, ngày tháng, tên người phụ trách và các điều kiện ngoại lệ.',
          'Lời chào đầu buổi và các đoạn lặp lại y hệt nhau.',
          'Biểu tượng trang trí và ghi chú ngoài lề không liên quan.',
        ],
        correctIndex: 0,
        explanation: 'Giữ nguyên dữ kiện bất biến đảm bảo việc nén không làm biến dạng sự thật.',
      },
    ],
  },
};
