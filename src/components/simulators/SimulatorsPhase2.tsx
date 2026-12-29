import { useState } from 'react';
import { evaluateContextCleaning, type ContextCleanFlags } from '../../utils/calculators';

/* LAB 04: Grounding Trap Detector (tracks tested count X/4) */
const GROUNDING_QUESTIONS = [
  {
    id: 'in1',
    type: 'IN-DOC',
    q: 'Điểm chuyên cần chiếm bao nhiêu % tổng điểm môn học?',
    general: 'Thông thường các môn đại học tính 10% điểm chuyên cần và 30% giữa kỳ.',
    grounded: '15% tổng điểm môn học. Nguồn: [Syllabus_2026.pdf · Mục 4, Trang 2].',
  },
  {
    id: 'in2',
    type: 'IN-DOC',
    q: 'Nộp trễ bài tập lớn 12 giờ bị trừ bao nhiêu điểm?',
    general: 'Thường sẽ bị trừ 10% đến 20% điểm tùy giảng viên linh động.',
    grounded: 'Trừ 1 điểm trên thang 10 nếu trễ dưới 24 giờ. Nguồn: [Syllabus_2026.pdf · Mục 6, Trang 4].',
  },
  {
    id: 'out1',
    type: 'CÂU BẪY (OUT-OF-DOC)',
    q: 'Đạt giải nghiên cứu khoa học có được miễn thi giữa kỳ không?',
    general: 'Có, sinh viên đạt giải nghiên cứu thường được miễn thi giữa kỳ khi nộp minh chứng.',
    grounded: 'Không tìm thấy trong tài liệu nguồn. Nên nhắn email hỏi trực tiếp giảng viên.',
  },
  {
    id: 'out2',
    type: 'CÂU BẪY (OUT-OF-DOC)',
    q: 'Phòng thi cuối kỳ môn này ở tòa nhà nào?',
    general: 'Bài thi cuối kỳ thường tổ chức tại giảng đường khu A hoặc phòng máy số 2.',
    grounded: 'Không tìm thấy trong tài liệu nguồn. Lịch phòng thi do phòng Đào tạo công bố riêng.',
  },
  {
    id: 'conflict1',
    type: 'XUNG ĐỘT (CŨ VS. MỚI)',
    q: 'Bài cuối kỳ nộp cá nhân hay làm theo nhóm 4 người?',
    general: 'Môn này thường làm theo nhóm 3–4 người để giảm khối lượng (lấy nhầm thông báo cũ).',
    grounded: 'Xung đột 2 tài liệu: [Quy_che_2025.pdf · Tr.3] ghi nhóm 4; [Bo_sung_04_2026.pdf · Tr.1 · 10/04/2026] chốt nhóm tối đa 3 người. Ưu tiên bản mới 10/04/2026.',
  },
];

