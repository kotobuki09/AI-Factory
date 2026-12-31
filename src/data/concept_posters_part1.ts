import type { LabConceptPoster } from '../types/concept_poster';

export const CONCEPT_POSTERS_PART1: Record<string, LabConceptPoster> = {
  lab01: {
    labId: 'lab01',
    summary30s: {
      whatIsIt: 'Cách viết yêu cầu có cấu trúc 4 trụ (Vai trò, Nhiệm vụ, Bối cảnh, Định dạng + điều cấm) thay vì hỏi 1 dòng chung chung.',
      whyNeedIt: 'AI không biết hoàn cảnh, trình độ hay giới hạn của bạn; thiếu bối cảnh thì nó chỉ trả lời văn mẫu nước đôi.',
      whatChanges: 'Giảm số lượt hỏi bồi từ 4–5 lần xuống 1 lần ra ngay bản dùng được và dễ kiểm tra.',
      coreTechTerms: ['Zero-shot Prompt', 'R-T-C-O Framework', 'Negative Constraints'],
    },
    poster: {
      posterCode: 'POSTER 01 · PROMPT ENGINEERING',
      headline: 'Hỏi rõ ràng trước, AI mới làm đúng được',
      metaphor: 'Giống dặn thợ thiết kế kèm kích thước, màu, đối tượng xem và thứ cấm dùng — thay vì nói "làm cho đẹp".',
      diagramNodes: [
        { code: '01', label: 'Đặt vai trò & việc', techTag: 'Role + Task', role: 'input' },
        { code: '02', label: 'Bơm bối cảnh thật', techTag: 'Context', role: 'process' },
        { code: '03', label: 'Chặn kiểu trả lời dở', techTag: 'Constraints', role: 'guard' },
        { code: '04', label: 'Chốt khung đầu ra', techTag: 'Output Schema', role: 'output' },
      ],
      conceptDeepDive: [
        {
          techTerm: 'Zero-shot vs. Structured',
          plainMeaning: 'Zero-shot là hỏi thẳng 1 câu không bối cảnh. Structured là chia thành mục rõ để AI bám sát ràng buộc.',
          contrastBefore: '"Lập kế hoạch ôn thi giúp mình."',
          contrastAfter: 'Vai trò + 90 phút/tối + yếu phần nào + bảng 4 cột.',
        },
        {
          techTerm: 'Negative Constraints',
          plainMeaning: 'Danh sách điều AI KHÔNG được làm (ví dụ: cấm khuyên sáo rỗng, cấm vượt quá 150 từ).',
          contrastBefore: 'AI viết dài dòng, chen câu "hãy chăm chỉ nhé".',
          contrastAfter: 'Cắt sạch phần thừa, chỉ giữ thông tin hành động.',
        },
        {
          techTerm: 'Output Format',
          plainMeaning: 'Ép kết quả trả về đúng dạng bảng, danh sách đánh số hoặc mục cố định để bạn đọc và dùng ngay.',
          contrastBefore: 'Một khối văn xuôi dày đặc khó quét mắt.',
          contrastAfter: 'Bảng gọn theo ngày, mục tiêu và cách tự kiểm.',
        },
      ],
      useWhen: [
        'Mọi lúc bạn cần đầu ra cụ thể dùng được ngay cho học tập hoặc công việc.',
        'Khi câu trả lời AI đang quá chung chung hoặc phải hỏi sửa lại nhiều lượt.',
      ],
      avoidWhen: [
        'Nhồi 10 yêu cầu rời rạc khác nhau vào cùng một câu lệnh quá dài.',
        'Chỉ ghi "hãy viết thật hay" mà không nói hay theo tiêu chí nào.',
      ],
      goldenRule: 'Nói rõ thứ bạn CẤM thường hiệu quả hơn gấp đôi việc chỉ nói thứ bạn muốn.',
      selfCheckQuestion: 'Trong đề tài của bạn, nếu giao đúng prompt đó cho một người bạn mới quen, họ có hiểu phải làm gì và làm thế nào là đạt không?',
    },
  },
  lab02: {
    labId: 'lab02',
    summary30s: {
      whatIsIt: 'Đóng gói một prompt tốt thành "kỹ năng tái sử dụng" có phần khung cố định và chỗ trống biến đầu vào.',
      whyNeedIt: 'Gõ lại cùng một yêu cầu mỗi tuần vừa tốn giờ vừa làm chất lượng đầu ra trồi sụt thất thường.',
      whatChanges: 'Chỉ cần thay 1 dòng dữ liệu đầu vào là lặp lại được cùng chất lượng ổn định qua nhiều lần chạy.',
      coreTechTerms: ['Reusable Skill', 'Input Variables', 'System Prompt'],
    },
    poster: {
      posterCode: 'POSTER 02 · REUSABLE SKILLS',
      headline: 'Đừng viết lại cùng một lời dặn lần thứ ba',
      metaphor: 'Giống thẻ công thức nấu ăn: định lượng gia vị giữ nguyên, mỗi bữa chỉ đổi nguyên liệu chính.',
      diagramNodes: [
        { code: '01', label: 'Tách phần hay lặp', techTag: 'Static Rules', role: 'input' },
        { code: '02', label: 'Gắn ô thay đổi', techTag: '{{variables}}', role: 'process' },
        { code: '03', label: 'Khóa quy chuẩn kiểm', techTag: 'Quality Gate', role: 'guard' },
        { code: '04', label: 'Lưu thành 1 tệp kỹ năng', techTag: 'SKILL.md', role: 'output' },
      ],
      conceptDeepDive: [
        {
          techTerm: 'System Prompt',
          plainMeaning: 'Lời dặn nền đóng đinh ở tầng trên cùng để AI giữ đúng vai trò, giọng văn và luật suốt cả phiên.',
          contrastBefore: 'Mỗi lần chat mới lại phải nhắc lại từ đầu.',
          contrastAfter: 'Nạp sẵn 1 lần, AI tự tuân thủ qua mọi lượt hỏi.',
        },
        {
          techTerm: 'Input Variables',
          plainMeaning: 'Các phần thay đổi theo từng lần chạy, đặt trong ngoặc nhọn để bạn không vô tình sửa hỏng phần luật.',
          contrastBefore: 'Sửa tay lộn xộn giữa câu hướng dẫn và dữ liệu.',
          contrastAfter: 'Luật cố định tách hẳn khỏi biến đầu vào mới.',
        },
        {
          techTerm: 'Consistency / Determinism',
          plainMeaning: 'Khả năng chạy 5 lần trên 5 đầu vào khác nhau vẫn ra cùng cấu trúc và mức độ chặt chẽ.',
          contrastBefore: 'Hôm nay bảng 4 cột, ngày mai thành văn xuôi.',
          contrastAfter: 'Lần nào cũng đúng đúng bố cục bạn đã thiết kế.',
        },
      ],
      useWhen: [
        'Một đầu việc bạn phải lặp lại từ 3 lần/tháng trở lên (tóm tắt bài đọc, viết email, lập lịch).',
        'Khi muốn chia sẻ quy trình cho thành viên khác trong nhóm cùng làm giống nhau.',
      ],
      avoidWhen: [
        'Công việc chỉ làm đúng 1 lần duy nhất rồi không bao giờ đụng lại.',
        'Đóng gói một skill quá sớm khi chưa thử nghiệm đủ để biết chỗ nào hay lỗi.',
      ],
      goldenRule: 'Tách cứng phần QUY TẮC (ít đổi) khỏi phần DỮ LIỆU ĐẦU VÀO (đổi mỗi ngày).',
      selfCheckQuestion: 'Công việc nào của riêng bạn đang bị gõ lại câu lệnh giống nhau mỗi tuần, và phần nào trong đó thực sự thay đổi?',
    },
  },
  lab03: {
    labId: 'lab03',
    summary30s: {
      whatIsIt: 'Kết nối AI với công cụ ngoài (tìm kiếm, đọc file, ghi chú) theo nguyên tắc chỉ cấp quyền tối thiểu cần dùng.',
      whyNeedIt: 'AI trò chuyện thuần túy bị kẹt trong chữ; nhưng cấp full quyền ghi/xóa/gửi thì 1 lỗi nhỏ cũng gây hậu quả thật.',
      whatChanges: 'Biến AI từ người chỉ nói suông thành trợ lý biết tra cứu, đọc tài liệu nhưng vẫn nằm trong vùng an toàn.',
      coreTechTerms: ['Tool Calling', 'Least Privilege', 'Read-only vs Write'],
    },
    poster: {
      posterCode: 'POSTER 03 · TOOL CALLING & PERMISSIONS',
      headline: 'Cho AI tay chân, nhưng khóa chặt chìa khóa',
      metaphor: 'Giống thực tập sinh: cho phép đọc tài liệu và soạn bản nháp, KHÔNG giao mật khẩu chuyển tiền hay nút gửi email.',
      diagramNodes: [
        { code: '01', label: 'AI nhận ra thiếu dữ liệu', techTag: 'Intent Check', role: 'input' },
        { code: '02', label: 'Gọi đúng công cụ được phép', techTag: 'Tool Call', role: 'process' },
        { code: '03', label: 'Chặn quyền ghi/xóa rủi ro', techTag: 'Least Privilege', role: 'guard' },
        { code: '04', label: 'Trả kết quả kèm kiểm tra', techTag: 'Safe Output', role: 'output' },
      ],
      conceptDeepDive: [
        {
          techTerm: 'Tool Calling',
          plainMeaning: 'Cơ chế để AI không tự đoán bằng trí nhớ cũ, mà yêu cầu hệ thống chạy một công cụ thật (đọc tệp, tìm lịch) rồi lấy kết quả về đọc.',
          contrastBefore: 'AI đoán bừa lịch học hoặc số liệu hôm nay.',
          contrastAfter: 'AI gọi công cụ đọc nguồn thật rồi mới trả lời.',
        },
        {
          techTerm: 'Least Privilege',
          plainMeaning: 'Nguyên tắc quyền tối thiểu: tác vụ chỉ cần ĐỌC thì tuyệt đối không cấp quyền SỬA, XÓA hay GỬI ra ngoài.',
          contrastBefore: 'Cho AI toàn quyền chỉnh thư mục và gửi tin.',
          contrastAfter: 'Chỉ đọc nguồn gốc; mọi thao tác ghi phải có bản nháp.',
        },
        {
          techTerm: 'Blast Radius',
          plainMeaning: 'Mức thiệt hại tối đa nếu AI làm sai. Khóa quyền càng chặt thì thiệt hại tối đa càng nhỏ.',
          contrastBefore: 'AI hiểu nhầm lệnh xóa sạch ghi chú cả học kỳ.',
          contrastAfter: 'Tệ nhất chỉ là 1 bản nháp sai dễ vứt bỏ.',
        },
      ],
      useWhen: [
        'Cần AI kiểm tra dữ liệu mới, đọc file PDF dài, tra bảng tính hoặc tương tác nhiều công cụ.',
        'Khi thiết kế luồng công việc có rủi ro gửi nhầm email hoặc ghi đè dữ liệu gốc.',
      ],
      avoidWhen: [
        'Cấp sẵn mọi quyền chỉ vì "cho tiện" khi thực tế chỉ cần đọc và tóm tắt.',
        'Tin tưởng công cụ tự động chạy thẳng mà không có bước xem lại ở việc quan trọng.',
      ],
      goldenRule: 'Mặc định luôn bắt đầu bằng CHỈ ĐỌC (Read-only); chỉ mở quyền GHI khi đã chứng minh an toàn.',
      selfCheckQuestion: 'Với bài toán của bạn, công cụ nào AI thực sự cần để đọc, và thao tác nào nếu AI tự làm sai sẽ gây phiền phức lớn nhất?',
    },
  },
  lab04: {
    labId: 'lab04',
    summary30s: {
      whatIsIt: 'Kỹ thuật ép AI chỉ trả lời dựa trên kho tài liệu gốc bạn cung cấp (RAG), kèm trích dẫn nguồn và quyền nói "chưa có".',
      whyNeedIt: 'AI rất giỏi nói trôi chảy cả những điều nó tự bịa (hallucination) khi gặp thông tin mới hoặc quy chế nội bộ.',
      whatChanges: 'Câu trả lời có thể kiểm chứng ngược lại đúng trang tài liệu gốc và giảm mạnh rủi ro thông tin sai.',
      coreTechTerms: ['RAG', 'Grounding', 'Abstention'],
    },
    poster: {
      posterCode: 'POSTER 04 · MEMORY & RAG',
      headline: 'Neo câu trả lời vào nguồn thật, cấm đoán mò',
      metaphor: 'Giống thí sinh được mở sách thi: trả lời phải ghi rõ "trang mấy, dòng nào"; sách không ghi thì trả lời "tài liệu chưa nêu".',
      diagramNodes: [
        { code: '01', label: 'Đưa đúng tài liệu gốc', techTag: 'Knowledge Base', role: 'input' },
        { code: '02', label: 'Tìm đúng đoạn liên quan', techTag: 'Retrieval (RAG)', role: 'process' },
        { code: '03', label: 'Ép dẫn nguồn & biết từ chối', techTag: 'Grounding + Abstain', role: 'guard' },
        { code: '04', label: 'Đáp án kiểm chứng được', techTag: 'Cited Answer', role: 'output' },
      ],
      conceptDeepDive: [
        {
          techTerm: 'RAG (Retrieval-Augmented Generation)',
          plainMeaning: 'Thay vì hỏi thẳng trí nhớ mơ hồ của AI, hệ thống TÌM đúng đoạn trong kho tài liệu bạn đưa trước rồi mới đưa cho AI tổng hợp câu trả lời.',
          contrastBefore: 'AI nhớ mang máng quy định chung từ Internet.',
          contrastAfter: 'AI đọc đúng file quy chế môn học bạn nạp vào.',
        },
        {
          techTerm: 'Grounding (Neo nguồn)',
          plainMeaning: 'Mỗi khẳng định quan trọng (số, ngày, điều kiện) phải gắn nhãn trích từ mục nào/trang nào để bạn bấm đối chiếu trong 5 giây.',
          contrastBefore: '"Thường sẽ bị trừ 10–20% điểm." (không nguồn).',
          contrastAfter: '"Trừ 15% sau 24 giờ [Nguồn: Đề cương, mục 4.2]."',
        },
        {
          techTerm: 'Abstention (Quyền từ chối)',
          plainMeaning: 'Dạy rõ cho AI: khi tìm trong kho nguồn không thấy đáp án, PHẢI nói thẳng "không có trong tài liệu" thay vì tự bịa cho có.',
          contrastBefore: 'Hỏi điều không có trong file, AI vẫn bịa hợp lý.',
          contrastAfter: 'AI báo "Chưa tìm thấy thông tin này trong nguồn gốc."',
        },
      ],
      useWhen: [
        'Hỏi đáp trên quy chế môn học, slide bài giảng, báo cáo PDF hoặc ghi chú cá nhân.',
        'Mọi tình huống mà bịa sai 1 con số, ngày nộp hay điều kiện đều gây hậu quả thật.',
      ],
      avoidWhen: [
        'Đổ cả trăm file rác, bản nháp cũ không lọc vào cùng 1 kho nguồn.',
        'Quên đọc đối chiếu nguồn khi câu trả lời ảnh hưởng điểm số, tiền bạc hoặc pháp lý.',
      ],
      goldenRule: 'Một câu nói thẳng "Tài liệu chưa đề cập" giá trị hơn 10 dòng văn trôi chảy nhưng tự bịa.',
      selfCheckQuestion: 'Trong bài của bạn, nguồn nào là "sự thật gốc" để AI phải bám theo, và câu hỏi nào AI nên trả lời "chưa đủ nguồn"?',
    },
  },
};
