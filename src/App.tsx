import { useCallback, useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { Header } from './components/Header';
import { MissionMapView } from './components/MissionMapView';
import { LabView } from './components/LabView';
import { PlanView } from './components/PlanView';
import { BonusLabsView } from './components/BonusLabsView';
import { BlueprintsView } from './components/BlueprintsView';
import { MidtermProjectView } from './components/MidtermProjectView';
import { ExportModal } from './components/ExportModal';
import { QuickLookupModal } from './components/QuickLookupModal';
import { ALL_LAB_IDS, ALL_LABS, getLabById } from './data/curriculum';
import type { MajorBlueprint } from './data/blueprints';
import { getPhaseMeta } from './data/phases';
import {
  createEmptyBonusState,
  safeLoadBonusState,
  safeSaveBonusState,
  type BonusProgressState,
} from './utils/bonus';
import {
  createEmptyLabDeepState,
  safeLoadDeepDiveStore,
  safeSaveDeepDiveStore,
  type DeepDiveStore,
  type LabDeepState,
} from './utils/deep_dive';
import {
  createEmptyMidtermState,
  safeLoadMidtermState,
  safeSaveMidtermState,
  type MidtermProgressState,
} from './utils/midterm';
import {
  createEmptyLabState,
  createEmptyProfile,
  parseBackupPayload,
  safeLoadLabState,
  safeLoadProfile,
  safeSaveLabState,
  safeSaveProfile,
} from './utils/storage';
import type { GlobalProjectProfile, LabProgressState } from './types/curriculum';

function parseRouteFromHash(): string {
  const hash = window.location.hash.replace(/^#\/?/, '').trim();
  if (!hash || hash === 'index.html') return 'map';
  if (hash === 'plan') return 'plan';
  if (hash === 'practice') return 'practice';
  if (hash === 'blueprints') return 'blueprints';
  if (hash === 'midterm') return 'midterm';
  if (getLabById(hash)) return hash;
  const matched = ALL_LABS.find((l) => l.fileName === hash);
  if (matched) return matched.id;
  return 'map';
}

function loadAllLabsState(): Record<string, LabProgressState> {
  const map: Record<string, LabProgressState> = {};
  for (const id of ALL_LAB_IDS) {
    map[id] = safeLoadLabState(id);
  }
  return map;
}

export default function App() {
  const [route, setRoute] = useState<string>(() => parseRouteFromHash());
  const [profile, setProfile] = useState<GlobalProjectProfile>(() => safeLoadProfile());
  const [labsState, setLabsState] = useState<Record<string, LabProgressState>>(() =>
    loadAllLabsState()
  );
  const [bonusState, setBonusState] = useState<BonusProgressState>(() => safeLoadBonusState());
  const [deepStore, setDeepStore] = useState<DeepDiveStore>(() => safeLoadDeepDiveStore());
  const [midtermState, setMidtermState] = useState<MidtermProgressState>(() =>
    safeLoadMidtermState()
  );
  const [exportOpen, setExportOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [showTop, setShowTop] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    const onScroll = () => setShowTop(window.scrollY > 560);
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  const notify = useCallback((msg: string) => {
    setToast(msg);
    window.setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, 2400);
  }, []);

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseRouteFromHash());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = useCallback((nextRoute: string) => {
    const targetHash = nextRoute === 'map' ? '#/' : `#/${nextRoute}`;
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
    setRoute(nextRoute);
  }, []);

  const handleUpdateProfile = useCallback((next: GlobalProjectProfile) => {
    setProfile(next);
    safeSaveProfile(next);
  }, []);

  const handleApplyBlueprint = useCallback(
    (blueprint: MajorBlueprint) => {
      setProfile((prev) => {
        const next: GlobalProjectProfile = {
          ...prev,
          personalTopic: blueprint.topicPreset,
          primaryTool: blueprint.primaryTool,
          baselineTimeMinutes: blueprint.baselineMinutes,
        };
        safeSaveProfile(next);
        return next;
      });
      notify(`Đã áp dụng bản vẽ: ${blueprint.shortMajor}`);
    },
    [notify]
  );

  const handleUpdateLabState = useCallback((labId: string, next: LabProgressState) => {
    setLabsState((prev) => ({ ...prev, [labId]: next }));
    safeSaveLabState(labId, next);
  }, []);

  const handleUpdateBonusState = useCallback(
    (updater: BonusProgressState | ((prev: BonusProgressState) => BonusProgressState)) => {
      setBonusState((prev) => {
        const next = typeof updater === 'function' ? updater(prev) : updater;
        safeSaveBonusState(next);
        return next;
      });
    },
    []
  );

  const handleUpdateDeepState = useCallback(
    (labId: string, updater: (prev: LabDeepState) => LabDeepState) => {
      setDeepStore((prev) => {
        const current = prev[labId] ?? createEmptyLabDeepState();
        const next: DeepDiveStore = { ...prev, [labId]: updater(current) };
        safeSaveDeepDiveStore(next);
        return next;
      });
    },
    []
  );

  const handleUpdateMidtermState = useCallback(
    (updater: (prev: MidtermProgressState) => MidtermProgressState) => {
      setMidtermState((prev) => {
        const next = updater(prev);
        safeSaveMidtermState(next);
        return next;
      });
    },
    []
  );

  const handleImportJson = useCallback((raw: string): boolean => {
    const parsed = parseBackupPayload(raw, ALL_LAB_IDS);
    if (!parsed) return false;
    setProfile(parsed.profile);
    safeSaveProfile(parsed.profile);
    setLabsState((prev) => {
      const merged = { ...prev };
      for (const id of ALL_LAB_IDS) {
        if (parsed.labs[id]) {
          merged[id] = parsed.labs[id];
          safeSaveLabState(id, parsed.labs[id]);
        }
      }
      return merged;
    });
    if (parsed.bonus) {
      setBonusState(parsed.bonus);
      safeSaveBonusState(parsed.bonus);
    }
    if (parsed.deepDive) {
      setDeepStore(parsed.deepDive);
      safeSaveDeepDiveStore(parsed.deepDive);
    }
    if (parsed.midterm) {
      setMidtermState(parsed.midterm);
      safeSaveMidtermState(parsed.midterm);
    }
    return true;
  }, []);

  const handleResetAll = useCallback(() => {
    const emptyProfile = createEmptyProfile();
    setProfile(emptyProfile);
    safeSaveProfile(emptyProfile);
    const resetMap: Record<string, LabProgressState> = {};
    for (const id of ALL_LAB_IDS) {
      const empty = createEmptyLabState();
      resetMap[id] = empty;
      safeSaveLabState(id, empty);
    }
    setLabsState(resetMap);
    const emptyBonus = createEmptyBonusState();
    setBonusState(emptyBonus);
    safeSaveBonusState(emptyBonus);
    setDeepStore({});
    safeSaveDeepDiveStore({});
    const emptyMidterm = createEmptyMidtermState();
    setMidtermState(emptyMidterm);
    safeSaveMidtermState(emptyMidterm);
    notify('Đã xóa toàn bộ tiến độ 13 lab, 4 bài tập phụ và phiếu giữa kỳ');
  }, [notify]);

  const activeLab = getLabById(route);

  useEffect(() => {
    if (activeLab) {
      document.title = `Lab ${String(activeLab.number).padStart(2, '0')} · ${activeLab.title} — Xưởng Agent`;
    } else if (route === 'midterm') {
      document.title = 'Dự án Giữa kỳ (Big Project) — Xưởng Agent';
    } else if (route === 'blueprints') {
      document.title = 'Xưởng Thiết kế — Xưởng Agent';
    } else if (route === 'practice') {
      document.title = 'Bài tập phụ thực chiến — Xưởng Agent';
    } else if (route === 'plan') {
      document.title = 'Lộ trình 13 tuần — Xưởng Agent';
    } else {
      document.title = 'Xưởng Agent — 13 bài thực hành tự xây Trợ lý AI cá nhân';
    }
  }, [activeLab, route]);
  const activeIndex = activeLab ? ALL_LABS.findIndex((l) => l.id === activeLab.id) : -1;
  const prevLab = activeIndex > 0 ? ALL_LABS[activeIndex - 1] : undefined;
  const nextLab = activeIndex >= 0 && activeIndex < ALL_LABS.length - 1 ? ALL_LABS[activeIndex + 1] : undefined;
  const activePhase = activeLab ? getPhaseMeta(activeLab.phase) : undefined;
  const accentColor = activePhase
    ? activePhase.accent
    : route === 'practice'
    ? '#C8431B'
    : route === 'blueprints'
    ? '#0D766E'
    : route === 'midterm'
    ? '#A91D3A'
    : '#1E40AF';
  const accentGradient = activePhase
    ? activePhase.gradient
    : route === 'practice'
    ? 'linear-gradient(120deg, #C8431B 0%, #D97706 100%)'
    : route === 'blueprints'
    ? 'linear-gradient(120deg, #0D766E 0%, #059669 100%)'
    : route === 'midterm'
    ? 'linear-gradient(120deg, #A91D3A 0%, #E11D48 100%)'
    : 'linear-gradient(120deg, #1E40AF 0%, #0284C7 100%)';

  return (
    <div
      className="min-h-screen bg-[#FAF9F6] text-[#14151A] transition-colors duration-300"
      style={{ ['--phase-accent' as string]: accentColor }}
    >
      <Header
        currentRoute={route}
        onNavigate={navigate}
        onOpenExport={() => setExportOpen(true)}
        onOpenSearch={() => setSearchOpen(true)}
        showProgressBar={
          Boolean(activeLab) || route === 'practice' || route === 'blueprints' || route === 'midterm'
        }
        accentColor={accentColor}
        accentGradient={accentGradient}
      />

      <main className="min-h-[calc(100vh-140px)]">
        {route === 'plan' ? (
          <PlanView onOpenLab={navigate} />
        ) : route === 'midterm' ? (
          <MidtermProjectView
            profile={profile}
            state={midtermState}
            onUpdateState={handleUpdateMidtermState}
            onOpenLab={navigate}
            onOpenBlueprints={() => navigate('blueprints')}
            onBackToMap={() => navigate('map')}
            onNotify={notify}
          />
        ) : route === 'blueprints' ? (
          <BlueprintsView
            profile={profile}
            onApplyBlueprint={handleApplyBlueprint}
            onOpenLab={navigate}
            onBackToMap={() => navigate('map')}
            onNotify={notify}
          />
        ) : route === 'practice' ? (
          <BonusLabsView
            profile={profile}
            bonusState={bonusState}
            onUpdateBonusState={handleUpdateBonusState}
            onNavigate={navigate}
            onNotify={notify}
          />
        ) : activeLab ? (
          <LabView
            lab={activeLab}
            allLabs={ALL_LABS}
            labsState={labsState}
            prevLab={prevLab}
            nextLab={nextLab}
            state={labsState[activeLab.id] ?? createEmptyLabState()}
            deepState={deepStore[activeLab.id] ?? createEmptyLabDeepState()}
            profile={profile}
            onUpdateState={(next) => handleUpdateLabState(activeLab.id, next)}
            onUpdateDeepState={(updater) => handleUpdateDeepState(activeLab.id, updater)}
            onNavigate={navigate}
            onNotify={notify}
          />
        ) : (
          <MissionMapView
            labs={ALL_LABS}
            labsState={labsState}
            bonusState={bonusState}
            midtermState={midtermState}
            profile={profile}
            onUpdateProfile={handleUpdateProfile}
            onOpenLab={navigate}
            onOpenPlan={() => navigate('plan')}
            onOpenPractice={() => navigate('practice')}
            onOpenBlueprints={() => navigate('blueprints')}
            onOpenMidterm={() => navigate('midterm')}
          />
        )}
      </main>

      <footer className="mt-12 border-t-[1.5px] border-[#14151A] bg-white">
        <div className="mx-auto flex max-w-[1400px] flex-wrap items-center justify-between gap-4 px-4 py-6 text-xs text-[#5E626E] sm:px-6">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-bold text-[#14151A]">Xưởng Agent</span>
            <span aria-hidden="true">·</span>
            <span>Ví dụ chỉ để hướng dẫn cách hiểu — file báo cáo nộp lớp do sinh viên tự soạn như thường lệ, không tạo từ website này.</span>
          </div>
          <div className="flex items-center gap-5">
            <button type="button" onClick={() => navigate('map')} className="hover:text-[#14151A]">
              Bản đồ nhiệm vụ
            </button>
            <button type="button" onClick={() => navigate('midterm')} className="hover:text-[#14151A]">
              Dự án giữa kỳ
            </button>
            <button type="button" onClick={() => navigate('blueprints')} className="hover:text-[#14151A]">
              Xưởng Thiết kế
            </button>
            <button type="button" onClick={() => navigate('plan')} className="hover:text-[#14151A]">
              Lộ trình & Nâng cấp
            </button>
            <button type="button" onClick={() => navigate('practice')} className="hover:text-[#14151A]">
              Bài tập phụ
            </button>
            <button type="button" onClick={() => setExportOpen(true)} className="hover:text-[#14151A]">
              Sao lưu dữ liệu
            </button>
          </div>
        </div>
      </footer>

      <ExportModal
        open={exportOpen}
        onClose={() => setExportOpen(false)}
        labs={ALL_LABS}
        labsState={labsState}
        bonusState={bonusState}
        deepStore={deepStore}
        midtermState={midtermState}
        profile={profile}
        onImportJson={handleImportJson}
        onResetAll={handleResetAll}
        onNotify={notify}
      />

      <QuickLookupModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onNavigate={navigate}
      />

      {showTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Lên đầu trang"
          className="fixed right-4 bottom-16 z-40 inline-flex h-10 w-10 items-center justify-center border-[1.5px] border-[#14151A] bg-white text-[#14151A] shadow-[3px_3px_0px_#14151A] transition-transform hover:-translate-y-0.5 no-print"
        >
          <ArrowUp className="h-4 w-4" />
        </button>
      )}

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed right-4 bottom-4 z-50 border-[1.5px] border-[#14151A] bg-[#14151A] px-4 py-2.5 font-mono text-xs font-semibold text-white shadow-[3px_3px_0px_#1E40AF]"
        >
          {toast}
        </div>
      )}
    </div>
  );
}
