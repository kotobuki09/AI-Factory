import { useEffect, useRef, useState } from 'react';
import { Check, Copy, Download, Upload, X } from 'lucide-react';
import { formatFullPortfolioReport } from '../utils/storage';
import { copyTextToClipboard, downloadTextFile } from '../utils/clipboard';
import type { BonusProgressState } from '../utils/bonus';
import type { DeepDiveStore } from '../utils/deep_dive';
import type { MidtermProgressState } from '../utils/midterm';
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
  bonusState: BonusProgressState;
  deepStore: DeepDiveStore;
  midtermState: MidtermProgressState;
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
  bonusState,
  deepStore,
  midtermState,
  profile,
  onImportJson,
  onResetAll,
  onNotify,
}: ExportModalProps) {
  const [copied, setCopied] = useState(false);
  const [confirmResetAll, setConfirmResetAll] = useState(false);
  const fileRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const reportText = formatFullPortfolioReport(labs, labsState, profile, {
    bonusState,
    midtermState,
  });

  const handleCopyReport = async () => {
    const ok = await copyTextToClipboard(reportText);
    setCopied(ok);
    onNotify(ok ? 'Đã sao chép báo cáo tổng hợp toàn khóa' : 'Không thể sao chép tự động');
    window.setTimeout(() => setCopied(false), 1800);
  };

  const handleDownloadJson = () => {
    const payload = JSON.stringify(
      {
        version: 2,
        exportedAt: new Date().toISOString(),
        profile,
        labs: labsState,
        bonus: bonusState,
        deepDive: deepStore,
        midterm: midtermState,
      },
      null,
      2
    );
    downloadTextFile(
      `xuong-agent-backup-${new Date().toISOString().slice(0, 10)}.json`,
      payload,
      'application/json;charset=utf-8'
    );
    onNotify('Đã tải bản sao lưu đầy đủ (v2: 13 lab, bài phụ, sâu & giữa kỳ)');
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
    downloadTextFile('README.md', lines);
    onNotify('Đã tải xuống README.md cá nhân');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 no-print"
      role="dialog"
      aria-modal="true"
      aria-labelledby="export-dialog-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="panel-editorial max-h-[90vh] w-full max-w-2xl overflow-y-auto border-[1.5px] border-[#14151A] p-6 shadow-[6px_6px_0px_#14151A]">
        <div className="flex items-start justify-between gap-4 border-b border-[#DFDCD3] pb-4">
          <div>
            <h2 id="export-dialog-title" className="text-xl font-extrabold text-[#14151A]">
              Xuất báo cáo & sao lưu toàn bộ tiến độ
            </h2>
            <p className="mt-1 text-xs text-[#5E626E]">
              Bao gồm đủ 13 lab, thử thách, 4 bài tập phụ, bài học chuyên sâu và phiếu Dự án Giữa kỳ. Hỗ trợ khôi phục cả tệp sao lưu cũ (v1) lẫn mới (v2).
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

          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            <button
              type="button"
              onClick={handleCopyReport}
              className="inline-flex items-center justify-center gap-1.5 border-[1.5px] border-[#14151A] bg-[#1E40AF] px-2.5 py-2.5 text-xs font-bold text-white hover:opacity-90"
            >
              {copied ? <Check className="h-3.5 w-3.5 shrink-0" /> : <Copy className="h-3.5 w-3.5 shrink-0" />}
              <span className="truncate">{copied ? 'Đã copy' : 'Copy Markdown'}</span>
            </button>

            <button
              type="button"
              onClick={handleDownloadReadme}
              className="inline-flex items-center justify-center gap-1.5 border-[1.5px] border-[#14151A] bg-[#0D766E] px-2.5 py-2.5 text-xs font-bold text-white hover:opacity-90"
            >
              <Download className="h-3.5 w-3.5 shrink-0" />
              <span className="truncate">Tải README.md</span>
            </button>

            <button
              type="button"
              onClick={handleDownloadJson}
              className="inline-flex items-center justify-center gap-1.5 border-[1.5px] border-[#14151A] bg-white px-2.5 py-2.5 text-xs font-bold text-[#14151A] hover:bg-[#F3F1EC]"
            >
              <Download className="h-3.5 w-3.5 shrink-0" />
              <span className="truncate">Tải backup v2</span>
            </button>

            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              className="inline-flex items-center justify-center gap-1.5 border-[1.5px] border-[#14151A] bg-white px-2.5 py-2.5 text-xs font-bold text-[#14151A] hover:bg-[#F3F1EC]"
            >
              <Upload className="h-3.5 w-3.5 shrink-0" />
              <span className="truncate">Nhập JSON</span>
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
                Xóa toàn bộ tiến độ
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
