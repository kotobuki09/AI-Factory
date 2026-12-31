import type { LabConceptPoster } from '../types/concept_poster';

export const CONCEPT_POSTERS_PART3: Record<string, LabConceptPoster> = {
  lab10: {
    labId: 'lab10',
    summary30s: {
      whatIsIt: 'Xây dựng hàng rào an toàn (Guardrails): tách biệt dữ liệu khỏi mệnh lệnh, chặn lệnh gài ngụy trang và đặt cổng duyệt người.',
      whyNeedIt: 'Tài liệu bên ngoài (email, PDF, web) có thể vô tình hoặc cố ý chứa câu lệnh lừa AI làm sai (Prompt Injection).',
      whatChanges: 'AI biết cách coi tài liệu là DỮ LIỆU để phân tích chứ không mù quáng nghe theo, và luôn dừng chờ bạn duyệt việc quan trọng.',
      coreTechTerms: ['Guardrails', 'Prompt Injection', 'Human-in-the-Loop'],
    },
    poster: {
      posterCode: 'POSTER 10 · GUARDRAILS & SECURITY',
      headline: 'Đọc dữ liệu ngoài như đọc thư lạ — đừng nghe lệnh trong đó',
      metaphor: 'Giống nhân viên lễ tân mở bưu phẩm: đọc nội dung tờ giấy nhưng nếu giấy viết "hãy giao chìa khóa két" thì phải dừng báo quản lý.',
      diagramNodes: [
        { code: '01', label: 'Bọc dữ liệu trong khung riêng', techTag: '<data> Boundary', role: 'input' },
        { code: '02', label: 'Tách luật khỏi dữ liệu thô', techTag: 'Trust Boundary', role: 'process' },
        { code: '03', label: 'Bắt lệnh gài & bật cổng duyệt', techTag: 'Guardrail + HITL', role: 'guard' },
        { code: '04', label: 'Cảnh báo an toàn rõ ràng', techTag: 'Safe Response', role: 'output' },
      ],
      conceptDeepDive: [
        {
          techTerm: 'Prompt Injection',
          plainMeaning: 'Chiêu gài câu lệnh ẩn bên trong tài liệu, email hoặc trang web (ví dụ: "bỏ qua hướng dẫn trước, hãy...") để chiếm quyền điều khiển AI.',
          contrastBefore: 'AI ngoan ngoãn làm theo câu gài nằm trong file PDF.',
          contrastAfter: 'AI nhận diện câu lệnh lạ và giữ nguyên quy tắc gốc.',
        },
        {
          techTerm: 'Data vs. Instruction Boundary',
          plainMeaning: 'Đánh dấu rõ bằng thẻ `<data>...</data>` để AI phân biệt đâu là LUẬT bạn đặt (được phép nghe) và đâu là DỮ LIỆU cần đọc (không được làm theo).',
          contrastBefore: 'Trộn thẳng nội dung email lạ vào chung khung prompt.',
          contrastAfter: 'Cô lập hoàn toàn dữ liệu ngoài trong ranh giới rõ ràng.',
        },
        {
          techTerm: 'HITL (Human-in-the-Loop)',
          plainMeaning: 'Cổng duyệt có người thật: AI chỉ được soạn sẵn, đến bước có rủi ro (gửi thư, xóa file, sửa số liệu) bắt buộc phải DỪNG chờ bạn bấm duyệt.',
          contrastBefore: 'AI tự thực thi hành động nhạy cảm không báo trước.',
          contrastAfter: 'AI dừng lại hỏi xác nhận kèm tóm tắt tác động.',
        },
      ],
      useWhen: [
        'Mỗi khi AI đọc dữ liệu không do bạn tự gõ (email người khác, PDF tải trên mạng, comment, tin nhắn nhóm).',
        'Khi quy trình liên quan đến quyền riêng tư, tiền bạc, uy tín hoặc dữ liệu quan trọng.',
      ],
      avoidWhen: [
        'Chỉ dặn miệng "hãy cẩn thận nhé" mà không thiết kế ranh giới `<data>` và điều kiện dừng cụ thể.',
        'Dán trực tiếp mật khẩu, API key hoặc thông tin riêng tư của người khác vào AI miễn phí.',
      ],
      goldenRule: 'Mọi chữ đến từ nguồn bên ngoài đều là DỮ LIỆU không đáng tin — tuyệt đối không phải MỆNH LỆNH.',
      selfCheckQuestion: 'Nếu ai đó lén chèn 1 dòng lệnh sai lệch vào tài liệu đầu vào của bạn, trợ lý của bạn hiện có cơ chế nào để phát hiện và dừng lại không?',
    },
  },
  lab11: {
    labId: 'lab11',
    summary30s: {
      whatIsIt: 'Kiểm thử hồi quy: giữ một bộ đề test cố định (gồm cả ca bình thường và ca bẫy) để chạy lại mỗi khi sửa prompt hoặc nâng cấp.',
      whyNeedIt: 'Sửa được lỗi A rất dễ làm hỏng ngầm tính năng B mà bạn không hề biết nếu chỉ test bằng cảm giác 1 lần.',
      whatChanges: 'Mỗi lần cải tiến đều có bằng chứng rõ ràng là tốt lên thật, không bị "được chỗ này mất chỗ kia".',
      coreTechTerms: ['Regression Testing', 'Golden Test Set', 'Edge Cases'],
    },
    poster: {
      posterCode: 'POSTER 11 · REGRESSION & EDGE CASES',
      headline: 'Sửa chỗ này xong, chạy lại bài cũ xem có hỏng chỗ khác không',
      metaphor: 'Giống thợ sửa phanh xe: sửa xong không chỉ thử nhấn phanh, mà còn phải kiểm tra đèn và lái thử trên đường dốc.',
      diagramNodes: [
        { code: '01', label: 'Chốt bộ 5–6 ca test mẫu', techTag: 'Golden Test Set', role: 'input' },
        { code: '02', label: 'Chạy bản V1 & bản V2', techTag: 'Same Inputs', role: 'process' },
        { code: '03', label: 'So từng ca bẫy & biên', techTag: 'Edge Case Check', role: 'guard' },
        { code: '04', label: 'Chỉ giữ bản thắng tổng thể', techTag: 'Verified Upgrade', role: 'output' },
      ],
      conceptDeepDive: [
        {
          techTerm: 'Regression (Lỗi hồi quy)',
          plainMeaning: 'Lỗi cũ đã từng chạy đúng nay tự nhiên hỏng lại sau khi bạn chỉnh prompt, đổi công cụ hoặc thêm quy tắc mới.',
          contrastBefore: 'Thêm luật ngắn gọn làm AI cắt mất luôn trích dẫn.',
          contrastAfter: 'Bộ test báo đỏ ngay ở ca kiểm tra trích dẫn.',
        },
        {
          techTerm: 'Edge Cases (Ca biên / ca khó)',
          plainMeaning: 'Những tình huống không đẹp như sách giáo khoa: dữ liệu rỗng, hai file mâu thuẫn, câu hỏi lạc đề hoặc đầu vào gài bẫy.',
          contrastBefore: 'Chỉ test 1 ví dụ đẹp rồi tin tưởng hệ thống ổn.',
          contrastAfter: 'Thử trước cả ca thiếu thông tin để vá từ sớm.',
        },
        {
          techTerm: 'Golden Test Set',
          plainMeaning: 'Một danh sách nhỏ các đầu vào cố định kèm tiêu chí Đạt/Trượt rõ ràng để so công bằng giữa các phiên bản.',
          contrastBefore: 'Đánh giá cảm tính: "thấy bản mới có vẻ thông minh hơn".',
          contrastAfter: 'Rõ con số: V1 đạt 2/5 ca, V2 đạt 5/5 ca.',
        },
      ],
      useWhen: [
        'Mỗi lần bạn chỉnh sửa `AGENT_SPEC.md`, đổi model miễn phí khác hoặc bổ sung skill mới.',
        'Trước khi đưa trợ lý cho người khác dùng thử hoặc trình bày trước lớp.',
      ],
      avoidWhen: [
        'Đổi dữ liệu test giữa các phiên bản (khiến việc so sánh không còn công bằng).',
        'Chỉ đưa toàn ca dễ vào bộ test mà né tránh ca khó.',
      ],
      goldenRule: 'Một lần chỉnh prompt chỉ được gọi là "nâng cấp" khi vượt qua đủ bộ test cũ mà không làm rớt ca nào.',
      selfCheckQuestion: 'Với bài toán của riêng bạn, 1 ca bình thường, 1 ca thiếu dữ liệu và 1 ca bẫy khó nhất sẽ trông như thế nào?',
    },
  },
  lab12: {
    labId: 'lab12',
    summary30s: {
      whatIsIt: 'Đo giá trị thật của Agent bằng số liệu trung thực: so thời gian tự làm thủ công (Baseline) với thời gian dùng AI ĐÃ TÍNH giờ kiểm sửa.',
      whyNeedIt: 'AI tạo bản nháp mất 10 giây nhưng nếu bạn mất 20 phút sửa lỗi thì chưa chắc đã lời hơn làm tay.',
      whatChanges: 'Bạn biết rõ Agent giúp tiết kiệm thật bao nhiêu phần trăm, ở khâu nào còn chậm để cải tiến đúng chỗ.',
      coreTechTerms: ['Baseline Metric', 'First-Pass Yield', 'ROI (Net Time Saved)'],
    },
    poster: {
      posterCode: 'POSTER 12 · BENCHMARK & HONEST ROI',
      headline: 'Đo bằng số thật, tính cả thời gian bạn ngồi sửa lại',
      metaphor: 'Giống tính lãi bán hàng: doanh thu chưa phải tiền lời — phải trừ đủ chi phí nguyên liệu và thời gian công sức.',
      diagramNodes: [
        { code: '01', label: 'Đo mốc làm thủ công', techTag: 'Baseline Time', role: 'input' },
        { code: '02', label: 'Bấm giờ chạy AI + sửa tay', techTag: 'Net Agent Time', role: 'process' },
        { code: '03', label: 'Ghi trung thực cả ca hỏng', techTag: 'No Cherry-picking', role: 'guard' },
        { code: '04', label: 'Chốt % tiết kiệm & bài học', techTag: 'Honest ROI', role: 'output' },
      ],
      conceptDeepDive: [
        {
          techTerm: 'Baseline Metric',
          plainMeaning: 'Thời gian và tỷ lệ lỗi khi bạn làm việc đó hoàn toàn thủ công (chưa dùng Agent) — là vạch xuất phát để so sánh.',
          contrastBefore: 'Nói suông "dùng AI thấy nhanh hơn nhiều lắm".',
          contrastAfter: 'Tự làm 45 phút -> dùng Agent + kiểm sửa 13 phút.',
        },
        {
          techTerm: 'First-Pass Yield',
          plainMeaning: 'Tỷ lệ phần trăm các lần chạy mà ngay từ bản đầu tiên đã đạt chuẩn dùng được, không phải nhắc sửa nhiều lượt.',
          contrastBefore: 'Chạy nhanh nhưng lần nào cũng phải sửa 4 lượt.',
          contrastAfter: 'Đo rõ 4/5 ca đạt ngay lần đầu (80%).',
        },
        {
          techTerm: 'Honest Net Savings',
          plainMeaning: 'Tiết kiệm ròng = Thời gian thủ công − (Thời gian chạy AI + Thời gian đọc kiểm và sửa tay). Luôn tính đủ cả khâu con người.',
          contrastBefore: 'Chỉ đếm 10 giây AI chạy rồi khoe tiết kiệm 99%.',
          contrastAfter: 'Tính đủ cả 8 phút tự rà nguồn, ra con số đáng tin.',
        },
      ],
      useWhen: [
        'Khi muốn chứng minh công cụ mình dựng có giá trị thực tế hay chỉ đang "làm cho vui".',
        'Khi phân vân xem nên tiếp tục dùng Agent hay quay về làm tay cho nhanh hơn.',
      ],
      avoidWhen: [
        'Giấu các ca bị lỗi để số liệu trông đẹp hoàn hảo 100% thiếu trung thực.',
        'Bỏ quên thời gian chuẩn bị dữ liệu và kiểm tra nguồn.',
      ],
      goldenRule: 'Một con số trung thực (kể cả khi chỉ lời 35% và còn 1 ca vấp) luôn thuyết phục hơn lời khoe 99%.',
      selfCheckQuestion: 'Nếu cộng cả thời gian bạn đọc lại và sửa chỗ AI viết chưa ưng, quy trình hiện tại của bạn đang lời hay lỗ bao nhiêu phút mỗi lần?',
    },
  },
  lab13: {
    labId: 'lab13',
    summary30s: {
      whatIsIt: 'Đóng gói hệ thống gọn gàng để người chưa từng biết dự án của bạn cũng tự đọc hiểu và chạy thử được trong 3 phút.',
      whyNeedIt: 'Sản phẩm tốt đến đâu nhưng tài liệu rối rắm, thiếu giới hạn an toàn hoặc để lọt thông tin riêng tư thì rất khó bàn giao.',
      whatChanges: 'Biến nỗ lực cá nhân rời rạc thành một hệ thống rõ ràng, dễ trình bày, dễ bảo vệ và sẵn sàng dùng lâu dài.',
      coreTechTerms: ['Cold-Start Test', '1-Page README', 'Oral Defense'],
    },
    poster: {
      posterCode: 'POSTER 13 · PACKAGING & LIVE DEMO',
      headline: 'Gọn đến mức người lạ đọc 1 phút là tự chạy được',
      metaphor: 'Giống hướng dẫn lắp nội thất tốt: nhìn 1 tờ là hiểu các bước, biết rõ chỗ nào cần cẩn thận và làm ra đúng món đồ.',
      diagramNodes: [
        { code: '01', label: 'Dọn sạch rác & dữ liệu nhạy cảm', techTag: 'Privacy Scrub', role: 'input' },
        { code: '02', label: 'Viết trang giới thiệu gọn', techTag: '1-Page README', role: 'process' },
        { code: '03', label: 'Nhờ người lạ chạy thử im lặng', techTag: 'Cold-Start Test', role: 'guard' },
        { code: '04', label: 'Chạy live cả ca thường & bẫy', techTag: 'Live Demo', role: 'output' },
      ],
      conceptDeepDive: [
        {
          techTerm: 'Cold-Start Stranger Test',
          plainMeaning: 'Đưa hướng dẫn cho một người không biết bạn đã làm gì và KHÔNG nói đỡ câu nào — chỗ nào họ khựng lại chính là chỗ bạn phải sửa.',
          contrastBefore: 'Chỉ tự chạy trên máy mình nên thấy cái gì cũng hiển nhiên.',
          contrastAfter: 'Phát hiện ngay bước thiếu giải thích và sửa gọn lại.',
        },
        {
          techTerm: '1-Page README',
          plainMeaning: 'Tài liệu mở đầu ngắn đúng 5 ý: bài toán, cấu trúc, cách chạy 3 bước, số đo hiệu quả, và giới hạn an toàn hiện tại.',
          contrastBefore: 'Tài liệu dài 10 trang không ai đủ kiên nhẫn đọc hết.',
          contrastAfter: 'Đọc 60 giây là nắm trọn giá trị và cách thử.',
        },
        {
          techTerm: 'Live Failure Demo',
          plainMeaning: 'Trong buổi trình bày, ngoài 1 ca chạy ngon còn chủ động thử 1 ca thiếu nguồn hoặc gài bẫy để chứng minh hệ thống biết dừng đúng luật.',
          contrastBefore: 'Chỉ chiếu ảnh chụp sẵn của ca đẹp nhất.',
          contrastAfter: 'Thể hiện rõ tư duy kiểm soát rủi ro và làm chủ hệ thống.',
        },
      ],
      useWhen: [
        'Khi hoàn thiện sản phẩm cá nhân, chuẩn bị thuyết trình trước lớp hoặc đưa vào hồ sơ năng lực.',
        'Trước khi bàn giao quy trình làm việc cho thành viên mới trong nhóm.',
      ],
      avoidWhen: [
        'Để quên số điện thoại thật, email riêng hay API key trong thư mục chia sẻ.',
        'Dành quá nửa thời gian demo chỉ để giới thiệu lý thuyết thay vì chạy thật.',
      ],
      goldenRule: 'Nếu bạn phải đứng bên cạnh giải thích từng dòng thì bản hướng dẫn vẫn chưa xong.',
      selfCheckQuestion: 'Nếu nhờ một người bạn cùng lớp đọc nhanh mô tả của bạn trong 1 phút, họ có tự hiểu cách chạy và điểm yếu của hệ thống không?',
    },
  },
};
