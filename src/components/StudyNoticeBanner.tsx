import { AlertCircle, FileText } from 'lucide-react';

interface StudyNoticeBannerProps {
  variant?: 'full' | 'compact';
  accent?: string;
}

export function StudyNoticeBanner({
  variant = 'full',
  accent = '#A91D3A',
}: StudyNoticeBannerProps) {
  if (variant === 'compact') {
    return (
      <div
        role="note"
        className="flex items-start gap-2.5 border border-[#DFDCD3] border-l-[3px] bg-[#FAF9F6] px-3.5 py-2.5 text-xs leading-relaxed text-[#3B3E47]"
        style={{
          borderTopColor: '#DFDCD3',
          borderRightColor: '#DFDCD3',
          borderBottomColor: '#DFDCD3',
          borderLeftColor: accent,
        }}
      >
        <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" style={{ color: accent }} />
        <p>
          <strong className="text-[#14151A]">Lưu ý quan trọng:</strong> Nội dung và mẫu bên dưới chỉ là{' '}
          <strong className="text-[#14151A]">ví dụ hướng dẫn cách hiểu, không phải bài để làm theo rập khuôn</strong>. Hãy tự áp dụng vào trường hợp thật của riêng bạn; file báo cáo nộp trên lớp bạn tự soạn như thường lệ (không tạo từ website này).
        </p>
      </div>
    );
  }

  return (
    <section
      role="note"
      aria-label="Nguyên tắc sử dụng tài liệu và nộp báo cáo"
      className="grid grid-cols-1 gap-4 border-[1.5px] border-[#14151A] bg-[#FFFDF9] p-4 shadow-[4px_4px_0px_#14151A] sm:p-5 md:grid-cols-2"
    >
      <div
        className="flex items-start gap-3 border-l-[4px] pl-3.5"
        style={{ borderLeftColor: accent }}
      >
        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" style={{ color: accent }} />
        <div className="space-y-1">
          <div className="font-mono text-[11px] font-extrabold uppercase tracking-wider" style={{ color: accent }}>
            Ví dụ chỉ để hướng dẫn cách làm
          </div>
          <p className="text-sm leading-relaxed text-[#14151A]">
            Mọi tình huống, câu lệnh mẫu, sơ đồ và tệp <code>.md</code> trên trang này chỉ giúp bạn{' '}
            <strong>hiểu cơ chế và hình dung quy trình</strong> — <strong>không copy làm theo rập khuôn</strong>. Hãy tự điều chỉnh và áp dụng vào đúng bài toán, ngành học hoặc công việc thật của riêng bạn.
          </p>
        </div>
      </div>

      <div className="flex items-start gap-3 border-t border-dashed border-[#DFDCD3] pt-3 md:border-t-0 md:border-l md:border-dashed md:border-[#DFDCD3] md:pt-0 md:pl-4">
        <FileText className="mt-0.5 h-4 w-4 shrink-0 text-[#1E40AF]" />
        <div className="space-y-1">
          <div className="font-mono text-[11px] font-extrabold uppercase tracking-wider text-[#1E40AF]">
            Báo cáo tự làm thành file như trên lớp
          </div>
          <p className="text-sm leading-relaxed text-[#14151A]">
            Website này <strong>chỉ phục vụ việc học và tự luyện tập</strong>. File báo cáo nộp cho môn học do sinh viên{' '}
            <strong>tự soạn và nộp như các bài tập trên lớp</strong> (Word, Google Docs, PDF, Slide hoặc Markdown theo yêu cầu giảng viên), <strong>không tạo hay nộp từ website này</strong>.
          </p>
        </div>
      </div>
    </section>
  );
}
