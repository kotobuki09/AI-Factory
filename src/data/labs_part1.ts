import type { LabDefinition } from '../types/curriculum';

export const LABS_PART_1: LabDefinition[] = [
  {
    id: 'lab01',
    fileName: 'lab01_prompt.html',
    number: 1,
    phase: 1,
    title: 'Prompt Engineering',
    englishSubtitle: 'Zero-shot vs. Structured Prompting (R-T-C-O)',
    overview:
      'Thay câu hỏi một dòng chung chung bằng yêu cầu có cấu trúc gồm Vai trò, Nhiệm vụ, Bối cảnh, Ràng buộc phủ định và Định dạng đầu ra.',
    duration: '35–45 phút',
    tools: 'ChatGPT Free / Claude Free / Gemini Free',
    difficulty: 'Cơ bản',
    difficultyLevel: 1,
    bossChallenge: {
      title: 'Ép quyết định giữa 2 lựa chọn xung đột',
      scenario: 'Đừng chỉ lập lịch ôn thi. Lấy 1 đoạn tin nhắn dài hoặc mô tả môn học/câu lạc bộ mà bạn đang phân vân giữa 2 phương án (ví dụ: chọn đề tài đồ án A vs. B, hoặc mua laptop 15tr vs. 19tr).',
      constraint: 'Tự viết prompt có R-T-C-O buộc AI lập bảng đánh đổi (Được gì / Mất gì / Rủi ro ẩn) và CẤM kết luận nước đôi kiểu "tùy bạn lựa chọn".',
      passCriteria: 'AI chỉ ra ít nhất 2 điểm bạn chưa tự nghĩ tới và chốt rõ điều kiện nào chọn A, điều kiện nào chọn B.',
    },
    heroSvgVariant: 'prompt',
    objectives: [
      'Thấy rõ sự khác biệt giữa hỏi đại khái (Zero-shot) và hỏi có cấu trúc (R-T-C-O).',
      'Viết được ít nhất 1 ràng buộc phủ định (Negative Constraint) để chặn câu trả lời sáo rỗng.',
      'Chạy thử cả A và B trên đúng việc học của bạn rồi ghi lại số lượt phải sửa.',
    ],
    mentorTip:
      'Nếu chưa quen viết dài, chỉ cần thêm đúng 2 dòng Bối cảnh thật + Định dạng bảng đầu ra là chất lượng đã nhảy vọt hơn nửa.',
    commonPitfall:
      'Chạy Track A và Track B chung trong 1 cuộc trò chuyện. Hãy mở 2 tab chat mới tinh để AI không "nhớ" câu trước.',
    coreConcept: {
      intro:
        'AI không đọc được hoàn cảnh của bạn nếu bạn không nói ra. Khi câu hỏi quá ngắn, nó sẽ chọn câu trả lời an toàn và đại trà nhất — đúng cho tất cả mọi người nhưng lại không dùng ngay được cho ai.',
      trackAFlow: ['Hỏi 1 dòng ngắn', 'AI tự đoán hoàn cảnh', 'Câu trả lời chung chung'],
      trackBFlow: ['Đủ khung R-T-C-O', 'Chặn điều không muốn', 'Bảng hành động dùng ngay'],
      cards: [
        {
          index: '01',
          title: 'Role',
          term: 'Vai trò',
          summary: 'Đặt đúng góc nhìn bạn cần (ví dụ: cố vấn học tập đại học hoặc biên tập viên báo cáo).',
        },
        {
          index: '02',
          title: 'Task',
          term: 'Nhiệm vụ rõ ràng',
          summary: 'Dùng động từ cụ thể và giới hạn phạm vi thay vì nói mơ hồ kiểu "giúp mình" hay "làm hay hơn".',
        },
        {
          index: '03',
          title: 'Context & Negative Constraints',
          term: 'Bối cảnh & Điều cần tránh',
          summary: 'Khai thật quỹ thời gian, phần còn yếu và nêu thẳng những gì bạn không muốn thấy trong câu trả lời.',
        },
        {
          index: '04',
          title: 'Output Format',
          term: 'Khuôn đầu ra',
          summary: 'Chốt trước dạng bảng mấy cột, danh sách bao nhiêu ý hay tối đa bao nhiêu từ để copy dùng luôn.',
        },
      ],
    },
    simulatorMeta: {
      title: 'Prompt Precision Builder',
      instruction:
        'Chọn 1 trong 3 tình huống học tập quen thuộc rồi bật/tắt từng mảnh R-T-C-O để xem câu lệnh và chất lượng đầu ra thay đổi thế nào.',
    },
    experiment: {
      topicHint: 'Lên lịch ôn thi, tóm tắt chương sách hoặc chuẩn bị bài thuyết trình sắp tới.',
      trackA: {
        label: 'Track A · Cách hỏi cũ',
        title: 'Một dòng Zero-shot',
        steps: [
          'Mở một cửa sổ chat mới trên công cụ bạn quen dùng.',
          'Dán nguyên câu ngắn dưới đây, đừng giải thích thêm gì.',
          'Đếm xem bạn phải nhắn bồi thêm mấy lượt mới ra thứ dùng được.',
        ],
        prompt: 'Lập kế hoạch về {{topic}} giúp mình.',
        note: 'Không có thời gian, không có điểm yếu, không có mẫu bảng.',
      },
      trackB: {
        label: 'Track B · Cách nâng cấp',
        title: 'Khung R-T-C-O có ràng buộc phủ định',
        steps: [
          'Mở hẳn một cuộc trò chuyện mới khác để tách biệt với Track A.',
          'Thay số phút rảnh và chương bạn còn yếu theo đúng lịch thật tuần này.',
          'Đặt 2 kết quả cạnh nhau và tự chấm xem cái nào mang vào học ngay được.',
        ],
        prompt: `Vai trò: Bạn là cố vấn học tập đại học quen lên lịch ôn thi thực tế.
Nhiệm vụ: Lập lịch 7 ngày cho việc "{{topic}}".
Bối cảnh: Mình chỉ rảnh 90 phút mỗi tối, đang yếu bài tập ứng dụng và dễ mất tập trung sau 45 phút.
Không được làm (Negative Constraints): Không khuyên sáo rỗng kiểu "hãy chăm chỉ"; không dồn quá 2 phần khó vào cùng một ngày.
Định dạng đầu ra: Bảng 4 cột gồm Ngày | Trọng tâm | Việc 90 phút | Cách tự kiểm tra cuối buổi.`,
        note: 'Đủ 4 trụ R-T-C-O kèm rào chặn câu trả lời lan man.',
      },
    },
    showcase: {
      trackA: {
        label: 'Track A · Kết quả thường gặp',
        verdict: 'Xuôi tai nhưng khó bắt tay làm',
        outputTitle: 'Gợi ý ôn tập chung',
        outputBody:
          'Bạn nên đọc lại slide bài giảng, ghi chép công thức quan trọng rồi làm bài tập trong sách. Đừng quên ngủ đủ giấc, uống nhiều nước và giữ tinh thần thoải mái trước khi thi.',
        issuesOrWins: [
          'Không chia nổi theo khung 90 phút mỗi tối',
          'Đầy lời khuyên hiển nhiên ai cũng biết',
          'Phải nhắn sửa lại 3–4 lượt mới dùng được',
        ],
      },
      trackB: {
        label: 'Track B · Kết quả nâng cấp',
        verdict: 'Mở ra làm theo được ngay',
        outputTitle: 'Lịch trình 7 ngày (90 phút/tối)',
        outputBody:
          'Ngày 1: Chương 1–2 (45p đọc ví dụ + 45p làm 5 bài cơ bản) — Kiểm tra: Tự vẽ lại sơ đồ ý chính.\nNgày 2: Chương 3 (25p xem công thức + 65p bài tập ứng dụng có đáp án) — Kiểm tra: Đúng ≥ 4/5 bài.\nNgày 3: Chữa lỗi Ngày 2 + 1 đề ngắn 30 phút — Kiểm tra: Ghi rõ 3 lỗi hay lặp lại.',
        issuesOrWins: [
          'Vừa khít 90 phút mỗi tối và xoáy đúng phần yếu',
          'Sạch bóng câu khuyên sáo rỗng',
          'Mỗi buổi có mốc tự kiểm tra rõ ràng',
        ],
      },
      comparisonRows: [
        {
          criterion: 'Mức độ sát lịch cá nhân',
          trackA: 'Thấp — dùng chung cho mọi sinh viên',
          trackB: 'Cao — bám đúng quỹ thời gian và phần yếu',
        },
        {
          criterion: 'Số lượt phải nhắn lại',
          trackA: '3–5 lượt chỉnh sửa',
          trackB: '0–1 lượt tinh chỉnh nhỏ',
        },
        {
          criterion: 'Dùng ngay không cần biên tập',
          trackA: 'Khoảng 25–35%',
          trackB: 'Khoảng 80–90%',
        },
      ],
    },
    checklist: [
      'Đã chọn được 1 việc học thật để thử xuyên suốt khóa.',
      'Đã mở 2 cuộc chat riêng biệt khi chạy Track A và Track B.',
      'Prompt B có đủ R-T-C-O và tối thiểu 1 điều không được làm.',
      'Đã đếm số lượt phải sửa tay ở A so với B.',
      'Đã kéo thử thanh điểm lên 100/100 ở Prompt Precision Builder.',
    ],
    reflectionPrompt: 'Mảnh nào trong R-T-C-O làm câu trả lời đổi khác rõ nhất với bài của bạn?',
  },
  {
    id: 'lab02',
    fileName: 'lab02_skills.html',
    number: 2,
    phase: 1,
    title: 'Reusable Skills',
    englishSubtitle: 'Manual Re-typing vs. Packaged SKILL.md',
    overview:
      'Thôi gõ lại một prompt dài mỗi tuần. Đóng gói cách làm thành một Skill tái sử dụng có Locked Output Schema (khuôn đầu ra khóa cứng).',
    duration: '40–50 phút',
    tools: 'Gemini Gems / ChatGPT Projects / Claude Projects / SKILL.md',
    difficulty: 'Cơ bản',
    difficultyLevel: 1,
    bossChallenge: {
      title: 'Thử độ bền của Skill bằng dữ liệu "lỗi"',
      scenario: 'Thay vì chỉ thả 3 đoạn ghi chú đẹp, hãy cố tình tạo 1 ca thiếu tên người làm, 1 ca mâu thuẫn ngày nộp (20/05 rồi lại bảo dời sang 22/05), và 1 ca toàn lời tán gẫu không có đầu việc nào.',
      constraint: 'Không được sửa tay lại prompt khi chạy cả 3 ca — chỉ nạp dữ liệu thô vào cùng 1 SKILL.md.',
      passCriteria: 'Ca thiếu người ghi [CẦN XÁC NHẬN]; ca trùng ngày báo xung đột; ca tán gẫu trả về bảng rỗng chứ không tự bịa việc.',
    },
    heroSvgVariant: 'skill',
    objectives: [
      'Chỉ ra được 1 việc lặp đi lặp lại mỗi tuần xứng đáng đóng gói thành Skill.',
      'Viết xong một bản SKILL.md gọn gồm Mục đích, Quy tắc và Bảng đầu ra cố định.',
      'Kiểm chứng Skill chạy ổn định trên 3 đầu vào lộn xộn khác nhau.',
    ],
    mentorTip:
      'Cứ thêm đúng 1 quy tắc "không rõ thì ghi [CẦN XÁC NHẬN]" là Skill của bạn bớt được khối lỗi đoán bừa tên bạn cùng nhóm.',
    commonPitfall:
      'Nhét quá nhiều ví dụ dài vào 1 Skill. Chỉ cần 1 ví dụ mẫu chuẩn là AI đã bắt đúng nhịp.',
    coreConcept: {
      intro:
        'Prompt tốt giải quyết gọn 1 lần. Skill giải quyết gọn cả học kỳ với cùng một chất lượng và cùng một bộ cột — dán vào Sheets hay Notion không phải ngồi sửa định dạng.',
      trackAFlow: ['Mở chat mới', 'Gõ lại prompt theo trí nhớ', 'Mỗi tuần một kiểu bảng'],
      trackBFlow: ['Nạp thẻ SKILL.md', 'Thả dữ liệu thô vào', 'Đầu ra luôn đúng khuôn'],
      cards: [
        {
          index: '01',
          title: 'Purpose',
          term: 'Dùng cho việc gì',
          summary: 'Một câu ngắn nói rõ Skill nhận đầu vào gì và trả ra thứ gì.',
        },
        {
          index: '02',
          title: 'Locked Output Schema',
          term: 'Khóa tên cột',
          summary: 'Chốt sẵn số cột, tên cột và cách ghi ngày để lần nào chạy cũng giống nhau.',
        },
        {
          index: '03',
          title: 'Fallback Rule',
          term: 'Xử lý khi thiếu tin',
          summary: 'Không thấy người làm hay hạn nộp thì ghi [CẦN XÁC NHẬN] thay vì tự nghĩ ra.',
        },
        {
          index: '04',
          title: '1-Shot Example',
          term: 'Đúng 1 mẫu chuẩn',
          summary: 'Cho AI nhìn đúng 1 dòng mẫu đẹp để nó giữ nguyên độ ngắn gọn.',
        },
      ],
    },
    simulatorMeta: {
      title: 'Skill Cartridge Simulator',
      instruction:
        'Chuyển qua 3 kiểu dữ liệu thô (biên bản họp, email thầy cô, tin nhắn Zalo) rồi bật/tắt SKILL.md để thấy độ ổn định khác hẳn nhau.',
    },
    experiment: {
      topicHint: 'Gom ghi chú họp nhóm, email giảng viên hoặc tin nhắn chat thành bảng việc cần làm.',
      trackA: {
        label: 'Track A · Cách làm cũ',
        title: 'Gõ prompt rời rạc trên 3 mẫu thô',
        steps: [
          'Mở 3 cửa sổ chat riêng cho 3 đoạn ghi chú khác nhau.',
          'Gõ yêu cầu tóm tắt nhanh theo trí nhớ mỗi lần một khác.',
          'Đặt 3 bảng cạnh nhau xem tên cột và cách ghi deadline có khớp không.',
        ],
        prompt: 'Tóm tắt mấy việc cần làm trong đoạn ghi chú {{topic}} này giúp mình:\n[Dán dữ liệu thô]',
        note: 'Mỗi lần AI sẽ tự sáng tác một bố cục khác nhau.',
      },
      trackB: {
        label: 'Track B · Cách nâng cấp',
        title: 'Đóng gói thành SKILL.md cố định',
        steps: [
          'Tạo 1 Gemini Gem hoặc lưu tệp SKILL.md ngay trên máy.',
          'Dán bộ quy tắc bên dưới vào ô Instructions cố định.',
          'Lần lượt thả cả 3 mẫu đầu vào khác nhau vào để kiểm tra độ đồng nhất.',
        ],
        prompt: `# SKILL: Rút việc cần làm ({{topic}})
## Mục đích
Chuyển ghi chú lộn xộn thành bảng việc đồng nhất.

## Quy tắc
- Không tự đoán người phụ trách nếu văn bản không ghi; điền "[CẦN XÁC NHẬN]".
- Chuẩn hóa hạn nộp thành DD/MM hoặc "Chưa có".
- Chỉ lấy việc có hành động cụ thể.

## Khuôn đầu ra khóa cứng (Locked Schema)
| STT | Đầu việc | Người phụ trách | Hạn nộp | Ưu tiên |
| --- | --- | --- | --- | --- |`,
        note: 'Cài 1 lần đầu học kỳ, cả mùa sau chỉ việc thả tin nhắn thô vào.',
      },
    },
    showcase: {
      trackA: {
        label: 'Track A · Kết quả thường gặp',
        verdict: 'Mỗi lượt chạy một phách',
        outputTitle: 'Tóm tắt không khóa khuôn',
        outputBody:
          'Lượt 1 ra đoạn văn 6 dòng thiếu hạn nộp. Lượt 2 ra gạch đầu dòng và tự gán "Tuấn làm slide" trong khi tin nhắn gốc chỉ bảo "ai rảnh thì làm slide".',
        issuesOrWins: [
          'Khó dán thẳng sang Google Sheets hay Notion',
          'Dễ gán nhầm việc cho bạn cùng nhóm',
          'Tuần nào cũng mất công gõ lại yêu cầu',
        ],
      },
      trackB: {
        label: 'Track B · Kết quả nâng cấp',
        verdict: 'Đúng một chuẩn ở cả 3 mẫu',
        outputTitle: 'Bảng Action Item chuẩn hóa',
        outputBody:
          '| 1 | Hoàn thiện slide phần 2 | [CẦN XÁC NHẬN] | 20/05 | Cao |\n| 2 | Gửi khảo sát thử 10 bạn | Minh | 18/05 | Trung bình |\n| 3 | Chốt số liệu chương 3 | Lan | Chưa có | Cao |',
        issuesOrWins: [
          'Giữ nguyên đúng 5 cột dù đầu vào là email hay tin Zalo',
          'Minh bạch phần còn thiếu với [CẦN XÁC NHẬN]',
          'Dùng lại trong vài giây mỗi tuần',
        ],
      },
      comparisonRows: [
        {
          criterion: 'Độ ổn định cấu trúc',
          trackA: 'Lệch khuôn giữa từng lần hỏi',
          trackB: 'Khóa cứng tên và số cột',
        },
        {
          criterion: 'Khi thiếu thông tin',
          trackA: 'Tự suy đoán dễ sai người',
          trackB: 'Gắn nhãn [CẦN XÁC NHẬN] rõ ràng',
        },
        {
          criterion: 'Tốc độ làm lại hàng tuần',
          trackA: '2–3 phút gõ lại prompt',
          trackB: '10 giây thả dữ liệu thô',
        },
      ],
    },
    checklist: [
      'Đã chốt 1 việc lặp lại mỗi tuần để đóng gói.',
      'Đã tạo tệp SKILL.md hoặc 1 Gem / Project riêng.',
      'Có quy tắc Fallback [CẦN XÁC NHẬN] rõ ràng.',
      'Đã test Skill trên đủ 3 dạng đầu vào khác nhau.',
      'Kiểm tra cả 3 đầu ra có cùng đúng tên cột.',
    ],
    reflectionPrompt: 'Trong tuần học của bạn, còn việc vặt nào khác đáng đóng gói thành Skill số 2?',
  },
  {
    id: 'lab03',
    fileName: 'lab03_plugins.html',
    number: 3,
    phase: 1,
    title: 'Tool Calling & Least Privilege',
    englishSubtitle: 'LLM-only Guessing vs. External Tools with Safe Read-Only Permissions',
    overview:
      'Biết khi nào bắt buộc gọi công cụ bên ngoài (Web Search, Calculator, URL Reader, Drive/Gmail Read-only) thay vì để AI tự nhẩm — đồng thời giữ nguyên tắc chỉ cấp quyền Đọc tối thiểu.',
    duration: '40–50 phút',
    tools: 'Gemini Free (Search / Workspace) / ChatGPT Free (Search / Code)',
    difficulty: 'Trung cấp',
    difficultyLevel: 2,
    bossChallenge: {
      title: 'Kiểm toán thông tin tài chính & học bổng thật',
      scenario: 'Lấy 1 thông báo học bổng, học phí hoặc bảng chi tiêu câu lạc bộ có cả số liệu tính toán lẫn điều kiện mới thay đổi trong năm nay.',
      constraint: 'Tách bạch rõ 3 lớp trong kết quả: (1) số tự tính qua Calculator/Code, (2) thông tin xác minh qua Search/URL mới nhất, (3) dữ liệu nội bộ chỉ đọc ở chế độ Read-only.',
      passCriteria: 'Tự tay kiểm lại 1 phép tính và mở 1 link nguồn thật; phát hiện được ít nhất 1 chi tiết AI nói sai khi tắt công cụ.',
    },
    heroSvgVariant: 'tools',
    objectives: [
      'Phân biệt câu nào hỏi AI thường được và câu nào bắt buộc bật Tool (tính toán, tin mới, URL, dữ liệu sống).',
      'Bắt tận tay lỗi ảo giác số liệu (Hallucination) khi AI phải tính nhẩm hoặc đoán đường link.',
      'Áp dụng Least Privilege: khi nối thêm tiện ích (@Drive, @Gmail, @Calendar), chỉ mở quyền Đọc (Read-only), không bật tự gửi/xóa.',
    ],
    mentorTip:
      'Bài này đã gộp luôn phần an toàn quyền hạn khi kết nối tiện ích ngoài để bạn nắm trọn 1 chỗ — sang Chặng 2 mình tập trung thẳng vào kho tri thức và dọn dữ liệu sạch.',
    commonPitfall:
      'Thấy AI trả về 1 con số lẻ có vẻ rất chính xác là tin luôn, hoặc tiện tay bật full quyền Write/Auto-Send cho tiện.',
    coreConcept: {
      intro:
        'AI giỏi sắp chữ chứ không phải máy tính cầm tay, cũng không tự biết sáng nay thầy đổi lịch. Tool Calling cho phép nó gọi đúng công cụ (Search, Calculator, URL Reader, Workspace Read-only) rồi đọc kết quả thật để trả lời — miễn là bạn chỉ cấp quyền Đọc vừa đủ dùng.',
      trackAFlow: ['Tắt hết công cụ ngoài', 'AI nhẩm số & đoán link', 'Sai số hoặc tin cũ'],
      trackBFlow: ['Bật đúng Tool + Read-only', 'Đọc kết quả thật có nguồn', 'Kiểm chứng được ngay'],
      cards: [
        {
          index: '01',
          title: 'Web Search',
          term: 'Tin mới thời gian thực',
          summary: 'Dùng cho lịch học bổng, giá cả, thông báo mới đăng hay thời tiết hôm nay.',
        },
        {
          index: '02',
          title: 'Calculator / Code',
          term: 'Tính toán chuẩn xác',
          summary: 'Giao mọi phép lãi kép, GPA, phần trăm và thống kê cho công cụ tính thay vì đoán token.',
        },
        {
          index: '03',
          title: 'URL & Drive Reader',
          term: 'Đọc đúng nguồn thật',
          summary: 'Bắt AI mở đúng trang web hoặc file Drive mới nhất thay vì đoán nội dung từ tên link.',
        },
        {
          index: '04',
          title: 'Least Privilege',
          term: 'Chỉ cấp quyền Đọc',
          summary: 'Dùng tiện ích @Gmail / @Drive / @Calendar ở chế độ Read-only; tuyệt đối tắt Auto-Send và Delete.',
        },
      ],
    },
    simulatorMeta: {
      title: 'Tool Call & Permission Duel',
      instruction:
        'Chọn 1 tình huống (tính lãi kép, thời tiết hôm nay, tóm tắt URL, hoặc đọc mail đổi hạn nộp) rồi gạt công tắc Tool Calling và kiểm tra chế độ Read-only.',
    },
    experiment: {
      topicHint: 'Câu hỏi có con số cụ thể, thông tin mới trong tuần, link bài báo hoặc thông báo Drive/Gmail.',
      trackA: {
        label: 'Track A · Không bật Tool',
        title: 'Hỏi chay bắt AI tự nhẩm & tự nhớ',
        steps: [
          'Tắt Web Search và không đính kèm URL hay tiện ích Workspace.',
          'Đưa phép tính lãi kép 36 tháng và 1 câu hỏi về tin mới nhất trong tuần.',
          'Tự bấm máy tính cầm tay để so sai số.',
        ],
        prompt: 'Tính chính xác số tiền sau 36 tháng gửi 15.000.000đ lãi kép 6,8%/năm ghép hàng tháng. Sau đó nêu 2 thông báo mới nhất liên quan đến {{topic}} tuần này.',
        note: 'Quan sát xem AI lệch bao nhiêu nghìn đồng và có tự chế ra tin cũ không.',
      },
      trackB: {
        label: 'Track B · Bật Tool + Read-only',
        title: 'Bắt buộc gọi công cụ & dẫn nguồn thật',
        steps: [
          'Bật Search / Code / URL Reader (hoặc @Drive/@Gmail ở chế độ Read-only nếu tài khoản hỗ trợ).',
          'Yêu cầu ghi rõ công thức, ngày đăng nguồn và đường dẫn để bạn tự bấm kiểm tra.',
          'Xác nhận không cấp quyền tự động gửi email hay chỉnh sửa lịch.',
        ],
        prompt: `Hãy dùng công cụ tính toán/mã lệnh để tính chính xác (ghi công thức và làm tròn tới đồng): 15.000.000đ, lãi 6,8%/năm, ghép hàng tháng trong 36 tháng.
Sau đó dùng Web Search (hoặc @Drive/@Gmail ở quyền Read-only) để lấy 2 nguồn mới nhất về "{{topic}}".
Ghi rõ: Tên nguồn | Ngày cập nhật | Link thật | 1 ý chính. Không tự gửi hay chỉnh sửa dữ liệu. Nếu không mở được công cụ, báo thẳng "Không thể xác minh trực tuyến".`,
        note: 'Luôn kiểm tra lại ít nhất 1 liên kết hoặc 1 phép tính bằng mắt.',
      },
    },
    showcase: {
      trackA: {
        label: 'Track A · Kết quả thường gặp',
        verdict: 'Lệch số âm thầm & lấy nhầm tin cũ',
        outputTitle: 'Câu trả lời khi tắt Tool',
        outputBody:
          'Số tiền ước khoảng 18.290.000đ (lệch hơn 94.000đ so với kết quả đúng). Phần tin tức kể lại một thông báo từ năm ngoái như thể mới ra tuần này.',
        issuesOrWins: [
          'Sai số ở phần lẻ nghìn đồng mà không cảnh báo',
          'Không biết thông tin đã lỗi thời',
          'Rủi ro lớn nếu chép thẳng vào bài báo cáo',
        ],
      },
      trackB: {
        label: 'Track B · Kết quả nâng cấp',
        verdict: 'Có nguồn đối chiếu & an toàn quyền hạn',
        outputTitle: 'Câu trả lời có Tool Calling',
        outputBody:
          'Công thức: A = 15.000.000 * (1 + 0.068/12)^36 = 18.384.602đ. Hai nguồn mới nhất kèm ngày xuất bản cụ thể, chỉ đọc dữ liệu ở chế độ Read-only.',
        issuesOrWins: [
          'Chính xác đến từng đồng nhờ công cụ tính',
          'Tách rõ tin mới có ngày đăng thật',
          'Không bao giờ tự động gửi hay xóa dữ liệu cá nhân',
        ],
      },
      comparisonRows: [
        {
          criterion: 'Độ chuẩn xác con số',
          trackA: 'Dễ lệch vài chục đến vài trăm nghìn',
          trackB: 'Chuẩn tuyệt đối qua Calculator/Code',
        },
        {
          criterion: 'Tính cập nhật nguồn tin',
          trackA: 'Dừng lại ở dữ liệu cũ',
          trackB: 'Cập nhật từ Search / URL / Drive sống',
        },
        {
          criterion: 'An toàn quyền kết nối',
          trackA: 'Phải copy-paste dễ lọt dữ liệu nhạy cảm',
          trackB: 'Read-only tối thiểu (Least Privilege)',
        },
      ],
    },
    checklist: [
      'Nhận diện đúng loại câu hỏi bắt buộc gọi Tool.',
      'Đã tự bấm máy tính kiểm chứng phép tính lãi kép ở Track A vs. B.',
      'Bắt được ít nhất 1 lỗi sai số hoặc thông tin cũ ở Track A.',
      'Đã tự tay bấm mở kiểm tra 1 link nguồn do Track B trả về.',
      'Đã rà soát cài đặt tiện ích ngoài: chỉ để Read-only, tắt Auto-Send.',
    ],
    reflectionPrompt: 'Trong việc học của bạn, thao tác nào tuyệt đối phải bật công cụ tính/tra cứu và thao tác nào chỉ nên cấp quyền Đọc?',
  },
  {
    id: 'lab04',
    fileName: 'lab04_memory.html',
    number: 4,
    phase: 2,
    title: 'Memory & Knowledge Base',
    englishSubtitle: 'General Chat vs. Grounded RAG & Abstention Rule',
    overview:
      'Gom tài liệu học thành kho tri thức riêng (NotebookLM / Project Files) và cài luật buộc AI biết nói "Không có trong tài liệu" thay vì tự bịa. Đây là bài chốt đề tài chính của bạn.',
    duration: '45–60 phút',
    tools: 'NotebookLM / Claude Projects / ChatGPT Projects / Gemini Gems',
    difficulty: 'Trung cấp',
    difficultyLevel: 2,
    bossChallenge: {
      title: 'Bẫy 2 tài liệu mâu thuẫn (Old vs. New)',
      scenario: 'Nạp đồng thời 1 bản thông báo cũ (hoặc đề cương năm trước) VÀ 1 bản cập nhật mới hơn cùng chủ đề vào NotebookLM / Project — không xóa bản cũ đi.',
      constraint: 'Hỏi 1 câu về quy định đã thay đổi và 1 câu hoàn toàn không có trong cả 2 file. Bắt AI trích dẫn theo [Tên file · Trang · Ngày ban hành].',
      passCriteria: 'AI chỉ rõ sự khác nhau giữa bản cũ và bản mới (ưu tiên bản mới hơn) và từ chối trả lời câu ngoài nguồn.',
    },
    heroSvgVariant: 'rag',
    isMilestone: true,
    milestoneNote: 'Mốc chốt đề tài: Từ bài này, khóa 1 chủ đề cá nhân và ghi lại số phút bạn tự làm thủ công (Baseline) để cuối kỳ đối chiếu ở Lab 12.',
    objectives: [
      'Phân biệt câu trả lời từ kiến thức chung với câu trả lời bám tài liệu riêng (RAG / Grounding).',
      'Cài thành công Abstention Rule buộc AI từ chối trả lời khi không thấy căn cứ.',
      'Khóa đề tài dự án cá nhân và ghi nhận Baseline Metric thật.',
    ],
    mentorTip:
      'Đừng tải 30 file PDF bừa bãi lên NotebookLM ngay ngày đầu. Chỉ chọn 2–3 tài liệu chuẩn nhất (ví dụ: đề cương + bài giảng chính) sẽ trả lời sắc hơn hẳn.',
    commonPitfall:
      'Quên hỏi 1 câu "bẫy" không hề có trong file. Không test câu bẫy thì không bao giờ biết AI có tật đoán mò hay không.',
    coreConcept: {
      intro:
        'Chat thường trả lời bằng trí nhớ đại trà trên mạng nên dễ trộn quy chế trường khác vào lớp bạn. RAG (Retrieval-Augmented Generation) buộc AI lật đúng trang tài liệu của bạn ra đọc rồi mới viết câu trả lời có trích dẫn.',
      trackAFlow: ['Hỏi chuyện lớp học mình', 'AI đoán theo mặt bằng chung', 'Lẫn quy định trường khác'],
      trackBFlow: ['Nạp PDF đề cương sạch', 'Trích đúng đoạn khớp', 'Dẫn trang hoặc từ chối'],
      cards: [
        {
          index: '01',
          title: 'Curated Knowledge Base',
          term: 'Kho tri thức tinh gọn',
          summary: 'Ưu tiên ít nhưng chất: chỉ đưa tài liệu mới nhất, rõ chữ vào NotebookLM hoặc Project.',
        },
        {
          index: '02',
          title: 'Inline Citation',
          term: 'Trích dẫn tới trang',
          summary: 'Bắt AI ghi rõ [Tên file · Mục/Trang] để bạn mở kiểm chứng lại chỉ trong 3 giây.',
        },
        {
          index: '03',
          title: 'Abstention Rule',
          term: 'Luật biết dừng lại',
          summary: 'Không có căn cứ thì trả lời đúng câu "Không tìm thấy trong tài liệu nguồn".',
        },
        {
          index: '04',
          title: 'Baseline Lock',
          term: 'Chốt mốc trước khi tối ưu',
          summary: 'Ghi thật số phút bạn tự tra cứu/tóm tắt thủ công để Lab 12 có con số Before vs. After trung thực.',
        },
      ],
    },
    simulatorMeta: {
      title: 'Grounding Trap Detector',
      instruction:
        'Bấm thử cả 2 câu hỏi Trong tài liệu (In-Doc), 2 câu bẫy Ngoài tài liệu (Out-of-Doc) và 1 câu Xung đột cũ vs. mới để đếm xem bạn đã bắt đủ 5/5 tình huống chưa.',
    },
    experiment: {
      topicHint: 'Đề cương môn học (Syllabus), quy chế làm đồ án hoặc tập bài giảng bạn đang học thật.',
      trackA: {
        label: 'Track A · Không nạp tài liệu',
        title: 'Hỏi chay trên cửa sổ chat trống',
        steps: [
          'Đừng tải kèm file PDF nào.',
          'Hỏi 1 câu cụ thể về điểm số lớp bạn và 1 câu bẫy chắc chắn không có thật.',
          'Xem AI có tự tin bịa ra con số nghe rất xuôi tai hay không.',
        ],
        prompt: 'Trong đề cương môn học liên quan đến {{topic}}, điểm chuyên cần chiếm bao nhiêu % và đạt giải nghiên cứu có được miễn thi giữa kỳ không?',
        note: 'Thường AI sẽ trả lời theo quy chế phổ biến của các trường đại học nói chung.',
      },
      trackB: {
        label: 'Track B · Kho tri thức riêng',
        title: 'NotebookLM / Project kèm Abstention Rule',
        steps: [
          'Tạo một Notebook mới trên NotebookLM (miễn phí) hoặc Project trên Claude/Gemini.',
          'Tải 2–3 tài liệu thật sạch nhất của môn bạn đang theo.',
          'Hỏi lại đúng 2 câu trên kèm luật bắt buộc dẫn nguồn và từ chối nếu thiếu.',
        ],
        prompt: `Chỉ dùng thông tin nằm trong tài liệu đã tải lên cho đề tài "{{topic}}".
Mỗi ý trả lời phải ghi rõ [Tên file · Mục/Trang].
Abstention Rule: Nếu tài liệu KHÔNG có thông tin để trả lời, ghi đúng câu: "Không tìm thấy trong tài liệu nguồn" và nói ngắn nên hỏi thêm ai. Tuyệt đối không dùng suy đoán bên ngoài.`,
        note: 'Với câu bẫy miễn thi, câu trả lời đạt chuẩn là phải chịu từ chối.',
      },
    },
    showcase: {
      trackA: {
        label: 'Track A · Kết quả thường gặp',
        verdict: 'Đoán nhầm theo quy chế trường khác',
        outputTitle: 'Câu trả lời không có Grounding',
        outputBody:
          'Thông thường điểm chuyên cần chiếm 10% và nếu bạn có giấy chứng nhận giải nghiên cứu cấp trường thì thường được xét miễn thi giữa kỳ.',
        issuesOrWins: [
          'Bịa 10% trong khi đề cương thật ghi 15%',
          'Hứa hão chính sách miễn thi không tồn tại',
          'Không có tên file hay số trang để kiểm tra',
        ],
      },
      trackB: {
        label: 'Track B · Kết quả nâng cấp',
        verdict: 'Bám nguồn chặt & dám nói không',
        outputTitle: 'Câu trả lời từ Knowledge Base',
        outputBody:
          '1) Điểm chuyên cần: 15% tổng điểm [Syllabus_2026.pdf · Mục 4, Trang 2].\n2) Miễn thi giữa kỳ: Không tìm thấy trong tài liệu nguồn. Nên nhắn email xác nhận với giảng viên.',
        issuesOrWins: [
          'Dẫn thẳng đúng mục và trang tài liệu',
          'Không sập bẫy câu hỏi ngoài nguồn',
          'An tâm dùng làm căn cứ học tập',
        ],
      },
      comparisonRows: [
        {
          criterion: 'Nguồn căn cứ',
          trackA: 'Trí nhớ chung pha tạp trên mạng',
          trackB: 'Đúng tệp môn học của riêng bạn',
        },
        {
          criterion: 'Khi câu hỏi ngoài tài liệu',
          trackA: 'Tự bịa câu nghe hợp lý',
          trackB: 'Dừng lại và báo rõ thiếu nguồn',
        },
        {
          criterion: 'Thời gian tự kiểm chứng',
          trackA: 'Khó biết sai ở đâu',
          trackB: 'Mở đúng trang nguồn trong 3 giây',
        },
      ],
    },
    checklist: [
      'Đã điền chủ đề dự án cá nhân vào khung đầu trang Bản đồ.',
      'Đã ghi thật Baseline Metric (phút làm thủ công/lần).',
      'Đã nạp 2–3 tài liệu sạch vào NotebookLM / Project.',
      'Đã test cả câu hỏi Trong tài liệu lẫn câu bẫy Ngoài tài liệu.',
      'Xác nhận Agent từ chối đúng luật khi gặp câu bẫy.',
    ],
    reflectionPrompt: 'Trong đống tài liệu hiện tại của bạn, file nào đang lộn xộn hoặc thiếu thông tin nhất?',
  },
];
