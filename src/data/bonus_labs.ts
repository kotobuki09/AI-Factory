export type BonusLabId = 'model-pick' | 'prompt-debug' | 'chat-to-schema' | 'stranger-test';

export interface BonusLabDefinition {
  id: BonusLabId;
  code: string;
  title: string;
  englishSubtitle: string;
  level: 2 | 3 | 4;
  duration: string;
  accent: string;
  softBg: string;
  whyItMatters: string;
  summary: string;
  trackA: {
    label: string;
    prompt: string;
    symptom: string;
  };
  trackB: {
    label: string;
    prompt: string;
    result: string;
  };
  handsOnTask: {
    scenario: string;
    constraint: string;
    passCriteria: string;
  };
  artifactPath: string;
  artifactContent: string;
  checks: [string, string, string];
}

export interface ModelMatchQuestion {
  id: string;
  task: string;
  recommended: 'NotebookLM' | 'Gemini Free' | 'Claude Free' | 'ChatGPT Free';
  reason: string;
}

export interface PromptBugCase {
  id: string;
  title: string;
  brokenPrompt: string;
  bugs: { id: string; label: string; fix: string }[];
  fixedPrompt: string;
}

export const BONUS_LABS: BonusLabDefinition[] = [
  {
    id: 'model-pick',
    code: 'PHỤ 01',
    title: 'So sánh & chọn đúng công cụ miễn phí theo việc',
    englishSubtitle: 'Model Selection & Free-Tier Quota Strategy',
    level: 2,
    duration: '15 phút',
    accent: '#1E40AF',
    softBg: '#EFF6FF',
    whyItMatters:
      'Cùng một đề bài nhưng chạy sai công cụ miễn phí rất dễ hết lượt sớm, cắt cụt văn bản dài hoặc mất nguồn trích dẫn.',
    summary:
      'Thử cùng một yêu cầu thật trên 2 công cụ miễn phí khác nhau (NotebookLM, Gemini Free, Claude Free, ChatGPT Free) để lập bảng phân công rõ việc nào giao cho công cụ nào.',
    trackA: {
      label: 'A · Dùng 1 công cụ cho mọi việc',
      prompt: 'Quăng 6 file PDF bài giảng dài 200 trang vào khung chat thường rồi bảo: tóm tắt toàn bộ và giữ nguyên số trang.',
      symptom: 'Quá tải ngữ cảnh, trả lời chung chung, mất số trang gốc và nhanh chạm giới hạn tin nhắn miễn phí.',
    },
    trackB: {
      label: 'B · Chia việc đúng thế mạnh từng công cụ',
      prompt: `[BÀI THỬ SO SÁNH — {{topic}}]
Chạy y hệt 1 yêu cầu trên 2 công cụ miễn phí bạn đang có:
- Nhiệm vụ: Rút 5 ý chính kèm đúng nguồn/mục gốc từ tài liệu {{topic}}, sau đó xuất bảng 3 cột: Ý chính | Bằng chứng gốc | Chỗ chưa rõ.

Ghi lại 3 số liệu thật sau khi chạy:
1. Số lần phải nhắc lại để giữ đúng định dạng.
2. Số trích dẫn có thật / tổng trích dẫn.
3. Có chạm giới hạn lượt/độ dài hay không.`,
      result: 'Có ngay bảng phân vai rõ ràng: công cụ nào chuyên đọc PDF nguồn, công cụ nào mạnh viết/chỉnh cấu trúc, công cụ nào dùng cho bảng biểu.',
    },
    handsOnTask: {
      scenario:
        'Chọn 1 tài liệu học tập thật dài ít nhất 10 trang hoặc 1 bộ ghi chú bài giảng của bạn.',
      constraint:
        'Chạy cùng 1 prompt trên tối thiểu 2 công cụ miễn phí khác nhau, không sửa câu chữ giữa 2 lần chạy.',
      passCriteria:
        'Điền đủ bảng chấm 3 tiêu chí (Đúng nguồn, Đúng khung, Số lượt sửa) và chốt được công cụ mặc định cho dự án.',
    },
    artifactPath: 'notes/TOOL_MATRIX.md',
    artifactContent: `# BẢNG CHỌN CÔNG CỤ MIỄN PHÍ — {{topic}}
Sinh viên: {{studentName}}

| Loại việc | Công cụ ưu tiên | Lý do chọn | Giới hạn cần né |
| --- | --- | --- | --- |
| Đọc nhiều PDF, bám trích dẫn trang | NotebookLM | Gắn trực tiếp nguồn từng đoạn | Yếu khi tạo file/bảng phức tạp |
| Tài liệu dài, đa phương tiện | Gemini Free | Cửa sổ đọc rộng, nhanh | Cần nhắc chặt định dạng |
| Viết rõ ràng, sửa cấu trúc prompt | Claude Free | Tuân thủ khung & giọng tự nhiên | Giới hạn số lượt ngắn hơn |
| Hỏi đáp nhanh, tạo khung/bảng | ChatGPT Free | Linh hoạt cho tác vụ nhỏ hằng ngày | Dễ bịa chi tiết nếu thiếu nguồn |

## Kết quả thử thật của tôi
- Công cụ A đã test: ... (Đúng nguồn: .../5 | Sửa lại: ... lần)
- Công cụ B đã test: ... (Đúng nguồn: .../5 | Sửa lại: ... lần)
- Quyết định mặc định: ...`,
    checks: [
      'Hoàn thành bài chọn công cụ cho 4 tình huống ở mô phỏng phía trên.',
      'Chạy cùng 1 prompt thật trên ít nhất 2 công cụ miễn phí khác nhau.',
      'Ghi lại kết quả chấm vào notes/TOOL_MATRIX.md và chốt công cụ chính.',
    ],
  },
  {
    id: 'prompt-debug',
    code: 'PHỤ 02',
    title: 'Bắt bệnh & sửa lại Prompt đang bị lỗi',
    englishSubtitle: 'Prompt Debugging & Refactoring',
    level: 3,
    duration: '18 phút',
    accent: '#0D766E',
    softBg: '#ECFEFC',
    whyItMatters:
      'Ngoài đời hiếm khi viết đúng ngay từ đầu. Kỹ năng thực tế nhất là nhìn ra chỗ nào trong prompt gây trả lời lệch rồi sửa đúng điểm đó thay vì viết lại từ đầu.',
    summary:
      'Chẩn đoán 3 loại lỗi hay gặp nhất trong câu lệnh dài (mâu thuẫn ràng buộc, nhồi nhiều việc, thiếu điều kiện dừng) và thực hành rút gọn + tái cấu trúc prompt thật của bạn.',
    trackA: {
      label: 'A · Càng sai càng viết dài thêm',
      prompt: 'Hãy viết báo cáo {{topic}} thật ngắn gọn dưới 150 chữ nhưng phải phân tích đầy đủ tất cả góc độ, có ví dụ chi tiết, bảng số liệu và giải thích cho người mới hiểu ngay.',
      symptom: 'Mâu thuẫn cứng giữa "150 chữ" và "phân tích đầy đủ + ví dụ + bảng", khiến AI bỏ bớt ý ngẫu nhiên.',
    },
    trackB: {
      label: 'B · Tách lỗi & sửa đúng 1 lần',
      prompt: `[BẢN SỬA PROMPT — {{topic}}]
1. Mục tiêu duy nhất: Tóm tắt 3 ý cốt lõi nhất của {{topic}} cho người mới bắt đầu.
2. Định dạng & độ dài: 1 bảng 3 dòng (Ý chính | Ví dụ 1 câu | Sai lầm hay gặp), tối đa 220 chữ.
3. Loại trừ: Chưa cần lịch sử hình thành hay phần mở đầu chào hỏi.
4. Khi thiếu dữ kiện: Ghi [THIẾU DỮ LIỆU], không tự suy diễn.`,
      result: 'Không còn lệnh đá nhau; AI xuất đúng bảng gọn trong 1 lượt chạy duy nhất.',
    },
    handsOnTask: {
      scenario:
        'Lấy lại 1 prompt cũ bạn từng hỏi AI mà thấy kết quả dở hoặc phải sửa quá 3 lần.',
      constraint:
        'Khoanh tròn đúng 2 lỗi cụ thể (mâu thuẫn, quá mơ hồ, hoặc thiếu giới hạn đầu ra) trước khi viết bản mới.',
      passCriteria:
        'So sánh đầu ra bản cũ vs bản sửa cạnh nhau: bản mới giảm ít nhất 50% độ dài thừa hoặc bỏ sạch phần bịa.',
    },
    artifactPath: 'prompts/DEBUG_LOG.md',
    artifactContent: `# NHẬT KÝ SỬA PROMPT — {{topic}}
Sinh viên: {{studentName}} | Công cụ: {{tool}}

## 1. Prompt cũ bị lỗi
\`\`\`
(Dán câu lệnh cũ của bạn vào đây)
\`\`\`

## 2. Lỗi đã bắt được
- [ ] Mâu thuẫn yêu cầu (VD: vừa ngắn gọn vừa đầy đủ mọi góc độ)
- [ ] Nhồi nhiều nhiệm vụ khác loại vào 1 lượt
- [ ] Không quy định định dạng đầu ra
- [ ] Thiếu lệnh cấm / cách xử lý khi thiếu dữ kiện

## 3. Prompt đã sửa
\`\`\`
(Dán bản sửa gọn sạch)
\`\`\`

## 4. Kết quả đo lại
- Số lượt phải chỉnh lại: từ ... lần -> ... lần`,
    checks: [
      'Tìm đúng các lỗi ẩn trong 2 ca Prompt hỏng ở bộ mô phỏng.',
      'Lấy 1 prompt cũ của chính bạn và chỉ rõ ít nhất 2 nguyên nhân gây lỗi.',
      'Lưu cặp Trước / Sau vào prompts/DEBUG_LOG.md và kiểm chứng lại đầu ra.',
    ],
  },
  {
    id: 'chat-to-schema',
    code: 'PHỤ 03',
    title: 'Biến tin nhắn nhóm lộn xộn thành Bảng & JSON sạch',
    englishSubtitle: 'Unstructured Chat → Clean CSV / JSON Schema',
    level: 3,
    duration: '15 phút',
    accent: '#C8431B',
    softBg: '#FFF3EE',
    whyItMatters:
      'Dữ liệu thật ở trường hiếm khi ở sẵn dạng bảng đẹp — nó nằm rải rác trong tin nhắn Zalo, email chuyển tiếp và ghi chú vội.',
    summary:
      'Rút toàn bộ đầu việc, người phụ trách, hạn nộp và thông tin còn thiếu từ 1 đoạn chat nhóm rối rắm sang định dạng bảng Markdown hoặc JSON dùng lại được ngay.',
    trackA: {
      label: 'A · Bảo tóm tắt tin nhắn chung chung',
      prompt: 'Tóm tắt đoạn chat nhóm về {{topic}} này giúp mình.',
      symptom: 'Ra 1 đoạn văn dài đọc lại vẫn phải tự tìm ai làm gì, bỏ sót câu "hình như dời sang thứ 6" và mất tên người chưa nhận việc.',
    },
    trackB: {
      label: 'B · Ép khung dữ liệu chặt + gắn cờ thiếu thông tin',
      prompt: `[CHUYỂN TIN NHẮN THÀNH BẢNG CHUẨN — {{topic}}]
Chỉ trích xuất thông tin CÓ TRONG đoạn tin nhắn sau, bỏ qua câu tán gẫu:
- Trả về đúng 2 khối:
  1) Bảng Markdown: | Mã | Việc cần làm | Người làm | Hạn nộp | Trạng thái |
  2) Mảng JSON cùng dữ liệu gồm các khóa: id, task, owner, deadline, status.
- Quy tắc cứng:
  * Thiếu người làm -> ghi "CHƯA PHÂN CÔNG"
  * Hạn nộp chưa chốt / nói mơ hồ ("tầm cuối tuần") -> ghi "CẦN XÁC NHẬN"
  * Khi 1 việc bị đổi hạn ở tin nhắn sau, chỉ giữ hạn MỚI NHẤT và ghi chú ngắn.`,
      result: 'Dán thẳng được vào Notion, Google Sheets hoặc file `STATE.md` của Agent mà không mất dữ kiện.',
    },
    handsOnTask: {
      scenario:
        'Copy 15–30 dòng tin nhắn họp nhóm, thông báo lớp học hoặc ghi chú cá nhân thật của bạn (xóa tên riêng nhạy cảm nếu cần).',
      constraint:
        'Cố tình để lại ít nhất 1 đầu việc bị đổi hạn giữa chừng và 1 đầu việc chưa ai nhận.',
      passCriteria:
        'Bảng đầu ra cập nhật đúng hạn mới nhất, gắn đúng "CHƯA PHÂN CÔNG" / "CẦN XÁC NHẬN" và JSON không lỗi cú pháp.',
    },
    artifactPath: 'context/CHAT_TO_SCHEMA.md',
    artifactContent: `# CHUYỂN ĐỔI GHI CHÚ THÔ → BẢNG & JSON — {{topic}}
Sinh viên: {{studentName}}

## Khung chuẩn đầu ra
\`\`\`json
[
  {
    "id": "T01",
    "task": "Mô tả đầu việc ngắn gọn",
    "owner": "CHƯA PHÂN CÔNG",
    "deadline": "CẦN XÁC NHẬN",
    "status": "pending",
    "note": "Ghi nếu có thay đổi từ tin nhắn mới hơn"
  }
]
\`\`\`

## Kiểm tra nhanh sau khi xuất
- [ ] Tổng số đầu việc khớp tin nhắn gốc.
- [ ] Các dòng đổi hạn đã lấy tin nhắn MỚI NHẤT.
- [ ] Không có tên người hay ngày nào do AI tự bịa.`,
    checks: [
      'Thử cả chế độ Bảng Markdown và JSON trong bộ trích xuất tin nhắn mẫu.',
      'Chạy prompt ép khung trên 1 đoạn chat nhóm hoặc ghi chú thật của bạn.',
      'Tự kiểm tay xem các việc đổi hạn và việc chưa ai nhận đã đánh dấu đúng chưa.',
    ],
  },
  {
    id: 'stranger-test',
    code: 'PHỤ 04',
    title: 'Đưa người ngoài dùng thử & viết Case Study 1 trang',
    englishSubtitle: 'Blind Usability Test & Portfolio Case Study',
    level: 4,
    duration: '20 phút',
    accent: '#A91D3A',
    softBg: '#FFF1F3',
    whyItMatters:
      'Người tự dựng Agent luôn nghĩ hướng dẫn của mình dễ hiểu — chỉ đến khi bạn cùng lớp bấm dùng thử mới lộ hết chỗ khó dùng.',
    summary:
      'Mời 1 người bạn dùng thử bộ prompt/Agent của bạn trong im lặng (không giải thích miệng), ghi lại đúng 3 điểm vấp để vá lại, rồi đóng gói thành 1 trang Case Study rõ số liệu.',
    trackA: {
      label: 'A · Tự test một mình rồi nộp bài',
      prompt: 'Nhìn mình mở Agent và demo cho xem này, chỉ cần gõ kiểu này là nó ra ngay.',
      symptom: 'Khi nộp cho giảng viên hoặc gửi bạn khác tự chạy, người đọc không biết dán file vào đâu và nhận kết quả lệch hoàn toàn.',
    },
    trackB: {
      label: 'B · Test im lặng + Ghi nhật ký vấp (Friction Log)',
      prompt: `[CASE STUDY 1 TRANG — {{topic}}]
Dựa trên nhật ký chạy thử thật với người dùng mới bên dưới, hãy viết tóm tắt 1 trang ngắn gọn (dưới 300 chữ) gồm đúng 4 mục:
1. Vấn đề trước khi có Agent (mất bao nhiêu phút / hay sai gì).
2. Cách giải quyết (cấu trúc tệp & công cụ miễn phí đã dùng).
3. 3 điểm người thử mới bị vấp và cách tôi đã vá.
4. Kết quả đo Trước vs. Sau (chỉ dùng số tôi cung cấp, không bịa thêm).`,
      result: 'Tạo ra bản Case Study trung thực, có bằng chứng người dùng thật để gắn vào CV hoặc trình bày cuối kỳ.',
    },
    handsOnTask: {
      scenario:
        'Đưa thư mục hoặc prompt hoàn chỉnh cho 1 bạn cùng lớp dùng thử mà bạn ngồi yên quan sát trong 5 phút.',
      constraint:
        'Cấm nhắc miệng khi bạn ấy hỏi "bấm chỗ nào?" hoặc "dán cái gì?" — ghi lại đúng câu hỏi đó thành điểm vấp.',
      passCriteria:
        'Sửa dứt điểm ít nhất 2 điểm vấp trong hướng dẫn/README và xuất xong Case Study 1 trang không phóng đại số liệu.',
    },
    artifactPath: 'CASE_STUDY.md',
    artifactContent: `# CASE STUDY: {{topic}}
Người thực hiện: {{studentName}} | Công cụ: {{tool}}

## 1. Vấn đề thực tế
- Việc lặp lại gây tốn giờ: ...
- Thời gian làm tay ban đầu: ... phút/lần

## 2. Cách giải quyết
- Đầu vào: ...
- Quy trình chính (ngắn gọn 3 bước): ...

## 3. Nhật ký người lạ dùng thử (Blind Test)
| Thời điểm | Điểm bạn ấy bị vấp / hiểu nhầm | Cách tôi đã sửa |
| --- | --- | --- |
| Phút ... | ... | ... |
| Phút ... | ... | ... |
| Phút ... | ... | ... |

## 4. Kết quả Trước vs. Sau
- Thời gian: ... phút -> ... phút/lần
- Tỉ lệ dùng được ngay: ...%
- Việc vẫn cần người tự duyệt: ...`,
    checks: [
      'Ghi lại ít nhất 3 điểm vấp cụ thể vào bảng nhật ký dùng thử.',
      'Cập nhật lại hướng dẫn hoặc câu lệnh để vá ít nhất 2 điểm vấp.',
      'Tải và hoàn thiện CASE_STUDY.md bằng số liệu thật của chính bạn.',
    ],
  },
];