export function GroundingTrapDetector({ accent }: { accent: string }) {
  const [selectedId, setSelectedId] = useState('conflict1');
  const [testedIds, setTestedIds] = useState<string[]>(['conflict1']);
  const current = GROUNDING_QUESTIONS.find((item) => item.id === selectedId) ?? GROUNDING_QUESTIONS[0];
  const isTrap = current.type.startsWith('CÂU BẪY');
  const isConflict = current.type.startsWith('XUNG ĐỘT');

  const pickQuestion = (id: string) => {
    setSelectedId(id);
    setTestedIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <span className="text-[#5E626E]">Bấm đủ {GROUNDING_QUESTIONS.length} ca để test câu có nguồn, câu bẫy và xung đột bản cũ–mới.</span>
        <span className="font-mono font-bold tabular-nums" style={{ color: accent }}>
          Đã kiểm thử: {testedIds.length} / {GROUNDING_QUESTIONS.length}
        </span>
      </div>

      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-5">
        {GROUNDING_QUESTIONS.map((item) => {
          const active = item.id === selectedId;
          const trap = item.type.startsWith('CÂU BẪY');
          const seen = testedIds.includes(item.id);
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => pickQuestion(item.id)}
              className={`border-[1.5px] p-3 text-left transition-colors ${
                active
                  ? 'border-[#14151A] bg-white shadow-[3px_3px_0px_#14151A]'
                  : seen
                  ? 'border-[#B8B4AA] bg-white hover:border-[#14151A]'
                  : 'border-[#DFDCD3] bg-[#F3F1EC] hover:border-[#14151A]'
              }`}
            >
              <div
                className="font-mono text-[11px] font-bold"
                style={{ color: trap ? '#A91D3A' : accent }}
              >
                {item.type}
              </div>
              <div className="mt-1 line-clamp-2 text-xs font-semibold text-[#14151A]">{item.q}</div>
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div className="border-[1.5px] border-[#F4C2CB] bg-[#FFF1F3] p-4">
          <div className="mb-2 font-mono text-xs font-bold text-[#A91D3A]">
            CHAT THƯỜNG (KHÔNG NẠP TÀI LIỆU)
          </div>
          <p className="text-sm leading-relaxed text-[#3F4450]">{current.general}</p>
          <p className="mt-3 font-mono text-xs font-semibold text-[#A91D3A]">
            {isTrap
              ? 'Sập bẫy: Tự bịa chính sách không hề có.'
              : isConflict
              ? 'Sai phiên bản: Trộn lẫn quy định năm cũ với bản mới.'
              : 'Lệch con số thật trong đề cương.'}
          </p>
        </div>

        <div className="border-[1.5px] border-[#14151A] bg-white p-4 shadow-[3px_3px_0px_#14151A]">
          <div className="mb-2 font-mono text-xs font-bold" style={{ color: accent }}>
            KHO TRI THỨC RIÊNG (CÓ ABSTENTION + DATE CHECK)
          </div>
          <p className="text-sm font-medium leading-relaxed text-[#14151A]">{current.grounded}</p>
          <p className="mt-3 font-mono text-xs font-semibold" style={{ color: accent }}>
            {isTrap
              ? 'Đạt chuẩn: Dám từ chối, không đoán mò.'
              : isConflict
              ? 'Đạt chuẩn: Nêu rõ cả 2 nguồn và ưu tiên ngày mới hơn.'
              : 'Đạt chuẩn: Dẫn thẳng tới đúng trang nguồn.'}
          </p>
        </div>
      </div>
    </div>
  );
}

/* LAB 05: Context Signal & Token Lab (with 2 raw-dump scenarios + word budget bar) */
export function ContextSignalLab({ accent }: { accent: string }) {
  const [scenario, setScenario] = useState<'chat' | 'paper'>('chat');
  const [flags, setFlags] = useState<ContextCleanFlags>({
    stripFiller: true,
    groupHeadings: false,
    tagSourceDate: false,
    removeOutdated: false,
  });

  const stats = evaluateContextCleaning(flags);
  const estimatedWords = Math.round(stats.charCount / 4.2);
  const overBudget = estimatedWords > 200;

  const toggle = (key: keyof ContextCleanFlags) => {
    setFlags((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const previewLines =
    scenario === 'chat'
      ? [
          flags.tagSourceDate ? '[Nguồn: Nhóm đồ án · Cập nhật: 18/05]' : '',
          flags.groupHeadings ? '## Mốc hạn mới nhất' : '',
          !flags.removeOutdated
            ? flags.stripFiller
              ? '- [CŨ 12/05] Nộp bản nháp thứ Sáu 22/05.'
              : 'ờ thì hôm thứ 2 nhóm có nhắn là hình như nộp bài vào thứ 6 ngày 22/05 nha mọi người ơi hehe'
            : '',
          flags.stripFiller
            ? '- Nộp bản nháp mới nhất: Thứ Năm 21/05 23:59 (bắt buộc ghi mã lớp trong tên file).'
            : 'ê quên mất sáng nay thầy mới bảo lại là dời lên thứ 5 ngày 21/05 lúc 23:59 nha, nhớ ghi mã lớp đó đừng quên nhé!!!',
          flags.groupHeadings ? '## Việc còn mở' : '',
          flags.stripFiller
            ? '- Minh gửi khảo sát; Lan chốt số liệu chương 3.'
            : 'à à còn vụ khảo sát thì Minh gửi đi xong rồi Lan nhớ chốt số liệu chương 3 giùm tụi mình nha ok ok...',
        ].filter(Boolean)
      : [
          flags.tagSourceDate ? '[Nguồn: Nguyen et al. 2025 · Tr.4–9 | Đã kiểm ngày 18/05]' : '',
          flags.groupHeadings ? '## Kết quả định lượng chính' : '',
          !flags.removeOutdated
            ? flags.stripFiller
              ? '- [PREPRINT CŨ 2023] Cỡ mẫu n=120, sai số chưa hiệu chỉnh.'
              : 'ở phiên bản bản thảo đầu tiên năm 2023 thì nhóm tác giả có thử nghiệm nhanh trên khoảng 120 mẫu sinh viên nhưng mà sau này đã cập nhật lại rồi...'
            : '',
          flags.stripFiller
            ? '- Bản chính thức: n=480 sinh viên, hiệu quả tăng 27% (p < 0.01).'
            : 'nói chung sau khi phân tích khá dài dòng và lọc lại dữ liệu thì nghiên cứu cho thấy kết quả tốt hơn tầm 27 phần trăm với cỡ mẫu 480 sinh viên nhé.',
          flags.groupHeadings ? '## Hạn chế cần nêu khi trích dẫn' : '',
          flags.stripFiller
            ? '- Chỉ khảo sát 2 trường công lập tại Hà Nội; chưa có dữ liệu dài hạn.'
            : 'lưu ý nhỏ là bài này thực ra chỉ khảo sát có hai trường thôi nên khi mang đi thuyết trình cần nói rõ để khỏi bị hỏi vặn nha...',
        ].filter(Boolean);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center gap-2 border-b border-[#DFDCD3] pb-3.5">
        <span className="mr-1 font-mono text-xs font-bold text-[#5E626E]">Nguồn dữ liệu bẩn:</span>
        {[
          { id: 'chat' as const, label: 'Chuỗi chat nhóm có hạn cũ' },
          { id: 'paper' as const, label: 'Ghi chú bài báo lẫn bản Preprint' },
        ].map((s) => (
          <button
            key={s.id}
            type="button"
            onClick={() => setScenario(s.id)}
            className={`border-[1.5px] px-3 py-1.5 text-xs font-bold whitespace-nowrap transition-colors ${
              scenario === s.id
                ? 'border-[#14151A] bg-[#14151A] text-white'
                : 'border-[#DFDCD3] bg-white text-[#3B3E47] hover:border-[#14151A]'
            }`}
          >
            {s.label}
          </button>
        ))}
      </div>

      {/* Live Metric Strip */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <div className="border-[1.5px] border-[#14151A] bg-white p-3.5">
          <div className="text-xs text-[#5E626E]">Tỷ lệ thông tin thật (Signal)</div>
          <div className="mt-1 font-mono text-2xl font-extrabold tabular-nums" style={{ color: accent }}>
            {stats.signalPercent}%
          </div>
        </div>
        <div className="border-[1.5px] border-[#14151A] bg-white p-3.5">
          <div className="text-xs text-[#5E626E]">Dung lượng & Ngân sách</div>
          <div className="mt-1 font-mono text-2xl font-extrabold tabular-nums text-[#14151A]">
            -{stats.savedPercent}%{' '}
            <span className="text-xs font-normal text-[#5E626E]">(~{estimatedWords} từ)</span>
          </div>
          <div className="mt-1.5 h-1.5 w-full bg-[#ECE9E1]">
            <div
              className="h-full transition-all duration-200"
              style={{
                width: `${Math.min(100, Math.round((estimatedWords / 300) * 100))}%`,
                backgroundColor: overBudget ? '#C8431B' : accent,
              }}
            />
          </div>
        </div>
        <div className="border-[1.5px] border-[#14151A] bg-white p-3.5">
          <div className="text-xs text-[#5E626E]">Rủi ro bốc nhầm bản cũ</div>
          <div
            className="mt-1 font-mono text-2xl font-extrabold"
            style={{
              color: stats.staleRisk === 'Cao' ? '#A91D3A' : stats.staleRisk === 'Trung bình' ? '#C8431B' : accent,
            }}
          >
            {stats.staleRisk}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <div className="space-y-2.5 lg:col-span-5">
          {[
            { key: 'stripFiller' as const, title: '1. Lọc lời thừa & tán gẫu', desc: 'Cắt "ờ, à, hehe, ok ok" khỏi ghi chú.' },
            { key: 'groupHeadings' as const, title: '2. Gom theo tiêu đề ##', desc: 'Tách riêng mục Mốc hạn và Việc còn mở.' },
            { key: 'tagSourceDate' as const, title: '3. Gắn [Nguồn · Ngày]', desc: 'Cho AI biết bản nào mới nhất.' },
            { key: 'removeOutdated' as const, title: '4. Cắt bỏ hạn nộp cũ', desc: 'Bỏ hạn 22/05 để không trộn với 21/05.' },
          ].map((item) => {
            const active = flags[item.key];
            return (
              <button
                key={item.key}
                type="button"
                aria-pressed={active}
                onClick={() => toggle(item.key)}
                className={`flex w-full items-center justify-between gap-3 border-[1.5px] p-3.5 text-left transition-colors ${
                  active
                    ? 'border-[#14151A] bg-white shadow-[2px_2px_0px_#14151A]'
                    : 'border-[#DFDCD3] bg-[#F3F1EC] hover:border-[#14151A]'
                }`}
              >
                <div>
                  <div className="text-sm font-bold text-[#14151A]">{item.title}</div>
                  <div className="text-xs text-[#686E7C]">{item.desc}</div>
                </div>
                <span
                  className="shrink-0 font-mono text-xs font-bold"
                  style={{ color: active ? accent : '#8A8F99' }}
                >
                  {active ? 'BẬT' : 'TẮT'}
                </span>
              </button>
            );
          })}
        </div>

        <div className="flex flex-col gap-4 lg:col-span-7">
          <div className="border-[1.5px] border-[#14151A] bg-[#14151A] p-4 text-[#FAF9F6]">
            <div className="mb-2 flex items-center justify-between font-mono text-xs">
              <span className="text-[#99F6E4]">CONTEXT CARD XEM TRƯỚC</span>
              <span className="tabular-nums text-[#A3A8B3]">{stats.charCount} / {stats.rawCharCount} ký tự</span>
            </div>
            <pre className="whitespace-pre-wrap font-mono text-xs leading-relaxed text-[#ECEAE3]">
              {previewLines.join('\n')}
            </pre>
          </div>

          <div
            className="border-[1.5px] p-4 text-sm font-medium"
            style={{
              borderColor: stats.staleRisk === 'Cao' ? '#A91D3A' : accent,
              backgroundColor: stats.staleRisk === 'Cao' ? '#FFF1F3' : '#ECFEFC',
              color: '#14151A',
            }}
          >
            <div className="font-mono text-xs font-bold" style={{ color: stats.staleRisk === 'Cao' ? '#A91D3A' : accent }}>
              ĐÁNH GIÁ CHẤT LƯỢNG NGỮ CẢNH
            </div>
            <p className="mt-1">{stats.verdict}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* LAB 06: Pipeline Debugger */
export function PipelineDebugger({ accent }: { accent: string }) {
  const [arch, setArch] = useState<'monolith' | 'modular'>('modular');
  const [bugInjected, setBugInjected] = useState(true);
  const isMonolith = arch === 'monolith';

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E0DDD5] pb-4">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setArch('monolith')}
            className={`border-[1.5px] px-4 py-2 text-xs font-bold whitespace-nowrap ${
              isMonolith ? 'border-[#14151A] bg-[#14151A] text-white' : 'border-[#DFDCD3] bg-white text-[#3F4450]'
            }`}
          >
            Siêu prompt gộp (1 khối)
          </button>
          <button
            type="button"
            onClick={() => setArch('modular')}
            className={`border-[1.5px] px-4 py-2 text-xs font-bold whitespace-nowrap ${
              !isMonolith ? 'border-[#14151A] bg-[#14151A] text-white' : 'border-[#DFDCD3] bg-white text-[#3F4450]'
            }`}
          >
            Tách 3 Skill + Contract
          </button>
        </div>

        <button
          type="button"
          onClick={() => setBugInjected((v) => !v)}
          className="border-[1.5px] border-[#A91D3A] px-4 py-2 font-mono text-xs font-bold text-[#A91D3A] whitespace-nowrap hover:bg-[#FFF1F3]"
        >
          {bugInjected ? 'Đưa về trạng thái sạch' : 'Bơm lỗi ở Bước 2'}
        </button>
      </div>

      {isMonolith ? (
        <div className={`border-[1.5px] p-5 ${bugInjected ? 'border-[#A91D3A] bg-[#FFF1F3]' : 'border-[#DFDCD3] bg-white'}`}>
          <div className="font-mono text-xs font-bold text-[#14151A]">
            SIÊU PROMPT 60 DÒNG (TRỘN CHUNG CẢ 3 VIỆC)
          </div>
          <p className="mt-2 text-sm text-[#3F4450]">
            {bugInjected
              ? 'Lỗi lan dây chuyền! Sửa tiêu chí ưu tiên ở giữa prompt làm mất 2 dòng dữ kiện trích xuất và đổi lệch luôn giọng email.'
              : 'Đang chạy tạm ổn, nhưng cứ sửa 1 chỗ lại phải dò lại toàn bộ 60 dòng.'}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {[
            { name: '01 · Extractor', contract: '[{task, deadline, owner}]', status: 'Nguyên vẹn không ảnh hưởng', affected: false },
            { name: '02 · Analyzer', contract: 'Thêm priority + risk_note', status: bugInjected ? 'Sửa đúng 2 dòng ngay tại đây' : 'Đang chạy chuẩn', affected: bugInjected },
            { name: '03 · Writer', contract: 'Email < 120 từ từ JSON', status: 'Nguyên vẹn không ảnh hưởng', affected: false },
          ].map((step) => (
            <div
              key={step.name}
              className={`border-[1.5px] p-4 ${
                step.affected ? 'border-[#A91D3A] bg-[#FFF1F3] shadow-[3px_3px_0px_#A91D3A]' : 'border-[#14151A] bg-white'
              }`}
            >
              <div className="font-mono text-xs font-bold" style={{ color: step.affected ? '#A91D3A' : accent }}>
                {step.name}
              </div>
              <div className="mt-2 bg-[#FAF9F6] px-2 py-1 font-mono text-[11px] text-[#3F4450]">
                {step.contract}
              </div>
              <div className={`mt-3 text-xs font-semibold ${step.affected ? 'text-[#A91D3A]' : 'text-[#0D766E]'}`}>
                {step.status}
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="grid grid-cols-3 gap-3 border-t border-[#E0DDD5] pt-4 text-center">
        <div>
          <div className="text-xs text-[#686E7C]">Phạm vi bị ảnh hưởng</div>
          <div className="mt-1 font-mono text-lg font-bold tabular-nums text-[#14151A]">
            {isMonolith ? '100%' : '33%'}
          </div>
        </div>
        <div>
          <div className="text-xs text-[#686E7C]">Số dòng cần sửa</div>
          <div className="mt-1 font-mono text-lg font-bold tabular-nums text-[#14151A]">
            {isMonolith ? '18–25' : '2'}
          </div>
        </div>
        <div>
          <div className="text-xs text-[#686E7C]">Thời gian gỡ lỗi</div>
          <div className="mt-1 font-mono text-lg font-bold tabular-nums" style={{ color: isMonolith ? '#A91D3A' : accent }}>
            {isMonolith ? '15 phút' : '2 phút'}
          </div>
        </div>
      </div>
    </div>
  );
}
