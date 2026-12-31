import type { LabConceptPoster } from '../types/concept_poster';

export const CONCEPT_POSTERS_PART2: Record<string, LabConceptPoster> = {
  lab05: {
    labId: 'lab05',
    summary30s: {
      whatIsIt: 'Kỹ thuật dọn sạch dữ liệu đầu vào trước khi nạp vào AI: bỏ trùng lặp, tách bản cũ/bản mới và đánh dấu mâu thuẫn.',
      whyNeedIt: 'RAG tốt đến mấy cũng thua nếu kho nguồn chứa 2 file ghi ngược nhau hoặc lẫn tin nhắn tán gẫu với quyết định chốt.',
      whatChanges: 'Tăng tỷ lệ tín hiệu hữu ích trên nhiễu (Signal-to-Noise), giúp AI không trích nhầm bản đã lỗi thời.',
      coreTechTerms: ['Context Hygiene', 'Signal-to-Noise', 'Conflict Flagging'],
    },
    poster: {
      posterCode: 'POSTER 05 · CONTEXT & DATA HYGIENE',
      headline: 'Nguồn sạch thì não AI mới sáng',
      metaphor: 'Giống dọn tủ hồ sơ trước khi làm báo cáo: bỏ bản nháp cũ, dán nhãn ngày cập nhật, đánh dấu chỗ hai nguồn nói khác nhau.',
      diagramNodes: [
        { code: '01', label: 'Gom đủ tài liệu thô', techTag: 'Raw Inputs', role: 'input' },
        { code: '02', label: 'Lọc rác & xếp theo ngày', techTag: 'Dedupe + Sort', role: 'process' },
        { code: '03', label: 'Cắm cờ chỗ mâu thuẫn', techTag: 'Conflict Flag', role: 'guard' },
        { code: '04', label: 'Kho nguồn sạch sẵn sàng', techTag: 'Clean Context', role: 'output' },
      ],
      conceptDeepDive: [
        {
          techTerm: 'Context Hygiene',
          plainMeaning: 'Vệ sinh ngữ cảnh: chỉ đưa phần liên quan, ghi rõ ngày tạo và trạng thái (bản nháp hay bản chốt) cho từng nguồn.',
          contrastBefore: 'Ném chung 5 phiên bản tài liệu không ghi ngày.',
          contrastAfter: 'Chỉ giữ bản chốt mới nhất + nhãn phiên bản rõ ràng.',
        },
        {
          techTerm: 'Signal-to-Noise Ratio',
          plainMeaning: 'Tỷ lệ thông tin thật sự quan trọng so với chữ thừa (sticker, tán gẫu, lặp lại). Nhiễu càng cao AI càng dễ bỏ sót ý chốt.',
          contrastBefore: '500 dòng chat lẫn 3 câu đổi lịch ở cuối.',
          contrastAfter: 'Trích gọn 3 quyết định cuối kèm người và mốc giờ.',
        },
        {
          techTerm: 'Conflict Flagging',
          plainMeaning: 'Khi nguồn A nói ngày 10 và nguồn B nói ngày 12, AI KHÔNG được tự chọn đại — phải dừng và liệt kê cả hai để bạn chốt.',
          contrastBefore: 'AI tự chọn bừa 1 ngày khiến bạn trễ hạn.',
          contrastAfter: 'Báo rõ mâu thuẫn A vs. B kèm nguồn từng bên.',
        },
      ],
      useWhen: [
        'Chuẩn bị dữ liệu từ nhóm chat Zalo/Messenger, email trao đổi dài hoặc nhiều bản PDF sửa đi sửa lại.',
        'Trước khi đưa tài liệu vào NotebookLM hoặc thư mục `context/`.',
      ],
      avoidWhen: [
        'Nghĩ rằng "cứ nạp càng nhiều tài liệu vào càng thông minh".',
        'Xóa mất bản cũ mà chưa kiểm tra xem có ghi chú quan trọng nào chưa chuyển sang bản mới.',
      ],
      goldenRule: 'Dữ liệu đầu vào rác (Garbage In) chắc chắn sinh ra câu trả lời sai có vẻ thuyết phục (Confident Garbage Out).',
      selfCheckQuestion: 'Trong tài liệu thật của bạn hiện tại, có hai chỗ nào đang ghi lệch nhau hoặc đã lỗi thời mà AI rất dễ hiểu nhầm?',
    },
  },
  lab06: {
    labId: 'lab06',
    summary30s: {
      whatIsIt: 'Thiết kế "bộ định tuyến" phân loại yêu cầu đầu vào để rẽ sang đúng luồng xử lý, thay vì dùng 1 prompt cố làm mọi thứ.',
      whyNeedIt: 'Gộp việc tra cứu, viết lách và tính toán vào 1 câu lệnh khổng lồ khiến AI dễ sót bước và làm nửa vời.',
      whatChanges: 'Mỗi loại yêu cầu đi vào đúng đường ray chuyên biệt nên nhanh hơn, gọn hơn và ít sai hơn hẳn.',
      coreTechTerms: ['Routing', 'Intent Classification', 'Workflow Chaining'],
    },
    poster: {
      posterCode: 'POSTER 06 · ROUTING & WORKFLOW',
      headline: 'Phân loại trước, xử lý sau — đừng gộp chung',
      metaphor: 'Giống quầy tiếp nhận ở bệnh viện: phân luồng đúng khoa trước rồi bác sĩ chuyên khoa mới khám kỹ.',
      diagramNodes: [
        { code: '01', label: 'Nhận yêu cầu thô', techTag: 'Incoming Request', role: 'input' },
        { code: '02', label: 'Gắn nhãn đúng loại việc', techTag: 'Router / Classify', role: 'process' },
        { code: '03', label: 'Tách ca mơ hồ hỏi lại', techTag: 'Fallback Branch', role: 'guard' },
        { code: '04', label: 'Chạy đúng luồng chuyên biệt', techTag: 'Specialized Flow', role: 'output' },
      ],
      conceptDeepDive: [
        {
          techTerm: 'Intent Classification',
          plainMeaning: 'Bước đọc nhanh yêu cầu để nhận diện người dùng thực chất muốn làm gì (tóm tắt, tra lịch, sửa lỗi hay tạo kế hoạch).',
          contrastBefore: 'Chạy thẳng 1 prompt dài cho cả việc ngắn lẫn khó.',
          contrastAfter: 'Nhận diện nhãn việc trong 1 bước rồi mới chọn skill.',
        },
        {
          techTerm: 'Conditional Routing',
          plainMeaning: 'Quy tắc IF/ELSE rõ ràng: nếu là loại A thì chạy luồng A; nếu không chắc thì rẽ sang hỏi làm rõ.',
          contrastBefore: 'Gặp yêu cầu lạ AI vẫn cố đoán và trả sai kiểu.',
          contrastAfter: 'Ca chưa rõ tự rẽ vào nhánh hỏi lại 1 câu ngắn.',
        },
        {
          techTerm: 'Workflow Chaining',
          plainMeaning: 'Chia việc lớn thành chuỗi bước nhỏ (Bước 1 bóc ý -> Bước 2 kiểm lỗi -> Bước 3 định dạng) dễ sửa từng khâu.',
          contrastBefore: 'Sai ở 1 chỗ phải chạy lại từ đầu và mất dấu.',
          contrastAfter: 'Hỏng khâu nào sửa đúng khâu đó, giữ nguyên phần tốt.',
        },
      ],
      useWhen: [
        'Trợ lý của bạn phải xử lý từ 3 kiểu yêu cầu khác nhau trở lên.',
        'Một bài toán phức tạp mà gom vào 1 lượt hỏi khiến AI hay bỏ sót ràng buộc.',
      ],
      avoidWhen: [
        'Vẽ sơ đồ 10 nhánh phức tạp trong khi bạn mới chỉ có 1 loại tác vụ đơn giản.',
        'Quên tạo nhánh dự phòng (Fallback) cho các yêu cầu ngoài dự kiến.',
      ],
      goldenRule: 'Một trợ lý nhỏ biết chia đúng 3 đường rõ ràng luôn thắng một prompt khổng lồ ôm đồm.',
      selfCheckQuestion: 'Nếu chia các yêu cầu thường gặp trong đề tài của bạn thành 3 nhóm riêng, mỗi nhóm cần đầu ra khác nhau như thế nào?',
    },
  },
  lab07: {
    labId: 'lab07',
    summary30s: {
      whatIsIt: 'Chuyển dự án AI từ hàng chục tab chat trôi mất dấu sang một thư mục làm việc có cấu trúc file rõ ràng.',
      whyNeedIt: 'Lịch sử chat trình duyệt dễ thất lạc, khó tìm lại bản luật mới nhất và phiên chat mới không nhớ phiên cũ.',
      whatChanges: 'Toàn bộ luật, nguồn gốc, kỹ năng và thành phẩm nằm gọn ở 1 nơi; mở phiên mới vẫn bắt nhịp sau vài giây.',
      coreTechTerms: ['File-Native Workspace', 'Read-only Context', 'Separation of Concerns'],
    },
    poster: {
      posterCode: 'POSTER 07 · AGENT WORKSPACE',
      headline: 'Chuyển AI từ hộp chat trôi nổi vào thư mục rõ ngăn',
      metaphor: 'Giống chuyển giấy nháp rải trên bàn sang chiếc cặp có nhãn rõ: luật chơi, tài liệu gốc, công thức và bài đã làm.',
      diagramNodes: [
        { code: '01', label: 'Luật gốc của dự án', techTag: 'AGENT_SPEC.md', role: 'input' },
        { code: '02', label: 'Kho nguồn & kỹ năng', techTag: 'context/ + skills/', role: 'process' },
        { code: '03', label: 'Khóa nguồn chỉ-đọc', techTag: 'Read-only Rule', role: 'guard' },
        { code: '04', label: 'Ghi thành phẩm riêng', techTag: 'outputs/', role: 'output' },
      ],
      conceptDeepDive: [
        {
          techTerm: 'File-Native Memory',
          plainMeaning: 'Lưu quy tắc và kết quả ra các file `.md` dễ đọc bằng mắt thường thay vì chôn trong lịch sử trò chuyện.',
          contrastBefore: 'Hai tuần sau không nhớ prompt nào chạy tốt nhất.',
          contrastAfter: 'Mở thư mục lên thấy ngay bản chuẩn và lịch sử sửa.',
        },
        {
          techTerm: 'Separation of Concerns',
          plainMeaning: 'Mỗi thư mục chỉ làm đúng 1 việc: `context/` chứa nguồn gốc, `skills/` chứa quy trình, `outputs/` chứa kết quả.',
          contrastBefore: 'Nhét chung đề bài, bản nháp và kết quả vào 1 nơi.',
          contrastAfter: 'AI biết rõ nên đọc ở đâu và chỉ được ghi vào đâu.',
        },
        {
          techTerm: 'Read-only Context',
          plainMeaning: 'Cấm AI sửa trực tiếp vào thư mục nguồn gốc; mọi kết quả mới luôn phải xuất sang tệp mới trong `outputs/`.',
          contrastBefore: 'AI vô tình ghi đè làm mất tài liệu gốc.',
          contrastAfter: 'Dữ liệu gốc luôn nguyên vẹn để đối chiếu bất cứ lúc nào.',
        },
      ],
      useWhen: [
        'Mọi dự án kéo dài hơn 1 tuần hoặc có nhiều file tài liệu, nhiều bước xử lý.',
        'Khi làm việc với công cụ đọc thư mục như Google Antigravity hoặc VS Code.',
      ],
      avoidWhen: [
        'Tạo 20 thư mục con rỗng khi thực tế chỉ mới dùng 3–4 tệp.',
        'Cho phép AI sửa đè trực tiếp lên chính tệp tài liệu gốc của bạn.',
      ],
      goldenRule: 'Tab chat sẽ trôi đi, nhưng một thư mục gọn với 4 ngăn chuẩn thì đi theo bạn cả học kỳ.',
      selfCheckQuestion: 'Nếu đóng toàn bộ tab trình duyệt ngay lúc này, liệu bạn còn giữ được bản luật mới nhất và tài liệu gốc ở một nơi gọn gàng không?',
    },
  },
  lab08: {
    labId: 'lab08',
    summary30s: {
      whatIsIt: 'Dùng một thẻ ghi nhớ ngắn (`STATE.md`) để bàn giao trạng thái, việc đang dở và quyết định đã chốt giữa các phiên.',
      whyNeedIt: 'AI bị giới hạn trí nhớ (context window) — chat càng dài càng loãng, hay quên luật đầu phiên và tốn lượt miễn phí.',
      whatChanges: 'Cắt gọn cuộc chat cũ không mất mạch; phiên mới đọc 1 thẻ tóm tắt 15 dòng là làm tiếp chính xác ngay.',
      coreTechTerms: ['Session Handoff', 'Context Window', 'STATE.md'],
    },
    poster: {
      posterCode: 'POSTER 08 · MEMORY & SESSION HANDOFF',
      headline: 'Bàn giao ca gọn gàng thay vì kéo dài 1 tab chat mãi mãi',
      metaphor: 'Giống tờ ghi chú bàn giao ca giữa 2 nhân viên: đã xong gì, đang vướng gì, luật nào không được quên.',
      diagramNodes: [
        { code: '01', label: 'Chốt việc khi phiên dài', techTag: 'End-of-Session', role: 'input' },
        { code: '02', label: 'Ghi thẻ bàn giao ngắn', techTag: 'STATE.md', role: 'process' },
        { code: '03', label: 'Bỏ chi tiết thừa gây nhiễu', techTag: 'Prune Context', role: 'guard' },
        { code: '04', label: 'Phiên mới tiếp mạch ngay', techTag: 'Fresh Session', role: 'output' },
      ],
      conceptDeepDive: [
        {
          techTerm: 'Context Window',
          plainMeaning: 'Dung lượng bộ nhớ tạm mà AI nhìn thấy trong 1 lượt trả lời. Càng nhồi nhiều tin cũ, khả năng tập trung càng giảm.',
          contrastBefore: 'Tab chat dài 80 lượt, AI quên mất quy tắc số 1.',
          contrastAfter: 'Mở tab mới tinh, AI chỉ đọc đúng 1 trang cốt lõi.',
        },
        {
          techTerm: 'Context Rot (Loãng ngữ cảnh)',
          plainMeaning: 'Hiện tượng các thông tin sai cũ, bản nháp bị hủy vẫn nằm trong chat và âm thầm làm AI trả lời lệch dần.',
          contrastBefore: 'AI lôi lại phương án bạn đã bác bỏ từ 20 tin trước.',
          contrastAfter: 'Chỉ phương án chốt mới được ghi vào thẻ bàn giao.',
        },
        {
          techTerm: 'Session Handoff',
          plainMeaning: 'Kỹ thuật cuối mỗi buổi nhờ AI xuất 1 khối tóm tắt ngắn (đã xong, quyết định đã chốt, bước tiếp theo) lưu vào `STATE.md`.',
          contrastBefore: 'Tuần sau quay lại phải tự kể lể lại toàn bộ từ đầu.',
          contrastAfter: 'Dán 1 tệp bàn giao là chạy tiếp đúng chỗ đang dừng.',
        },
      ],
      useWhen: [
        'Mỗi khi cuộc chat bắt đầu dài quá ~15–20 lượt hoặc AI có dấu hiệu quên yêu cầu.',
        'Kết thúc mỗi buổi làm việc trên đồ án kéo dài nhiều ngày.',
      ],
      avoidWhen: [
        'Chép nguyên xi toàn bộ lịch sử chat vào `STATE.md` (làm mất ý nghĩa nén gọn).',
        'Quên cập nhật lại thẻ bàn giao khi bạn đổi quyết định ở giữa chừng.',
      ],
      goldenRule: 'Một thẻ bàn giao 15 dòng sạch sẽ luôn hiệu quả hơn 100 lượt chat cũ dính đầy bản nháp lỗi.',
      selfCheckQuestion: 'Nếu mở một phiên chat hoàn toàn trắng ngày mai, 5 dòng nào đủ để AI hiểu đúng bạn đang làm dở tới đâu?',
    },
  },
  lab09: {
    labId: 'lab09',
    summary30s: {
      whatIsIt: 'Tách riêng bước TẠO sản phẩm (Generator) và bước SOI LỖI (Critic) ở hai phiên độc lập để tự bắt lỗi trước khi dùng.',
      whyNeedIt: 'Trong cùng 1 tab chat, AI có xu hướng tự khen bài nó vừa viết là ổn nên rất khó tự phát hiện lỗ hổng.',
      whatChanges: 'Giảm rõ rệt lỗi ngày thứ, thiếu ràng buộc hoặc lập luận cảm tính nhờ góc nhìn phản biện khách quan.',
      coreTechTerms: ['Generator-Critic', 'Fresh Context Review', 'Self-Bias'],
    },
    poster: {
      posterCode: 'POSTER 09 · CRITIC & SELF-REVIEW',
      headline: 'Đừng để người viết tự chấm bài của chính mình',
      metaphor: 'Giống tòa soạn báo: phóng viên viết bài, biên tập viên độc lập cầm bút đỏ soát lỗi trước khi lên trang.',
      diagramNodes: [
        { code: '01', label: 'Tạo bản nháp V1', techTag: 'Generator', role: 'input' },
        { code: '02', label: 'Mở phiên mới soi theo tiêu chí', techTag: 'Fresh Critic', role: 'process' },
        { code: '03', label: 'Liệt kê lỗi & điểm thiếu', techTag: 'Defect Log', role: 'guard' },
        { code: '04', label: 'Chốt bản nâng cấp V2', techTag: 'Refined Output', role: 'output' },
      ],
      conceptDeepDive: [
        {
          techTerm: 'Self-Bias (Thiên vị tự thân)',
          plainMeaning: 'Khi vừa sinh ra văn bản X trong cùng cuộc chat, AI thường bảo vệ X và cho rằng nó hợp lý dù thực tế sai chi tiết.',
          contrastBefore: '"Bài trên ổn rồi, chỉ cần thêm chút cảm xúc."',
          contrastAfter: 'Ở tab mới, Critic chỉ thẳng 3 lỗi logic và thiếu mã lớp.',
        },
        {
          techTerm: 'Rubric-based Critique',
          plainMeaning: 'Không bảo "hãy góp ý giúp mình", mà đưa bảng kiểm cụ thể (đúng ngày thứ chưa, có dẫn nguồn chưa, có rủi ro gì không).',
          contrastBefore: 'Nhận xét chung chung kiểu "diễn đạt còn hơi khô".',
          contrastAfter: 'Chấm rõ từng tiêu chí Đạt / Chưa đạt kèm cách sửa.',
        },
        {
          techTerm: 'Adversarial Check',
          plainMeaning: 'Đóng vai người khó tính nhất (giảng viên, khách hàng, người kiểm tra) để tìm chỗ yếu trước khi đem dùng thật.',
          contrastBefore: 'Lên lớp thuyết trình mới bị hỏi vặn đúng lỗ hổng.',
          contrastAfter: 'Đã tự vá sẵn lỗ hổng ngay ở bản V2.',
        },
      ],
      useWhen: [
        'Mọi đầu ra quan trọng trước khi gửi đi hoặc đưa vào bài làm (email thầy cô, báo cáo, kịch bản, CV).',
        'Khi cảm thấy AI đang trả lời "nghe rất mượt" nhưng chưa chắc đúng.',
      ],
      avoidWhen: [
        'Chạy vòng lặp sửa đi sửa lại quá 2 lần trên lỗi vụn không đáng kể.',
        'Đưa lời bào chữa của Generator vào cho Critic đọc trước.',
      ],
      goldenRule: 'Muốn AI soi lỗi thật lòng, hãy mở hẳn một tab chat MỚI và giấu đi ai là người viết bản nháp đó.',
      selfCheckQuestion: 'Trong sản phẩm sắp tới của bạn, 3 tiêu chí nào nếu Critic bỏ qua thì hậu quả sẽ khó chịu nhất?',
    },
  },
};