export const MODEL_MATCH_QUESTIONS: ModelMatchQuestion[] = [
  {
    id: 'm1',
    task: 'Hỏi đáp trên 8 file PDF đề cương môn học và cần bấm nhảy về đúng trang gốc của từng câu trả lời.',
    recommended: 'NotebookLM',
    reason: 'NotebookLM neo trực tiếp từng ý vào đoạn trích PDF gốc nên giảm rủi ro bịa trang.',
  },
  {
    id: 'm2',
    task: 'Đọc 1 bản ghi dài kèm ảnh chụp slide bảng trắng hoặc tài liệu đa định dạng trong 1 lần gửi.',
    recommended: 'Gemini Free',
    reason: 'Xử lý đầu vào dài và đọc tốt nội dung pha trộn văn bản + ảnh chụp slide.',
  },
  {
    id: 'm3',
    task: 'Chỉnh sửa giọng văn báo cáo thật tự nhiên, giữ nguyên cấu trúc Markdown chặt chẽ mà không bị sáo rỗng.',
    recommended: 'Claude Free',
    reason: 'Bám sát định dạng hướng dẫn và viết tiếng Việt tự nhiên, ít cụm từ khuôn mẫu.',
  },
  {
    id: 'm4',
    task: 'Tạo nhanh khung bảng kiểm, chuyển đổi nhỏ và phác thảo ý tưởng lặp lại nhiều lần trong ngày.',
    recommended: 'ChatGPT Free',
    reason: 'Tốc độ phản hồi ổn định, tiện cho tác vụ nhỏ và phác thảo nhanh hằng ngày.',
  },
];

