import type { PhaseMeta } from '../types/curriculum';

export const HERO_ART_SRC = '/src/assets/images/hero_xuong_agent_1798475416548.jpg';

export const PHASES: PhaseMeta[] = [
  {
    id: 1,
    code: 'CHẶNG 01',
    shortLabel: 'Chặng 1',
    title: 'Nói rõ việc & Gọi đúng công cụ',
    subtitle: 'Foundation',
    description: 'Biết cách giao việc gọn gàng, đóng gói khuôn mẫu lặp lại và không bắt AI làm điều nó yếu.',
    accent: '#1E40AF',
    accentDark: '#1E3A8A',
    softBg: '#EEF2FF',
    borderTint: '#C7D2FE',
    artSrc: '/src/assets/images/phase_01_foundation_1798475415958.jpg',
    artAlt: 'Minh họa risograph các khối cấu trúc xanh cobalt xếp gọn vào khung',
    labIds: ['lab01', 'lab02', 'lab03'],
  },
  {
    id: 2,
    code: 'CHẶNG 02',
    shortLabel: 'Chặng 2',
    title: 'Tri thức riêng & Dữ liệu sạch',
    subtitle: 'Knowledge & Data',
    description: 'Đưa đúng tài liệu vào kho, dọn sạch rác ngữ cảnh và tách quy trình lớn thành chuỗi mô-đun.',
    accent: '#0D766E',
    accentDark: '#115E59',
    softBg: '#ECFEFC',
    borderTint: '#99F6E4',
    artSrc: '/src/assets/images/phase_02_knowledge_1798475415641.jpg',
    artAlt: 'Minh họa risograph thư mục lưu trữ và kính lúp soi đúng dòng tài liệu nguồn',
    labIds: ['lab04', 'lab05', 'lab06'],
  },
  {
    id: 3,
    code: 'CHẶNG 03',
    shortLabel: 'Chặng 3',
    title: 'Dựng hệ thống chạy mượt',
    subtitle: 'Agentic System',
    description: 'Rời khỏi những tab chat rời rạc để tổ chức dự án bằng tệp tin, bộ phân luồng và chuỗi 4 bước.',
    accent: '#C8431B',
    accentDark: '#9A3412',
    softBg: '#FFF4EF',
    borderTint: '#FED7AA',
    artSrc: '/src/assets/images/phase_03_agentic_1798475416568.jpg',
    artAlt: 'Minh họa risograph bộ chuyển hướng phân luồng thẻ dữ liệu vào 4 làn gọn gàng',
    labIds: ['lab07', 'lab08', 'lab09'],
  },
  {
    id: 4,
    code: 'CHẶNG 04',
    shortLabel: 'Chặng 4',
    title: 'Kiểm lỗi, An toàn & Bảo vệ',
    subtitle: 'Reliability & Impact',
    description: 'Tự bắt lỗi nháp, chặn tấn công gài lệnh, đo bằng con số thật và tự tin Demo 3 phút.',
    accent: '#A91D3A',
    accentDark: '#881337',
    softBg: '#FFF1F3',
    borderTint: '#FECDD3',
    artSrc: '/src/assets/images/phase_04_reliability_1798475750418.jpg',
    artAlt: 'Minh họa risograph con dấu kiểm duyệt, cân đối chiếu và biểu đồ kết quả',
    artCropClass: 'scale-[1.28]',
    labIds: ['lab10', 'lab11', 'lab12', 'lab13'],
  },
];

export function getPhaseMeta(phaseId: 1 | 2 | 3 | 4): PhaseMeta {
  return PHASES.find((p) => p.id === phaseId) ?? PHASES[0];
}
