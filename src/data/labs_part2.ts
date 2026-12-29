import type { LabDefinition } from '../types/curriculum';

export const LABS_PART_2: LabDefinition[] = [
  {
    id: 'lab05',
    fileName: 'lab05_context.html',
    number: 5,
    phase: 2,
    title: 'Context Engineering & Data Cleaning',
    englishSubtitle: 'Noisy Raw Dumps vs. Clean Structured Context Card',
    overview:
      'Thay vì ném thẳng đống ghi âm lỗi chữ, tin nhắn rác và bản nháp cũ vào AI, học cách lọc nhiễu và đóng gói thành Context Card sạch gọn để tăng độ chính xác lẫn tiết kiệm lượt hỏi gói miễn phí.',
    duration: '40–50 phút',
    tools: 'Google Docs / Notion / Markdown / NotebookLM / Claude Free',
    difficulty: 'Trung cấp',
    difficultyLevel: 2,
    bossChallenge: {
      title: 'Ép ngân sách ngữ cảnh ≤ 350 từ từ 3 nguồn rối',
      scenario: 'Gom 3 mảnh dữ liệu thật khác nhau (1 bản ghi chú/slide dài, 1 đoạn chat nhóm có đính chính phút chót, 1 mẩu mail thông báo) về cùng một đầu việc hoặc bài báo khoa học.',
      constraint: 'Nén thành đúng 1 Context Card tối đa 350 từ nhưng không được đánh rơi bất kỳ ràng buộc định lượng nào (deadline, số trang, ngân sách, tiêu chí chấm).',
      passCriteria: 'Mọi con số/ngày tháng chốt lại khớp 100% nguồn mới nhất và các điểm mâu thuẫn chưa rõ được gom riêng ở mục [CẦN XÁC NHẬN].',
    },
    heroSvgVariant: 'context',
    objectives: [
      'Hiểu vì sao dữ liệu càng dài, càng lẫn bản cũ thì AI càng hay sót chi tiết quan trọng (Context Rot).',
      'Áp dụng được 4 bước làm sạch: lọc lời thừa, chia tiêu đề ##, gắn nhãn [Nguồn · Ngày], bỏ bản nháp lỗi thời.',
      'Đo trực tiếp số ký tự giảm được và tỷ lệ trả lời trúng ý tăng lên trên đúng tài liệu của bạn.',
    ],
    mentorTip:
      'Trên bản miễn phí (Claude Free / ChatGPT Free), cứ mỗi lần dọn gọn dữ liệu thừa đi 50% là bạn giữ lại được gấp đôi hạn mức tin nhắn và AI đỡ hẳn tật quên dòng giữa.',
    commonPitfall:
      'Nạp cả "lịch sử sửa bài" 3 tuần trước chung với bản chốt hôm nay mà không ghi ngày — AI sẽ bốc nhầm hạn nộp cũ để nhắc bạn.',
    coreConcept: {
      intro:
        'Bài 04 dạy bạn cách nạp tài liệu vào kho tri thức; bài 05 giải quyết căn bệnh thực tế ngay sau đó: "Tài liệu bẩn thì RAG xịn cũng trả lời sai". Dọn sạch ngữ cảnh trước khi đưa vào AI (Context Engineering) là bí quyết giúp hệ thống nhẹ, nhanh và ít ảo giác.',
      trackAFlow: ['Đổ nguyên đống note bẩn', 'Nhiễu + bản cũ trộn lẫn', 'AI bốc nhầm hạn cũ'],
      trackBFlow: ['Lọc rác & bỏ bản cũ', 'Gắn ## + [Nguồn | Ngày]', 'Trả lời gọn & trúng ý'],
      cards: [
        {
          index: '01',
          title: 'Signal-to-Noise',
          term: 'Tỷ lệ thông tin thật',
          summary: 'Cắt bỏ "ờ, à, chào mọi người, icon thừa, quảng cáo" để AI dồn toàn bộ sự chú ý vào dữ kiện quan trọng.',
        },
        {
          index: '02',
          title: 'Heading Chunking',
          term: 'Chia mục bằng tiêu đề ##',
          summary: 'Nhóm nội dung theo đầu mục rõ ràng giúp mô hình truy xuất đúng đoạn mà không đọc nhầm sang ý khác.',
        },
        {
          index: '03',
          title: 'Source & Date Stamp',
          term: 'Gắn dấu nguồn & ngày',
          summary: 'Thêm đúng 1 dòng đầu mỗi khối `[Nguồn: Zalo nhóm · 18/05]` để AI biết thông tin nào mới nhất.',
        },
        {
          index: '04',
          title: 'Prune Stale Drafts',
          term: 'Loại bản nháp cũ',
          summary: 'Chỉ giữ bản chốt mới nhất trong `context/`. Bản cũ cất vào thư mục riêng `archive/` để không bao giờ trộn lẫn.',
        },
      ],
    },
    simulatorMeta: {
      title: 'Context Signal & Token Lab',
      instruction:
        'Bật lần lượt 4 bộ lọc làm sạch trên đoạn ghi chú bẩn có chứa hạn nộp cũ. Quan sát chỉ số Tín hiệu/Nhiễu, % ký tự tiết kiệm và câu trả lời mô phỏng.',
    },
    experiment: {
      topicHint: 'Một chuỗi tin nhắn nhóm dài, bản ghi âm bài giảng hoặc file ghi chú ôn tập còn lộn xộn.',
      trackA: {
        label: 'Track A · Đổ nguyên khối bẩn',
        title: 'Copy thẳng ghi chú thô kèm bản cũ',
        steps: [
          'Lấy 1 đoạn note/chat thật dài ít nhất 1 trang có lẫn lời tán gẫu hoặc thông báo cũ bị sửa lại.',
          'Dán nguyên văn vào AI và hỏi đúng 1 câu: "Chốt lại hạn nộp mới nhất và 3 việc quan trọng nhất".',
          'Kiểm tra xem AI có lấy nhầm hạn nộp cũ hoặc bỏ sót 1 chi tiết nằm ở giữa đoạn không.',
        ],
        prompt: 'Dựa vào đống ghi chú thô về {{topic}} dưới đây, chốt hạn nộp mới nhất và 3 việc quan trọng nhất giúp mình:\n[Dán nguyên chuỗi chat / bản ghi âm chưa dọn]',
        note: 'Thường AI sẽ kẹt giữa 2 hạn nộp cũ và mới rồi nhắc sai.',
      },
      trackB: {
        label: 'Track B · Context Card sạch',
        title: 'Dọn rác & gắn metadata trước khi hỏi',
        steps: [
          'Loại bỏ lời chào, đoạn lặp và thông báo cũ (hoặc bảo AI dọn thành 1 Context Card rồi tự duyệt lại 15 giây).',
          'Đặt tiêu đề `##` rõ và ghi dòng `Cập nhật lần cuối: DD/MM` ở trên cùng.',
          'Mở tab chat mới, dán Context Card sạch vào và hỏi đúng câu hỏi cũ để so sánh.',
        ],
        prompt: `Hãy dọn đoạn dữ liệu thô về "{{topic}}" sau thành một CONTEXT CARD sạch gọn (KHÔNG bịa thêm thông tin):
1. Xóa lời thừa, đoạn tán gẫu, ý lặp.
2. Gom vào 3 mục tiêu đề \`##\`: Mốc hạn mới nhất | Quyết định đã chốt | Việc còn mở.
3. Gắn dòng đầu tiên: \`[Nguồn: ... | Cập nhật: DD/MM]\`.
4. Nếu có 2 hạn nộp mâu thuẫn nhau, đưa vào mục "Cần xác nhận" thay vì tự chọn bừa.

Dữ liệu thô:
[Dán vào đây]`,
        note: 'Lưu Context Card sạch này vào thư mục context/ để dùng tiếp cho Lab 06 và Lab 07.',
      },
    },
    showcase: {
      trackA: {
        label: 'Track A · Kết quả thường gặp',
        verdict: 'Lẫn hạn cũ & ngốn token vô ích',
        outputTitle: 'Đầu ra từ đống note bẩn (1.240 ký tự)',
        outputBody:
          'Nhóm dự kiến nộp báo cáo vào Thứ Sáu 22/05 (đây thực ra là hạn cũ từ tin nhắn đầu tuần). Tóm tắt bỏ sót yêu cầu ghi mã lớp nằm lọt giữa đoạn chat dài.',
        issuesOrWins: [
          'Bị "Context Rot": nhớ đầu và cuối, quên chi tiết ở giữa',
          'Lấy nhầm hạn cũ vì không có dấu ngày cập nhật',
          'Tốn gấp 2,5 lần dung lượng mỗi lần dán hỏi',
        ],
      },
      trackB: {
        label: 'Track B · Kết quả nâng cấp',
        verdict: 'Gọn 64%, trúng đúng bản chốt mới nhất',
        outputTitle: 'Context Card sạch (440 ký tự)',
        outputBody:
          '[Nguồn: Nhóm đồ án · Cập nhật: 18/05]\n## Mốc hạn mới nhất\n- Nộp bản nháp: Thứ Năm 21/05 23:59 (thay hạn cũ 22/05)\n## Quyết định đã chốt\n- Bắt buộc ghi mã lớp trong tên file PDF\n## Việc còn mở\n- Minh gửi bảng khảo sát; Lan chốt số liệu chương 3',
        issuesOrWins: [
          'Cắt bỏ hơn 60% ký tự thừa, giữ 100% ý thật',
          'Không bao giờ nhầm giữa bản cũ và bản chốt',
          'Tái sử dụng nhẹ nhàng cho cả học kỳ',
        ],
      },
      comparisonRows: [
        {
          criterion: 'Tỷ lệ thông tin thật (Signal)',
          trackA: 'Khoảng 30–35% (nhiều rác)',
          trackB: 'Lên tới 90–98% (gọn sắc)',
        },
        {
          criterion: 'Nguy cơ lấy nhầm hạn cũ',
          trackA: 'Cao — thiếu ngày cập nhật',
          trackB: 'Thấp — đã loại bản cũ & gắn nhãn',
        },
        {
          criterion: 'Tiết kiệm hạn mức gói Free',
          trackA: 'Nhanh hết lượt gửi file dài',
          trackB: 'Nhẹ hơn ~60% mỗi lần gọi',
        },
      ],
    },
    checklist: [
      'Đã gạt đủ 4 bộ lọc ở Context Signal & Token Lab để thấy % tiết kiệm.',
      'Đã lấy 1 đoạn tài liệu/chat thật bị bẩn của dự án cá nhân để thử.',
      'Đã so sánh câu trả lời A vs. B và kiểm tra xem có bị nhầm hạn cũ không.',
      'Đã tạo xong ít nhất 1 tệp Context Card sạch có dòng [Nguồn | Cập nhật].',
      'Đã tách các bản nháp lỗi thời ra khỏi thư mục nguồn chính.',
    ],
    reflectionPrompt: 'Loại "rác" nào trong tài liệu học hàng ngày của bạn dễ làm AI trả lời lệch nhất?',
  },
  {
    id: 'lab06',
    fileName: 'lab06_multiskill.html',
    number: 6,
    phase: 2,
    title: 'Multi-Skill Composition',
    englishSubtitle: 'Monolith Prompt vs. 3 Modular Skills + Data Contract',
    overview:
      'Thay vì dồn tất cả vào một siêu prompt 60 dòng khó sửa, tách bài toán thành 3 Skill nhỏ (Extractor -> Analyzer -> Writer) nối với nhau bằng một Data Contract rõ ràng.',
    duration: '45–50 phút',
    tools: 'Claude Free / ChatGPT Free / Gemini Free / JSON hoặc Markdown Table',
    difficulty: 'Thực chiến',
    difficultyLevel: 3,
    bossChallenge: {
      title: 'Đổi đầu ra phút chót mà không hỏng dữ liệu',
      scenario: 'Dùng pipeline 3 Skill cho 1 bài toán ứng dụng cao (ví dụ: so khớp JD thực tập với CV cá nhân, hoặc rà soát bảng chi tiêu CLB, hoặc bóc tách 1 bài báo nghiên cứu).',
      constraint: 'Chèn quy tắc chặn lỗi vào Data Contract (`ERROR_IF_MISSING` nếu thiếu trường bắt buộc). Sau đó giữ nguyên 100% kết quả Bước 1–2, chỉ thay Bước 3 từ "Bản tóm tắt 1 trang" sang "Dàn ý 5 slide thuyết trình".',
      passCriteria: 'Không rơi một trường dữ liệu nào khi đổi Writer; thử xóa 1 trường bắt buộc thì Bước 2 dừng lại báo lỗi thay vì tự bịa.',
    },
    heroSvgVariant: 'pipeline',
    objectives: [
      'Tự cảm nhận nỗi khổ khi sửa 1 dòng trong siêu prompt dài làm hỏng luôn các phần khác.',
      'Chia được 1 bài toán thật thành 3 mảnh: Extractor, Analyzer, Writer.',
      'Viết được một Data Contract ngắn để bàn giao giữa 3 bước không rơi mất trường dữ liệu.',
    ],
    mentorTip:
      'Nếu bạn không quen JSON, dùng bảng Markdown 4 cột làm Data Contract cũng hoàn toàn ổn — quan trọng là tên cột không được đổi.',
    commonPitfall:
      'Để bước 1 (Extractor) vừa nhặt thông tin vừa tự bình luận đánh giá. Bước 1 chỉ được nhặt sự thật.',
    coreConcept: {
      intro:
        'Khi bắt AI vừa đọc thô, vừa xếp ưu tiên, vừa trau chuốt giọng email trong 1 prompt duy nhất, lỗi nhỏ ở giữa sẽ làm méo cả đầu ra. Tách 3 Skill rời giúp bạn hỏng chỗ nào sửa đúng chỗ đó.',
      trackAFlow: ['1 siêu prompt 60 dòng', 'Trộn chung 3 nhiệm vụ', 'Sửa 1 ý vỡ cả đầu ra'],
      trackBFlow: ['Skill 1: Extractor', 'Data Contract cố định', 'Skill 2 & 3 độc lập'],
      cards: [
        {
          index: '01',
          title: 'Extractor',
          term: 'Chỉ nhặt dữ kiện',
          summary: 'Lấy đúng sự kiện, số liệu, ngày hạn từ Context Card sạch (Lab 05). Không suy luận.',
        },
        {
          index: '02',
          title: 'Analyzer',
          term: 'Xếp ưu tiên & cảnh báo',
          summary: 'Đọc bảng từ bước 1 để gắn mức ưu tiên P1/P2/P3 và chỉ ra lịch trùng hoặc thiếu thông tin.',
        },
        {
          index: '03',
          title: 'Writer',
          term: 'Viết theo đúng người đọc',
          summary: 'Biến kết quả phân tích thành email ngắn, tin nhắn nhóm hoặc khung slide.',
        },
        {
          index: '04',
          title: 'Data Contract',
          term: 'Hợp đồng bàn giao',
          summary: 'Tên trường cố định (`task`, `deadline`, `owner`) để bước sau đọc đúng không sai cột.',
        },
      ],
    },
    simulatorMeta: {
      title: 'Pipeline Debugger',
      instruction:
        'Chuyển giữa Monolith và Modular 3-Skill rồi bấm "Bơm lỗi ở Bước 2" để đo xem bạn mất bao nhiêu dòng và bao nhiêu phút để sửa.',
    },
    experiment: {
      topicHint: 'Quy trình biến Context Card sạch (từ Lab 05) thành phân tích ưu tiên và email gửi nhóm.',
      trackA: {
        label: 'Track A · Siêu prompt',
        title: '1 Monolith Prompt gộp hết 3 việc',
        steps: [
          'Dán 1 prompt bắt AI đọc, tự đánh giá ưu tiên và viết luôn email.',
          'Thử sửa tiêu chí xếp hạng ở giữa rồi chạy lại.',
          'Kiểm tra xem số đầu việc nhặt ra hoặc giọng email có bị đổi bất ngờ không.',
        ],
        prompt: 'Đọc ghi chú {{topic}}, rút ra toàn bộ việc cần làm, tự chấm việc nào gấp nhất rồi viết luôn email gửi cả nhóm thật lịch sự kèm bảng phân công.',
        note: 'Sai chỗ nào rất khó lần lại xem lỗi nằm ở khâu đọc hay khâu viết.',
      },
      trackB: {
        label: 'Track B · 3 Skill rời',
        title: 'Extractor -> Analyzer -> Writer + Contract',
        steps: [
          'Chạy Bước 1 (Extractor) và giữ nguyên định dạng JSON hoặc bảng.',
          'Dán kết quả Bước 1 sang Bước 2 (Analyzer).',
          'Dán kết quả Bước 2 sang Bước 3 (Writer) để xuất thành phẩm cuối.',
        ],
        prompt: `[BƯỚC 1 · EXTRACTOR]
Chỉ rút xuất dữ kiện từ Context Card "{{topic}}" sang JSON: [{ "task": "", "deadline": "DD/MM", "owner": "" }]. Không bình luận.

[BƯỚC 2 · ANALYZER]
Nhận JSON trên. Thêm trường "priority" (Cao/Trung bình/Thấp) và "risk_note".

[BƯỚC 3 · WRITER]
Nhận JSON đã phân tích. Viết tin nhắn/email ngắn dưới 120 từ gửi nhóm học tập.`,
        note: 'Muốn đổi từ email sang slide? Chỉ thay Bước 3, giữ nguyên Bước 1 và 2.',
      },
    },
    showcase: {
      trackA: {
        label: 'Track A · Kết quả thường gặp',
        verdict: 'Sửa 1 ý làm rơi dữ kiện khác',
        outputTitle: 'Hệ quả sau khi đổi tiêu chí ưu tiên',
        outputBody:
          'Vừa thêm câu "ưu tiên việc khó trước", AI tự động cắt mất 2 việc nhỏ ở phần trích xuất và đổi giọng email sang quá cứng nhắc.',
        issuesOrWins: [
          'Không cô lập được nơi phát sinh lỗi',
          'Không tận dụng lại được phần trích xuất',
          'Mỗi lần sửa phải đọc soát lại từ đầu tới cuối',
        ],
      },
      trackB: {
        label: 'Track B · Kết quả nâng cấp',
        verdict: 'Sửa đúng mắt xích, giữ nguyên dữ liệu',
        outputTitle: 'Chuỗi 3 Skill có hợp đồng dữ liệu',
        outputBody:
          'Bước 1 giữ đủ 6 đầu việc không sót. Sửa đúng 1 dòng luật ưu tiên ở Bước 2, phần email Bước 3 vẫn gọn gàng đúng 110 từ.',
        issuesOrWins: [
          'Khoanh vùng lỗi trong 10 giây',
          'Thay đổi định dạng đầu ra cực linh hoạt',
          'Lắp thẳng vào Workspace ở Lab 07',
        ],
      },
      comparisonRows: [
        {
          criterion: 'Phạm vi ảnh hưởng khi sửa',
          trackA: 'Toàn bộ prompt và đầu ra',
          trackB: 'Chỉ 1 Skill đang chỉnh',
        },
        {
          criterion: 'Tái sử dụng về sau',
          trackA: 'Thấp — dính cứng 1 bài toán',
          trackB: 'Cao — ghép đổi linh hoạt như khối Lego',
        },
        {
          criterion: 'Thời gian gỡ lỗi',
          trackA: 'Thử đi thử lại toàn bộ',
          trackB: 'Soi đúng mắt xích qua Data Contract',
        },
      ],
    },
    checklist: [
      'Đã tách dự án cá nhân thành 3 bước Extractor -> Analyzer -> Writer.',
      'Đã chốt rõ tên các trường trong Data Contract.',
      'Đã chạy thử cả cách gộp lẫn cách tách trên cùng Context Card Lab 05.',
      'Đã thử sửa 1 quy tắc Bước 2 mà Bước 1 vẫn giữ nguyên vẹn.',
      'Đã xem so sánh bán kính lỗi ở Pipeline Debugger.',
    ],
    reflectionPrompt: 'Trong 3 bước Extractor, Analyzer, Writer của bạn, bước nào dễ sai nhất nếu thiếu Data Contract?',
  },
  {
    id: 'lab07',
    fileName: 'lab07_antigravity.html',
    number: 7,
    phase: 3,
    title: 'Agent Workspace (Antigravity)',
    englishSubtitle: 'Browser Chat Tabs vs. File-Native Agentic Workspace',
    overview:
      'Chuyển dự án từ hàng chục tab chat trôi mất dấu sang một thư mục làm việc chuẩn trên Google Antigravity với `AGENT_SPEC.md`, `skills/`, `context/` và `outputs/`.',
    duration: '45–60 phút',
    tools: 'Google Antigravity / VS Code + File Markdown',
    difficulty: 'Thực chiến',
    difficultyLevel: 3,
    bossChallenge: {
      title: 'Bài test bàn giao giữa 2 phiên làm việc lạnh',
      scenario: 'Đừng chỉ tạo 4 thư mục rồi chạy 1 lần. Thêm file `STATE.md` lưu trạng thái hiện tại, các quyết định đã chốt và 2 việc đang làm dở.',
      constraint: 'Phiên 1 xử lý nửa đầu dự án rồi cập nhật `STATE.md`. Đóng hẳn cửa sổ đó, mở Phiên 2 mới tinh không copy lịch sử chat — chỉ bảo Agent đọc `AGENT_SPEC.md` và `STATE.md` để làm tiếp phần còn lại.',
      passCriteria: 'Phiên 2 nối tiếp chính xác, không lặp lại việc đã xong ở Phiên 1 và không ghi đè vào thư mục gốc `context/`.',
    },
    heroSvgVariant: 'workspace',
    objectives: [
      'Hiểu vì sao dự án muốn bền qua nhiều tuần phải nằm trên tệp tin, không phải lịch sử chat.',
      'Dựng đúng cấu trúc thư mục: AGENT_SPEC.md, context/, skills/, outputs/.',
      'Cho Agent đọc từ context/ (chỉ đọc) và ghi thành phẩm mới vào outputs/.',
    ],
    mentorTip:
      'Cứ đặt tên file bằng chữ thường không dấu (`weekly_plan.md`, `syllabus_2026.md`) để Agent gọi tên chính xác và không bao giờ lỗi đường dẫn.',
    commonPitfall:
      'Cho phép Agent tự ghi đè thẳng vào file gốc trong `context/`. Luôn giữ nguyên tắc: `context/` chỉ đọc, `outputs/` để ghi.',
    coreConcept: {
      intro:
        'Các tab chat giống bảng nháp lau xong là mất. Một File-native Workspace biến toàn bộ cách làm, dữ liệu sạch và thành phẩm của bạn thành những file Markdown rõ ràng — dễ nâng cấp, dễ gửi giảng viên và dễ sao lưu.',
      trackAFlow: ['10 tab chat rời rạc', 'Quên prompt cũ ở đâu', 'Không bàn giao được'],
      trackBFlow: ['AGENT_SPEC + skills/', 'Đọc context/ sạch', 'Xuất file ra outputs/'],
      cards: [
        {
          index: '01',
          title: 'AGENT_SPEC.md',
          term: 'Bản đồ gốc',
          summary: 'Chốt mục tiêu, giọng văn, phạm vi được phép làm và giới hạn an toàn cho toàn bộ dự án.',
        },
        {
          index: '02',
          title: 'context/',
          term: 'Kho dữ liệu sạch (chỉ đọc)',
          summary: 'Chứa Context Card sạch từ Lab 05 và đề cương môn học.',
        },
        {
          index: '03',
          title: 'skills/',
          term: 'Ngăn chứa Skill',
          summary: 'Cất các file Skill đã đóng gói ở Lab 02 và Lab 06 để gọi đi gọi lại.',
        },
        {
          index: '04',
          title: 'outputs/',
          term: 'Ngăn thành phẩm',
          summary: 'Mọi kế hoạch, bản nháp xuất ra nằm gọn tại đây chờ bạn đọc duyệt.',
        },
      ],
    },
    simulatorMeta: {
      title: 'Workspace File Explorer',
      instruction:
        'Bấm vào từng file trong cây thư mục để xem cấu trúc thật, sau đó nhấn "Chạy Agent" để thấy nó tự sinh `outputs/weekly_plan.md`.',
    },
    experiment: {
      topicHint: 'Tổ chức thư mục dự án cá nhân ngay trên máy tính cá nhân.',
      trackA: {
        label: 'Track A · Lịch sử chat trình duyệt',
        title: 'Đi lục lại prompt cũ qua các tab',
        steps: [
          'Bấm đồng hồ thử tìm lại prompt tốt nhất bạn viết từ tuần 1 và ghép với dữ liệu hôm nay.',
          'Ghi nhận mất bao nhiêu phút và có còn giữ đúng định dạng không.',
        ],
        prompt: 'Bạn tự nhớ lại quy tắc làm {{topic}} lần trước rồi làm tiếp giúp mình nhé.',
        note: 'Mở tab mới tinh thì AI hoàn toàn không biết cấu trúc cũ của bạn.',
      },
      trackB: {
        label: 'Track B · Workspace trên tệp tin',
        title: 'Dựng thư mục trên Google Antigravity',
        steps: [
          'Tạo thư mục `personal-ai-agent/` với 4 thành phần: `AGENT_SPEC.md`, `context/`, `skills/`, `outputs/`.',
          'Mở thư mục trong Google Antigravity và chép Context Card sạch (Lab 05) vào `context/`.',
          'Chạy lệnh yêu cầu Agent đọc và ghi thành phẩm mới vào `outputs/weekly_plan.md`.',
        ],
        prompt: `Đọc tệp AGENT_SPEC.md, toàn bộ tệp trong context/ và hướng dẫn trong skills/weekly_planner.md.
Chủ đề dự án: "{{topic}}".
Hãy lập kế hoạch hành động cho tuần tới và ghi thành tệp mới tại outputs/weekly_plan.md.
Không chỉnh sửa hay xóa bất kỳ tệp nào trong context/.`,
        note: 'Mọi phiên làm việc từ giờ đều tái tạo lại đúng 1 chuẩn.',
      },
    },
    showcase: {
      trackA: {
        label: 'Track A · Kết quả thường gặp',
        verdict: 'Phân tán, dễ mất công làm lại',
        outputTitle: 'Dự án nằm trong lịch sử chat',
        outputBody:
          'Prompt nằm rải rác ở 4 cuộc trò chuyện. Lúc muốn demo cho thầy cô hay chia sẻ cho nhóm, phải cuộn màn hình và chụp ảnh rời rạc.',
        issuesOrWins: [
          'Khó biết bản nào là bản mới nhất',
          'Không sao lưu thành 1 thư mục được',
          'Khởi động tuần mới tốn thời gian',
        ],
      },
      trackB: {
        label: 'Track B · Kết quả nâng cấp',
        verdict: 'Gọn gàng, bạn sở hữu 100% file',
        outputTitle: 'Workspace tự sinh file chuẩn',
        outputBody:
          '`outputs/weekly_plan.md` hiện ra sạch sẽ: ghi rõ tên file nguồn đã đọc trong `context/`, danh sách việc P1–P3 và dòng trạng thái chờ duyệt.',
        issuesOrWins: [
          'Quản lý như một dự án thực thụ',
          'Dễ gửi cả thư mục khi nộp cuối kỳ',
          'Sẵn sàng lắp thêm Router ở Lab 08',
        ],
      },
      comparisonRows: [
        {
          criterion: 'Quản lý phiên bản',
          trackA: 'Chìm trong danh sách chat cũ',
          trackB: 'Lưu thành file `.md` rõ ngày',
        },
        {
          criterion: 'Chia sẻ & nộp bài',
          trackA: 'Chụp ảnh màn hình rời rạc',
          trackB: 'Nén đúng 1 thư mục sạch',
        },
        {
          criterion: 'Tốc độ mở lại hàng tuần',
          trackA: '5–10 phút gom lại ngữ cảnh',
          trackB: '1 lệnh đọc thẳng từ `context/`',
        },
      ],
    },
    checklist: [
      'Đã dựng xong cây thư mục gồm AGENT_SPEC.md, context/, skills/, outputs/.',
      'Đã viết xong mục tiêu và giới hạn an toàn trong AGENT_SPEC.md.',
      'Đã chép ít nhất 1 Context Card sạch (Lab 05) vào context/.',
      'Đã chép ít nhất 1 Skill vào skills/ và chạy sinh thử file vào outputs/.',
      'Đã test xong mô phỏng Workspace File Explorer.',
    ],
    reflectionPrompt: 'Thư mục nào trong Workspace khiến bạn thấy nhẹ đầu nhất so với cách giữ bằng tab chat?',
  },
  {
    id: 'lab08',
    fileName: 'lab08_routing.html',
    number: 8,
    phase: 3,
    title: 'Routing & Decision Making',
    englishSubtitle: 'Blind Answering vs. ROUTER_RULES.md (KB / WEB / SKILL / CLARIFY)',
    overview:
      'Gắn bộ luật phân luồng `ROUTER_RULES.md` để Agent tự biết khi nào tra tài liệu riêng (`KB`), tìm web (`WEB`), gọi khuôn mẫu (`SKILL`), hay hỏi lại cho rõ (`CLARIFY`).',
    duration: '40–45 phút',
    tools: 'Google Antigravity / Gemini Free / Claude Free',
    difficulty: 'Thực chiến',
    difficultyLevel: 3,
    bossChallenge: {
      title: 'Định tuyến câu hỏi lai & ngưỡng tự tin',
      scenario: 'Thiết kế 3 câu hỏi "khó nhằn" vừa cần tài liệu nội bộ vừa cần tin mới bên ngoài (ví dụ: "So chuẩn đầu ra tiếng Anh trong đề cương lớp mình với lệ phí thi IELTS hiện tại ở Việt Nam").',
      constraint: 'Nâng cấp `ROUTER_RULES.md` để cho phép chuỗi ưu tiên tối đa 2 nhánh (`KB -> WEB`), thêm ngưỡng `CONFIDENCE < 70% -> CLARIFY` và nhánh `FALLBACK` khi không truy cập được công cụ.',
      passCriteria: 'Agent in rõ thứ tự nhánh, lý do ngắn vì sao chọn nhánh đó và không trả lời bừa khi bị tắt mạng/thiếu file.',
    },
    heroSvgVariant: 'router',
    objectives: [
      'Hiểu vì sao bước phân loại đầu vào đứng trước mọi thao tác thực thi.',
      'Phân biệt dứt khoát 4 nhánh: KB, WEB, SKILL và CLARIFY.',
      'Viết xong `skills/ROUTER_RULES.md` cho chính đề tài cá nhân.',
    ],
    mentorTip:
      'Nhánh đáng tiền nhất với sinh viên là `CLARIFY`. Cứ bắt AI dừng lại hỏi 1–2 câu khi đề bài mơ hồ là tiết kiệm được cả tá lượt sửa bực mình.',
    commonPitfall:
      'Quên quy định thứ tự ưu tiên khi câu hỏi lai (ví dụ: vừa hỏi quy chế lớp vừa hỏi lịch nghỉ lễ mới công bố).',
    coreConcept: {
      intro:
        'Người thợ giỏi không cầm búa trước khi nhìn xem mình cần đóng đinh hay vặn vít. Router giúp Agent nhận diện đúng bản chất yêu cầu trước khi lao vào viết câu trả lời.',
      trackAFlow: ['Nhận câu hỏi bất kỳ', 'Viết thẳng theo quán tính', 'Đoán sai khi đề mơ hồ'],
      trackBFlow: ['Đọc ROUTER_RULES.md', 'Gắn nhãn 1 trong 4 nhánh', 'Xử lý đúng công cụ'],
      cards: [
        {
          index: '01',
          title: 'Route: KB',
          term: 'Tài liệu riêng',
          summary: 'Đáp án nằm trong `context/` hoặc NotebookLM (đề cương, ghi chú, quy định môn).',
        },
        {
          index: '02',
          title: 'Route: WEB',
          term: 'Tin mới bên ngoài',
          summary: 'Số liệu thay đổi từng ngày: tỷ giá, học bổng mới mở, lịch thời tiết.',
        },
        {
          index: '03',
          title: 'Route: SKILL',
          term: 'Việc lặp lại có mẫu',
          summary: 'Dữ liệu đầu vào đã có sẵn, chỉ cần chạy đúng file trong `skills/`.',
        },
        {
          index: '04',
          title: 'Route: CLARIFY',
          term: 'Hỏi lại cho rõ',
          summary: 'Câu hỏi thiếu đối tượng hoặc tiêu chí đo -> hỏi đúng 1–2 câu ngắn rồi chờ.',
        },
      ],
    },
    simulatorMeta: {
      title: 'Router Challenge Game (Score 0/4)',
      instruction:
        'Thử đóng vai bộ định tuyến và xếp 4 yêu cầu hỗn hợp bên dưới vào đúng nhánh KB, WEB, SKILL hoặc CLARIFY để đạt trọn 4/4.',
    },
    experiment: {
      topicHint: 'Các kiểu câu hỏi thật mà sinh viên hay ném cho trợ lý của mình.',
      trackA: {
        label: 'Track A · Không có Router',
        title: 'Thử ném 1 câu cực kỳ mơ hồ',
        steps: [
          'Gửi câu "làm phần đó gọn hơn giúp mình" vào cửa sổ chat bình thường.',
          'Xem AI có tự bịa đại 1 đoạn văn mới thay vì hỏi lại bạn không.',
        ],
        prompt: 'Làm phần {{topic}} hôm trước gọn và tốt hơn giúp mình nhé.',
        note: 'Thiếu Router nên AI luôn cố đoán mò thay vì dừng lại.',
      },
      trackB: {
        label: 'Track B · Gắn ROUTER_RULES.md',
        title: 'In rõ nhãn phân luồng trước khi làm',
        steps: [
          'Lưu khối quy tắc bên dưới vào `skills/ROUTER_RULES.md`.',
          'Chạy thử cả 6 tình huống giống trong trò chơi mô phỏng (gồm câu ghép KB -> WEB và ngưỡng độ tin cậy < 70%).',
          'Xác nhận Agent in đúng nhãn `[ROUTE: ...]` ngay dòng đầu tiên.',
        ],
        prompt: `# ROUTER_RULES ({{topic}})
Trước khi trả lời, BẮT BUỘC gắn ĐÚNG 1 nhãn:
- [ROUTE: KB] nếu đáp án nằm trong tài liệu riêng đã nạp.
- [ROUTE: WEB] nếu cần tin tức/số liệu thời gian thực bên ngoài.
- [ROUTE: SKILL] nếu chạy đúng khuôn mẫu lặp lại trong skills/.
- [ROUTE: CLARIFY] nếu thiếu đối tượng hoặc mục tiêu -> hỏi lại tối đa 2 câu ngắn và dừng lại.

Yêu cầu cần phân loại: "[Dán câu hỏi]"`,
        note: 'Dòng nhãn giúp bạn kiểm tra tức thì Agent hiểu đúng ý mình chưa.',
      },
    },
    showcase: {
      trackA: {
        label: 'Track A · Kết quả thường gặp',
        verdict: 'Đoán bừa khi thiếu dữ kiện',
        outputTitle: 'Phản hồi không qua phân luồng',
        outputBody:
          'Dù bạn không nói rõ muốn sửa đoạn nào, AI vẫn tự viết lại 1 bản dài theo phỏng đoán, khiến bạn tốn thêm lượt sửa.',
        issuesOrWins: [
          'Không tách bạch câu hỏi nội bộ và tin mới',
          'Rất hiếm khi tự dừng lại hỏi làm rõ',
          'Đốt nhanh lượt hỏi miễn phí',
        ],
      },
      trackB: {
        label: 'Track B · Kết quả nâng cấp',
        verdict: 'Biết hỏi đúng chỗ trước khi làm',
        outputTitle: 'Phản hồi có nhãn định tuyến',
        outputBody:
          '[ROUTE: CLARIFY] Bạn muốn rút gọn phần mở đầu hay bảng tổng hợp, và giới hạn tối đa khoảng bao nhiêu từ?',
        issuesOrWins: [
          'Chặn đứng việc viết lan man do hiểu sai ý',
          'Gọi trúng KB hoặc WEB khi thực sự cần',
          'Tạo xương sống cho chuỗi 4 bước ở Lab 09',
        ],
      },
      comparisonRows: [
        {
          criterion: 'Gặp câu hỏi mơ hồ',
          trackA: 'Viết đại theo suy đoán',
          trackB: 'Gọi CLARIFY hỏi 1–2 câu gọn',
        },
        {
          criterion: 'Chọn công cụ tra cứu',
          trackA: 'Hên xui theo từng lượt',
          trackB: 'Bám luật `ROUTER_RULES.md`',
        },
        {
          criterion: 'Dễ kiểm tra quyết định',
          trackA: 'Không rõ vì sao AI làm thế',
          trackB: 'Hiện rõ nhãn `[ROUTE: ...]` đầu dòng',
        },
      ],
    },
    checklist: [
      'Đạt ít nhất 5/6 (tốt nhất 6/6) ở Router Challenge Game.',
      'Đã viết file `skills/ROUTER_RULES.md` đủ 4 nhánh.',
      'Đã test 1 câu mơ hồ và thấy Agent chịu hỏi lại.',
      'Đã test 1 câu lai giữa KB và WEB để chốt thứ tự ưu tiên.',
      'Lưu giữ file chuẩn trong thư mục dự án.',
    ],
    reflectionPrompt: 'Trong việc học của bạn, câu hỏi kiểu nào hay làm AI đoán nhầm nhánh nhất?',
  },
  {
    id: 'lab09',
    fileName: 'lab09_workflow.html',
    number: 9,
    phase: 3,
    title: 'Workflow & End-to-End Chaining',
    englishSubtitle: 'Isolated Manual Steps vs. 4-Step Automated Chain',
    overview:
      'Nối toàn bộ các mảnh rời (Context Card sạch, Router, Multi-Skill, Workspace) thành 1 chuỗi 4 bước liên hoàn: `Trigger -> Extract -> Analyze -> Action`.',
    duration: '45–55 phút',
    tools: 'Google Antigravity / Notion / Make (hoặc chạy bằng 1 lệnh)',
    difficulty: 'Nâng cao',
    difficultyLevel: 4,
    bossChallenge: {
      title: 'Nhánh ngoại lệ (Exception Path) & chạy lặp không trùng',
      scenario: 'Đừng chỉ test kịch bản đẹp! Cố tình nhét 1 tin nhắn mâu thuẫn ngày nộp + 1 đầu việc không rõ người làm vào `context/inbox.md`, sau đó chạy Workflow 2 lần liên tiếp với cùng dữ liệu đó.',
      constraint: 'Kịch bản `workflows/weekly_flow.md` phải tách rõ 2 đường: Đường chuẩn (Happy Path) và Đường lỗi (Exception Path -> chuyển mục `[HOLD / CẦN DUYỆT]`), kèm khóa kiểm tra không tạo dòng trùng lặp.',
      passCriteria: 'Lần chạy thứ 2 phát hiện dữ liệu đã xử lý (idempotent) và không nhân đôi danh sách việc; mục lỗi được tách riêng kèm gợi ý cần hỏi lại ai.',
    },
    heroSvgVariant: 'workflow',
    objectives: [
      'Thiết kế xong chuỗi 4 bước đầu-cuối cho chính bài toán của bạn.',
      'Ghi rõ điểm khởi động (Trigger) và thành phẩm cuối (Action).',
      'Chạy xuyên suốt 1 kịch bản thật mà không đứt mạch giữa chừng.',
    ],
    mentorTip:
      'Không cần công cụ tự động đắt tiền ngay. Chỉ cần một file `workflows/weekly_flow.md` chạy trọn gói bằng 1 lệnh trong Antigravity là đã đủ gọn cho sinh viên.',
    commonPitfall:
      'Cho bước Action tự động gửi email hoặc đăng bài luôn. Bước cuối phải dừng ở trạng thái bản nháp chờ bạn duyệt.',
    coreConcept: {
      intro:
        'Sự khác nhau giữa "biết hỏi chatbot" và "có trợ lý riêng" nằm ở chữ Workflow: thay vì tự tay bê dữ liệu đi qua 4 chỗ, bạn chốt sẵn đường chạy 1 mạch từ đầu vào đến bản nháp thành phẩm.',
      trackAFlow: ['Làm rời 4 bước', 'Tự copy qua từng tab', 'Dễ sót lúc gấp deadline'],
      trackBFlow: ['Trigger có tin mới', 'Extract -> Analyze', 'Xuất nháp Action'],
      cards: [
        {
          index: '01',
          title: 'Trigger',
          term: 'Điểm kích hoạt',
          summary: 'Khi có email mới, vừa tải xong slide hoặc đầu sáng thứ Hai mỗi tuần.',
        },
        {
          index: '02',
          title: 'Extract',
          term: 'Bóc tách sạch',
          summary: 'Rút thông tin quan trọng thành Data Contract, gạt bỏ lời chào rườm rà.',
        },
        {
          index: '03',
          title: 'Analyze',
          term: 'So sánh & ưu tiên',
          summary: 'Đối chiếu với lịch học trong `context/` để xếp P1/P2/P3 và báo trùng lịch.',
        },
        {
          index: '04',
          title: 'Action',
          term: 'Xuất bản nháp',
          summary: 'Ghi kế hoạch hoặc bản nháp email vào `outputs/` kèm dòng `[CHỜ DUYỆT]`.',
        },
      ],
    },
    simulatorMeta: {
      title: '4-Step Chain Runner',
      instruction:
        'Chọn 1 sự kiện đầu vào rồi nhấn "Chạy chuỗi 4 bước" để xem dữ liệu bàn giao qua từng mắt xích từ đầu tới cuối.',
    },
    experiment: {
      topicHint: 'Chuỗi xử lý từ lúc nhận thông báo môn học mới tới khi có bản kế hoạch tuần sẵn duyệt.',
      trackA: {
        label: 'Track A · Làm rời rạc',
        title: 'Chạy 4 việc qua nhiều tab khác nhau',
        steps: [
          'Tự đọc tin báo, tự tách hạn, tự mở lịch kiểm tra rồi tự gõ kế hoạch.',
          'Đếm tổng số lần đổi tab và phút thực hiện.',
        ],
        prompt: 'Mình vừa nhận thông báo mới về {{topic}}. Giờ mình nên bắt đầu làm cái gì trước?',
        note: 'Không có điểm kết rõ và không lưu vết lại cho tuần sau.',
      },
      trackB: {
        label: 'Track B · Chuỗi 4 bước',
        title: 'Viết workflows/weekly_flow.md và chạy 1 lệnh',
        steps: [
          'Tạo file `workflows/weekly_flow.md` định rõ 4 chặng Trigger -> Extract -> Analyze -> Action.',
          'Bỏ 1 dữ liệu thật tuần này vào `context/inbox.md`.',
          'Chạy 1 lệnh duy nhất để xuất `outputs/action_draft.md`.',
        ],
        prompt: `Chạy chuỗi 4 bước cho dự án "{{topic}}":
1. TRIGGER: Đọc tin mới nhất trong context/inbox.md.
2. EXTRACT: Rút ra JSON (task, deadline, source, missing_info).
3. ANALYZE: So với context/schedule.md để gắn ưu tiên P1/P2/P3 và cảnh báo trùng giờ.
4. ACTION: Ghi bản nháp vào outputs/action_draft.md kèm nhãn [CHỜ SINH VIÊN DUYỆT].`,
        note: 'Mỗi bước in 1 dòng tóm tắt ngắn để bạn dễ kiểm soát.',
      },
    },
    showcase: {
      trackA: {
        label: 'Track A · Kết quả thường gặp',
        verdict: 'Đứt mạch giữa chừng khi bận',
        outputTitle: 'Làm rời từng khúc',
        outputBody:
          'Lọc xong danh sách việc rồi quên đối chiếu lịch học, tới sát cuối tuần mới giật mình phát hiện trùng ngay ngày thuyết trình môn khác.',
        issuesOrWins: [
          'Rất dễ sót bước kiểm tra chéo',
          'Không lưu vết bàn giao',
          'Khó mang đi mở rộng',
        ],
      },
      trackB: {
        label: 'Track B · Kết quả nâng cấp',
        verdict: 'Trọn gói 1 mạch, rõ dấu vết',
        outputTitle: 'Chuỗi End-to-End 4 bước',
        outputBody:
          'Trigger đọc inbox -> Extract tách 3 deadline -> Analyze báo trùng tối thứ Tư -> Action tạo file nháp sẵn duyệt trong dưới 2 phút.',
        issuesOrWins: [
          'Không bao giờ quên bước kiểm tra trùng lịch',
          'Có nhật ký bàn giao sạch qua từng bước',
          'Chốt an toàn ở trạng thái nháp chờ duyệt',
        ],
      },
      comparisonRows: [
        {
          criterion: 'Số thao tác thủ công',
          trackA: '6–8 lượt copy qua lại',
          trackB: '1 lần thả file + 1 lệnh chạy',
        },
        {
          criterion: 'Rủi ro bỏ sót bước',
          trackA: 'Cao lúc sát hạn',
          trackB: 'Thấp nhờ chạy đúng kịch bản',
        },
        {
          criterion: 'Dấu vết kiểm tra lại',
          trackA: 'Không có nhật ký',
          trackB: 'Đủ 4 dòng bàn giao rõ ràng',
        },
      ],
    },
    checklist: [
      'Đã vẽ rõ 4 chặng Trigger -> Extract -> Analyze -> Action.',
      'Đã chạy mô phỏng xong 4 bước trên Chain Runner.',
      'Đã lưu kịch bản vào thư mục `workflows/`.',
      'Đã chạy thử 1 lượt thật với dữ liệu tuần này.',
      'Đầu ra dừng đúng ở trạng thái nháp `[CHỜ DUYỆT]`.',
    ],
    reflectionPrompt: 'Trong cả 4 bước, khâu nào bạn vẫn muốn tự tay xem kỹ nhất trước khi bấm chốt?',
  },
];