export const PROMPT_BUG_CASES: PromptBugCase[] = [
  {
    id: 'b1',
    title: 'Ca 01: Prompt báo cáo nhóm tự mâu thuẫn',
    brokenPrompt:
      'Viết báo cáo nghiên cứu thật đầy đủ tất cả số liệu, ví dụ thực tế, giải thích từng thuật ngữ nhưng phải ngắn gọn dưới 120 chữ và thật chuyên nghiệp.',
    bugs: [
      {
        id: 'contradiction',
        label: 'Lệnh đá nhau ("đầy đủ mọi số liệu + ví dụ" vs "dưới 120 chữ")',
        fix: 'Chọn 1 ưu tiên duy nhất: tóm tắt 3 ý cốt lõi hoặc tăng trần lên 350–450 chữ.',
      },
      {
        id: 'vague',
        label: 'Tính từ mơ hồ ("thật chuyên nghiệp") không có tiêu chí đo',
        fix: 'Thay bằng chuẩn cụ thể: bảng 3 cột, xưng hô trung lập, không câu mở đầu chào hỏi.',
      },
      {
        id: 'no_missing_rule',
        label: 'Không dặn cách xử lý khi thiếu số liệu gốc',
        fix: 'Thêm lệnh: chỗ chưa có số liệu ghi [THIẾU DỮ LIỆU], cấm tự ước lượng.',
      },
    ],
    fixedPrompt: `Tóm tắt 3 phát hiện chính từ dữ liệu tôi dán bên dưới cho buổi họp nhóm 5 phút.
- Định dạng: Bảng 3 cột [Phát hiện | Con số gốc | Việc cần làm].
- Độ dài: Tối đa 220 chữ, bỏ câu chào mở đầu.
- Thiếu số liệu -> ghi [THIẾU DỮ LIỆU], không tự ước lượng.`,
  },
  {
    id: 'b2',
    title: 'Ca 02: Nhồi 4 việc khác nhau vào 1 lượt chat',
    brokenPrompt:
      'Đọc tin nhắn Zalo lớp này, sửa lại lịch học, soạn email xin phép giảng viên, lên checklist ôn thi rồi làm luôn 10 câu trắc nghiệm giúp mình nhé.',
    bugs: [
      {
        id: 'overload',
        label: 'Gộp 4 đầu việc khác hẳn nhau vào 1 câu lệnh',
        fix: 'Tách thành 2–3 lượt riêng: (1) trích xuất lịch/dữ kiện -> duyệt -> (2) mới soạn email và câu hỏi.',
      },
      {
        id: 'no_role_audience',
        label: 'Email gửi giảng viên nhưng thiếu ngữ cảnh môn/lớp và giọng điệu',
        fix: 'Nêu rõ lý do vắng mặt, tên học phần và yêu cầu bản nháp lịch sự dưới 120 chữ.',
      },
      {
        id: 'no_output_order',
        label: 'Không khóa thứ tự ưu tiên khi tin nhắn có lịch cũ lẫn mới',
        fix: 'Chỉ định rõ: lấy mốc giờ ở tin nhắn mới nhất và đánh dấu [CẦN XÁC NHẬN] nếu mơ hồ.',
      },
    ],
    fixedPrompt: `Chỉ làm Bước 1 (chưa soạn email hay câu trắc nghiệm):
Từ đoạn tin nhắn dưới đây, lọc ra bảng lịch học/hạn nộp mới nhất:
| Môn / Việc | Ngày giờ mới nhất | Trạng thái (Đã chốt / CẦN XÁC NHẬN) |
Chỉ dùng mốc từ tin nhắn sau cùng nếu có thay đổi.`,
  },
];

export const RAW_MESSY_CHAT_SAMPLE = `[08:12] Minh: Ê tuần này nộp báo cáo slide vào thứ 5 nha mn
[08:14] Lan: Để t làm phần phân tích số liệu nha, chắc kịp trước tối thứ 4
[08:15] Huy: Ai làm phần thiết kế slide với in ấn vậy?
[08:16] Minh: Ủa hôm qua tụi mình nói cà phê ở đâu quên rồi haha
[08:20] Trang (Lớp trưởng): Cập nhật lại nè!! Cô mới nhắn dời hạn nộp slide sang 17:00 thứ 6 nha
[08:21] Minh: Vậy Lan vẫn giữ phần số liệu, còn phần viết tóm tắt 1 trang tầm cuối tuần làm cũng được
[08:24] Huy: Phần thiết kế slide chưa thấy ai nhận á, để họp tối nay chốt`;
