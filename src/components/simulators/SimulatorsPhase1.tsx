import { useState } from 'react';
import { Copy, Check } from 'lucide-react';
import {
  evaluatePromptBuilder,
  PROMPT_PRESETS,
  type PromptBuilderFlags,
} from '../../utils/calculators';

/* LAB 01: Prompt Precision Builder with 3 scenario presets */
export function PromptPrecisionBuilder({ accent }: { accent: string }) {
  const [presetId, setPresetId] = useState(PROMPT_PRESETS[0].id);
  const [flags, setFlags] = useState<PromptBuilderFlags>({
    role: true,
    task: true,
    context: false,
    negativeConstraint: false,
    outputTable: false,
  });
  const [copied, setCopied] = useState(false);

  const preset = PROMPT_PRESETS.find((p) => p.id === presetId) ?? PROMPT_PRESETS[0];
  const result = evaluatePromptBuilder(flags, preset);

  const items: Array<{ key: keyof PromptBuilderFlags; label: string; desc: string }> = [
    { key: 'role', label: 'Role (Vai trò)', desc: 'Định hướng đúng giọng và góc nhìn.' },
    { key: 'task', label: 'Task (Nhiệm vụ rõ)', desc: 'Động từ cụ thể kèm phạm vi công việc.' },
    { key: 'context', label: 'Context (Bối cảnh thật)', desc: 'Thời gian rảnh, trình độ, phần còn yếu.' },
    { key: 'negativeConstraint', label: 'Điều không được làm', desc: 'Chặn câu trả lời sáo rỗng hoặc quá dài.' },
    { key: 'outputTable', label: 'Khuôn đầu ra (Format)', desc: 'Chốt sẵn bảng hoặc đầu mục dùng ngay.' },
  ];

  const handleCopy = () => {
    navigator.clipboard?.writeText(result.promptText).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center gap-2 border-b border-[#E0DDD5] pb-3.5">
        <span className="mr-1 font-mono text-xs font-semibold text-[#686E7C]">Chọn mẫu thử:</span>
        {PROMPT_PRESETS.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => setPresetId(p.id)}
            className={`border-[1.5px] px-3 py-1.5 text-xs font-bold whitespace-nowrap transition-colors ${
              presetId === p.id
                ? 'border-[#14151A] bg-[#14151A] text-white'
                : 'border-[#DFDCD3] bg-white text-[#3F4450] hover:border-[#14151A]'
            }`}
          >
            {p.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="space-y-2.5 lg:col-span-5">
          <div className="flex items-baseline justify-between pb-1">
            <span className="text-sm font-bold text-[#14151A]">Bật / tắt thành phần câu lệnh</span>
            <span className="font-mono text-xs tabular-nums text-[#686E7C]">
              {result.activeCount}/5 mảnh
            </span>
          </div>
          {items.map((item) => {
            const active = flags[item.key];
            return (
              <button
                key={item.key}
                type="button"
                aria-pressed={active}
                onClick={() => setFlags((prev) => ({ ...prev, [item.key]: !prev[item.key] }))}
                className={`flex w-full items-start justify-between gap-3 border-[1.5px] p-3.5 text-left transition-colors ${
                  active
                    ? 'border-[#14151A] bg-white shadow-[2px_2px_0px_#14151A]'
                    : 'border-[#DFDCD3] bg-[#F3F1EC] text-[#686E7C] hover:border-[#9A968C]'
                }`}
              >
                <div>
                  <div className="text-sm font-bold text-[#14151A]">{item.label}</div>
                  <div className="mt-0.5 text-xs text-[#686E7C]">{item.desc}</div>
                </div>
                <span
                  className="mt-0.5 shrink-0 font-mono text-xs font-bold"
                  style={{ color: active ? accent : '#8A8F99' }}
                >
                  {active ? 'BẬT' : 'TẮT'}
                </span>
              </button>
            );
          })}
        </div>

        <div className="flex flex-col gap-4 lg:col-span-7">
          <div className="border-[1.5px] border-[#14151A] bg-white p-4">
            <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-bold text-[#686E7C]">ĐỘ RÕ RÀNG CÂU LỆNH</span>
              <span className="font-mono text-sm font-bold tabular-nums" style={{ color: accent }}>
                {result.score} / 100 · {result.label}
              </span>
            </div>
            <div className="h-3 w-full border border-[#14151A] bg-[#F3F1EC]">
              <div
                className="h-full transition-all duration-200"
                style={{ width: `${result.score}%`, backgroundColor: accent }}
              />
            </div>
          </div>

          <div className="border-[1.5px] border-[#14151A] bg-[#14151A] p-4 text-[#FAF9F6]">
            <div className="mb-2 flex items-center justify-between">
              <span className="font-mono text-xs text-[#A3A8B3]">PROMPT ĐANG DỰNG</span>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 border border-[#475569] px-2.5 py-1 font-mono text-xs font-semibold text-white transition-colors hover:bg-white hover:text-[#14151A]"
              >
                {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                {copied ? 'Đã copy' : 'Copy prompt'}
              </button>
            </div>
            <pre className="whitespace-pre-wrap font-mono text-xs leading-relaxed text-[#ECEAE3]">
              {result.promptText}
            </pre>
          </div>

          <div className="border border-[#DFDCD3] bg-[#FAF9F6] p-4">
            <div className="mb-2 font-mono text-xs font-bold text-[#686E7C]">
              ĐẦU RA DỰ KIẾN
            </div>
            {flags.outputTable ? (
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-xs">
                  <thead>
                    <tr className="border-b border-[#14151A] text-left">
                      <th className="py-1.5 pr-3">Mục</th>
                      <th className="py-1.5 pr-3">Trọng tâm</th>
                      <th className="py-1.5 pr-3">Hành động cụ thể</th>
                      <th className="py-1.5">Kiểm tra</th>
                    </tr>
                  </thead>
                  <tbody className="text-[#3F4450]">
                    <tr className="border-b border-[#E0DDD5]">
                      <td className="py-1.5 pr-3 font-mono">01</td>
                      <td className="py-1.5 pr-3">{flags.context ? 'Đúng phần yếu đã nêu' : 'Tổng quan chung'}</td>
                      <td className="py-1.5 pr-3">Tập trung xử lý ý cốt lõi</td>
                      <td className="py-1.5">Đạt ≥ 4/5 mục</td>
                    </tr>
                    <tr>
                      <td className="py-1.5 pr-3 font-mono">02</td>
                      <td className="py-1.5 pr-3">{flags.negativeConstraint ? 'Gọn, không lan man' : 'Chưa chặn ý thừa'}</td>
                      <td className="py-1.5 pr-3">Rà lại và ghi chú lỗi lặp</td>
                      <td className="py-1.5">Tự kiểm chứng xong</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            ) : (
              <p className="text-sm leading-relaxed text-[#3F4450]">
                {flags.context
                  ? 'Câu trả lời đã bám sát hơn vào bối cảnh bạn nhập, nhưng vẫn chưa có bảng rõ ràng để dùng ngay.'
                  : 'Hãy cố gắng đọc kỹ tài liệu, ghi chép lại ý chính và sắp xếp thời gian hợp lý.'}
                {!flags.negativeConstraint && ' (Vẫn lẫn câu khuyên chung do chưa bật điều không được làm.)'}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/* LAB 02: Skill Cartridge Simulator */
const SKILL_INPUTS = [
  {
    id: 'meeting',
    label: 'Biên bản họp nhóm',
    raw: 'Hôm qua nhóm bàn slide: Minh lo khảo sát gửi trước thứ 4 nhé, còn phần số liệu chương 3 chắc ai rảnh thì chốt giúp trước cuối tuần.',
    manualOut: 'Tóm tắt: Nhóm cần làm khảo sát (Minh) và chốt số liệu chương 3 (có thể Lan hoặc Tuấn làm vào cuối tuần).',
    skillRows: [
      ['1', 'Gửi khảo sát thử cho nhóm', 'Minh', 'Thứ 4', 'Cao'],
      ['2', 'Chốt số liệu chương 3', '[CẦN XÁC NHẬN]', 'Cuối tuần', 'Trung bình'],
    ],
  },
  {
    id: 'email',
    label: 'Email giảng viên',
    raw: 'Thầy gửi lại rubric. Cả lớp nộp bản nháp chương 1 chậm nhất 25/05 qua LMS. Trưởng nhóm nhớ ghi mã lớp trong tên file.',
    manualOut: 'Thầy dặn cả lớp đọc rubric và nộp bản nháp chương 1 vào ngày 25/05. Đừng quên tên file đúng quy định.',
    skillRows: [
      ['1', 'Nộp bản nháp chương 1 lên LMS', 'Cả lớp', '25/05', 'Cao'],
      ['2', 'Đặt tên file kèm mã lớp', 'Trưởng nhóm', '25/05', 'Cao'],
    ],
  },
  {
    id: 'chat',
    label: 'Tin nhắn Zalo rời rạc',
    raw: 'ê nhớ in phiếu bài tập mang đi thứ 6 nha / ai giữ file slide gốc gửi lên drive đi / tối nay 9h call nhanh 15p',
    manualOut: 'Mọi người cần in phiếu bài tập, gửi slide gốc lên Drive và họp online 15 phút tối nay lúc 9 giờ.',
    skillRows: [
      ['1', 'In phiếu bài tập mang tới lớp', '[CẦN XÁC NHẬN]', 'Thứ 6', 'Trung bình'],
      ['2', 'Tải file slide gốc lên Drive', '[CẦN XÁC NHẬN]', 'Chưa có', 'Cao'],
      ['3', 'Tham gia họp nhanh 15 phút', 'Cả nhóm', '21:00 tối nay', 'Cao'],
    ],
  },
];

export function SkillCartridgeSimulator({ accent }: { accent: string }) {
  const [selectedId, setSelectedId] = useState('meeting');
  const [skillLoaded, setSkillLoaded] = useState(true);
  const current = SKILL_INPUTS.find((i) => i.id === selectedId) ?? SKILL_INPUTS[0];

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E0DDD5] pb-4">
        <div className="flex flex-wrap gap-2">
          {SKILL_INPUTS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedId(item.id)}
              className={`border-[1.5px] px-3.5 py-2 text-xs font-bold whitespace-nowrap transition-colors ${
                selectedId === item.id
                  ? 'border-[#14151A] bg-[#14151A] text-white'
                  : 'border-[#DFDCD3] bg-white text-[#3F4450] hover:border-[#14151A]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <button
          type="button"
          aria-pressed={skillLoaded}
          onClick={() => setSkillLoaded((v) => !v)}
          className="border-[1.5px] px-4 py-2 font-mono text-xs font-bold whitespace-nowrap transition-colors"
          style={{
            borderColor: '#14151A',
            backgroundColor: skillLoaded ? accent : '#FFFFFF',
            color: skillLoaded ? '#FFFFFF' : '#14151A',
          }}
        >
          {skillLoaded ? 'SKILL.md: ĐÃ NẠP' : 'SKILL.md: CHƯA NẠP (MANUAL)'}
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <div className="border border-[#DFDCD3] bg-[#FAF9F6] p-4 lg:col-span-4">
          <div className="mb-2 font-mono text-xs font-bold text-[#686E7C]">ĐẦU VÀO THÔ</div>
          <p className="text-sm leading-relaxed text-[#3F4450]">{current.raw}</p>
        </div>

        <div className="border-[1.5px] border-[#14151A] bg-white p-4 shadow-[3px_3px_0px_#14151A] lg:col-span-8">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-xs font-bold" style={{ color: skillLoaded ? accent : '#A91D3A' }}>
              {skillLoaded ? 'KẾT QUẢ KHÓA KHUÔN (ỔN ĐỊNH)' : 'KẾT QUẢ HỎI TAY (MỖI LẦN MỘT KHÁC)'}
            </span>
            <span className="font-mono text-xs tabular-nums text-[#686E7C]">
              Đúng chuẩn cột: {skillLoaded ? '100%' : '35%'}
            </span>
          </div>

          {skillLoaded ? (
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-xs">
                <thead>
                  <tr className="border-b-[1.5px] border-[#14151A] text-left font-mono">
                    <th className="py-2 pr-3">STT</th>
                    <th className="py-2 pr-3">Đầu việc</th>
                    <th className="py-2 pr-3">Phụ trách</th>
                    <th className="py-2 pr-3">Hạn</th>
                    <th className="py-2">Ưu tiên</th>
                  </tr>
                </thead>
                <tbody>
                  {current.skillRows.map((row) => (
                    <tr key={row[0]} className="border-b border-[#EAE7DF]">
                      <td className="py-2 pr-3 font-mono tabular-nums">{row[0]}</td>
                      <td className="py-2 pr-3 font-medium text-[#14151A]">{row[1]}</td>
                      <td className={`py-2 pr-3 font-mono ${row[2].startsWith('[') ? 'text-[#A91D3A] font-semibold' : 'text-[#3F4450]'}`}>
                        {row[2]}
                      </td>
                      <td className="py-2 pr-3">{row[3]}</td>
                      <td className="py-2 font-semibold">{row[4]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="space-y-2 text-sm text-[#3F4450]">
              <p>{current.manualOut}</p>
              <p className="font-mono text-xs text-[#A91D3A]">
                Vướng mắc: Không copy thẳng vào bảng theo dõi được và tự đoán tên người làm.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* LAB 03: Tool Call & Read-Only Permission Duel */
const TOOL_CASES = [
  {
    id: 'math',
    title: 'Tính lãi kép 36 tháng',
    prompt: '15.000.000đ, lãi 6,8%/năm ghép hàng tháng sau 36 tháng được bao nhiêu?',
    offOutput: 'Ước tính khoảng 18.290.000đ sau 3 năm (sai lệch 94.602đ do AI tính nhẩm).',
    toolTrace: 'calculator("15000000 * (1 + 0.068 / 12) ** 36") -> 18384602.41',
    onOutput: 'Kết quả chính xác: 18.384.602đ (lãi thực nhận 3.384.602đ). Đã kiểm qua Calculator.',
  },
  {
    id: 'weather',
    title: 'Thời tiết sáng nay',
    prompt: 'Chiều nay TP.HCM có mưa không để mình đi thư viện?',
    offOutput: 'Vào mùa này TP.HCM hay có mưa nhẹ buổi chiều, bạn cứ mang áo mưa dự phòng.',
    toolTrace: 'web_search("thoi tiet tphcm hom nay") -> 29°C, xác suất mưa 70% lúc 15:00',
    onOutput: 'Dự báo hôm nay: 29°C, khả năng mưa 70% từ 15:00–17:30. Nên đi sớm trước 14:00 (có nguồn ngày hôm nay).',
  },
  {
    id: 'url',
    title: 'Tóm tắt link học bổng',
    prompt: 'Tóm tắt 3 ý chính từ liên kết học bổng trao đổi vừa đăng sáng nay.',
    offOutput: 'Dựa vào tên đường link, học bổng thường yêu cầu GPA >= 3.0, IELTS 6.5...',
    toolTrace: 'url_reader("https://edu.example/hoc-bong-2026") -> Đã tải văn bản gốc 1.420 từ',
    onOutput: '3 ý từ bài thật: (1) Hạn nộp 15/06/2026; (2) Yêu cầu GPA >= 3.2; (3) Miễn ký túc xá 1 kỳ.',
  },
  {
    id: 'workspace',
    title: 'Đọc @Gmail/@Drive (Read-only)',
    prompt: 'Kiểm tra email mới nhất xem thầy có đổi hạn nộp báo cáo không (không gửi thư).',
    offOutput: 'Bạn tự mở Gmail tìm lại các email cũ rồi copy dán sang đây nhé.',
    toolTrace: 'gmail_read(scope="readonly") -> Tìm thấy reply mới 08:15 sáng nay · KHÔNG có quyền gửi/xóa',
    onOutput: 'Phát hiện email trả lời mới đổi hạn nộp sang Thứ Năm 23:59. Quyền Read-only đảm bảo AI không thể tự gửi lại.',
  },
];

export function HallucinationToolDuel({ accent }: { accent: string }) {
  const [caseId, setCaseId] = useState('math');
  const [toolsOn, setToolsOn] = useState(true);
  const current = TOOL_CASES.find((c) => c.id === caseId) ?? TOOL_CASES[0];

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E0DDD5] pb-4">
        <div className="flex flex-wrap gap-2">
          {TOOL_CASES.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setCaseId(c.id)}
              className={`border-[1.5px] px-3 py-2 text-xs font-bold whitespace-nowrap transition-colors ${
                caseId === c.id
                  ? 'border-[#14151A] bg-[#14151A] text-white'
                  : 'border-[#DFDCD3] bg-white text-[#3F4450] hover:border-[#14151A]'
              }`}
            >
              {c.title}
            </button>
          ))}
        </div>

        <button
          type="button"
          aria-pressed={toolsOn}
          onClick={() => setToolsOn((v) => !v)}
          className="border-[1.5px] border-[#14151A] px-4 py-2 font-mono text-xs font-bold whitespace-nowrap transition-colors"
          style={{
            backgroundColor: toolsOn ? accent : '#FFF1F3',
            color: toolsOn ? '#FFFFFF' : '#A91D3A',
          }}
        >
          {toolsOn ? 'TOOL + READ-ONLY: BẬT' : 'TOOL CALLING: TẮT'}
        </button>
      </div>

      <div className="border border-[#DFDCD3] bg-[#FAF9F6] p-4">
        <div className="font-mono text-xs font-bold text-[#686E7C]">CÂU HỎI KIỂM THỬ</div>
        <p className="mt-1 text-sm font-semibold text-[#14151A]">{current.prompt}</p>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div className={`border-[1.5px] p-4 ${!toolsOn ? 'border-[#A91D3A] bg-[#FFF1F3]' : 'border-[#DFDCD3] bg-white opacity-60'}`}>
          <div className="mb-2 font-mono text-xs font-bold text-[#A91D3A]">KHI TẮT CÔNG CỤ (HỎI CHAY)</div>
          <p className="text-sm leading-relaxed text-[#3F4450]">{current.offOutput}</p>
        </div>

        <div className={`border-[1.5px] p-4 ${toolsOn ? 'border-[#14151A] bg-white shadow-[3px_3px_0px_#14151A]' : 'border-[#DFDCD3] bg-white opacity-60'}`}>
          <div className="mb-2 font-mono text-xs font-bold" style={{ color: accent }}>
            KHI BẬT TOOL + LEAST PRIVILEGE
          </div>
          <div className="mb-2 bg-[#14151A] px-3 py-2 font-mono text-xs text-[#93C5FD]">
            {current.toolTrace}
          </div>
          <p className="text-sm leading-relaxed text-[#14151A]">{current.onOutput}</p>
        </div>
      </div>
    </div>
  );
}
