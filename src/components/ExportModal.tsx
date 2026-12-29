import { useRef, useState } from 'react';
import { Check, Copy, Download, Upload, X } from 'lucide-react';
import { formatFullPortfolioReport } from '../utils/storage';
import type {
  GlobalProjectProfile,
  LabDefinition,
  LabProgressState,
} from '../types/curriculum';

interface ExportModalProps {
  open: boolean;
  onClose: () => void;
  labs: LabDefinition[];
  labsState: Record<string, LabProgressState>;
  profile: GlobalProjectProfile;
  onImportJson: (raw: string) => boolean;
  onResetAll: () => void;
  onNotify: (msg: string) => void;
}

export function ExportModal({
  open,
  onClose,
  labs,
  labsState,
  profile,
  onImportJson,
  onResetAll,
  onNotify,
}: ExportModalProps) {
  const [copied, setCopied] = useState(false);
  const [confirmResetAll, setConfirmResetAll] = useState(false);
  const fileRef = useRef<HTMLInputElement | null>(null);

  if (!open) return null;

  const reportText = formatFullPortfolioReport(labs, labsState, profile);

  const handleCopyReport = () => {
    navigator.clipboard?.writeText(reportText).catch(() => {});
    setCopied(true);
    onNotify('Đã sao chép báo cáo tổng hợp toàn khóa');
    setTimeout(() => setCopied(false), 1800);
  };

  const handleDownloadJson = () => {
    const payload = JSON.stringify(
      {
        version: 1,
        exportedAt: new Date().toISOString(),
        profile,
        labs: labsState,
      },
      null,
      2
    );
    const blob = new Blob([payload], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `xuong-agent-progress-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    onNotify('Đã tải xuống bản sao lưu JSON');
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const ok = onImportJson(String(reader.result ?? ''));
      if (ok) {
        onNotify('Đã khôi phục tiến độ từ tệp JSON');
        onClose();
      } else {
        onNotify('Tệp JSON không hợp lệ, vui lòng kiểm tra lại');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const handleDownloadReadme = () => {
    const readme = labs.find((l) => l.id === 'lab13');
    const topic = profile.personalTopic.trim() || 'ôn thi môn Kinh tế vi mô';
    const student = profile.studentName.trim() || '[Họ tên sinh viên]';
    const tool = profile.primaryTool.trim() || 'Gemini Free';
    const baseline = profile.baselineTimeMinutes.trim() || '45';
    const lines = [
      `# ${topic} — Personal AI Agent`,
      `Tác giả: ${student} | Công cụ chính: ${tool}`,
      `Mốc Baseline (thủ công): ${baseline} phút/lần`,
      '',
      readme ? `> Ghi chú chốt khóa: ${readme.bossChallenge.title}` : '',
      '',
      reportText,
    ].join('\n');
    const blob = new Blob([lines], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'README.md';
    a.click();
    URL.revokeObjectURL(url);
    onNotify('Đã tải xuống README.md cá nhân');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="export-dialog-title"
    >
      <div className="panel-editorial max-h-[90vh] w-full max-w-2xl overflow-y-auto p-6">
        <div className="flex items-start justify-between gap-4 border-b border-[#DFDCD3] pb-4">
          <div>
            <h2 id="export-dialog-title" className="text-xl font-extrabold text-[#14151A]">
              Xuất báo cáo & sao lưu tiến độ
            </h2>
            <p className="mt-1 text-xs text-[#5E626E]">
              Dùng để nộp tổng kết Xưởng Agent lên LMS, tải README.md cá nhân hoặc mang tiến độ sang máy phòng lab khác.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng cửa sổ"
            className="border border-[#DFDCD3] p-1.5 text-[#5E626E] hover:border-[#14151A] hover:text-[#14151A]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-4 space-y-4">
          <div className="border-[1.5px] border-[#14151A] bg-[#14151A] p-4">
            <pre className="max-h-60 overflow-y-auto whitespace-pre-wrap font-mono text-xs leading-relaxed text-[#E5E7EB]">
              {reportText}
            </pre>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={handleCopyReport}
              className="inline-flex items-center gap-2 border-[1.5px] border-[#14151A] bg-[#1E40AF] px-4 py-2 text-xs font-bold text-white"
            >
              {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
              {copied ? 'Đã copy báo cáo' : 'Copy Markdown'}
            </button>

            <button
              type="button"
              onClick={handleDownloadReadme}
              className="inline-flex items-center gap-2 border-[1.5px] border-[#14151A] bg-[#0D766E] px-4 py-2 text-xs font-bold text-white"
            >
              <Download className="h-4 w-4" />
              Tải README.md
            </button>

            <button
              type="button"
              onClick={handleDownloadJson}
              className="inline-flex items-center gap-2 border-[1.5px] border-[#14151A] bg-white px-4 py-2 text-xs font-bold text-[#14151A] hover:bg-[#F3F1EC]"
            >
              <Download className="h-4 w-4" />
              Tải JSON backup
            </button>

            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              className="inline-flex items-center gap-2 border-[1.5px] border-[#14151A] bg-white px-4 py-2 text-xs font-bold text-[#14151A] hover:bg-[#F3F1EC]"
            >
              <Upload className="h-4 w-4" />
              Nhập JSON backup
            </button>
            <input
              ref={fileRef}
              type="file"
              accept="application/json"
              onChange={handleFileChange}
              className="hidden"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E5E1D8] pt-4">
            <span className="text-xs text-[#5E626E]">Cần làm mới từ đầu cho học kỳ mới?</span>
            {!confirmResetAll ? (
              <button
                type="button"
                onClick={() => setConfirmResetAll(true)}
                className="text-xs font-bold text-[#A91D3A] underline underline-offset-4"
              >
                Xóa toàn bộ tiến độ 13 lab
              </button>
            ) : (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    onResetAll();
                    setConfirmResetAll(false);
                    onClose();
                  }}
                  className="bg-[#A91D3A] px-3 py-1.5 text-xs font-bold text-white"
                >
                  Xác nhận xóa hết
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmResetAll(false)}
                  className="border border-[#DFDCD3] px-3 py-1.5 text-xs font-semibold text-[#3B3E47]"
                >
                  Hủy
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
