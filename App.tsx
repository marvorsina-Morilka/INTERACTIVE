import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  Award,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Compass,
  GraduationCap,
  HelpCircle,
  Layers,
  MapPin,
  Plane,
  Search,
  Sparkles,
  Stamp,
  Star,
  Trophy,
  Users,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { AssessmentPanel } from './components/AssessmentPanel';
import { CityVisualScene, getMissionArtwork } from './components/CityVisuals';
import { DialogueBuilder } from './components/DialogueBuilder';
import { DiscoveryGalleryPanel } from './components/DiscoveryGalleryPanel';
import { FinaleView } from './components/FinaleView';
import { FollowUpAndChallenge } from './components/FollowUpAndChallenge';
import { PassportView } from './components/PassportView';
import { PlotTwistPanel } from './components/PlotTwistPanel';
import { RoleCardsPanel } from './components/RoleCardsPanel';
import { SpeakingTimer } from './components/SpeakingTimer';
import { TeacherModeDrawer } from './components/TeacherModeDrawer';
import { VocabGrammarPanel } from './components/VocabGrammarPanel';
import { WelcomeHeroScreen } from './components/WelcomeHeroScreen';
import { WorldCollectionView } from './components/WorldCollectionView';
import { WorldRouteMap } from './components/WorldRouteMap';
import {
  CITIES_DATA,
  LEVEL_DESCRIPTIONS,
  LEVEL_VOCAB_TARGETS,
  getCityById,
  getMissionById,
} from './data';
import {
  getCityDiscoveryData,
  getCityDiscoveryProgress,
  getWorldDiscoveryTotals,
} from './data/factsIndex';
import {
  AppState,
  AppView,
  CefrLevel,
  LessonMode,
  MissionAssessment,
} from './types/adventure';
import { playFestiveChime } from './utils/audio';

const STORAGE_KEY = 'christmas_airlines_world_v1';

const DEFAULT_ASSESSMENT = (): MissionAssessment => ({
  mode: 'self',
  scores: {
    fluency: 3,
    vocabulary: 3,
    grammar: 3,
    pronunciation: 3,
    interaction: 3,
    taskAchievement: 3,
  },
  strengths: '',
  areasToImprove: '',
  nextPractice: '',
  updatedAt: new Date().toISOString(),
});

const INITIAL_STATE: AppState = {
  level: 'A2',
  lessonMode: 'teacher-student',
  selectedCityId: 'london',
  selectedMissionId: 'lon-1',
  teacherMode: false,
  soundMuted: false,
  completedMissions: [],
  missionPoints: {},
  foundHiddenItems: [],
  collectedRelics: [],
  unlockedStamps: [],
  notes: {},
  vocabChecked: {},
  roundsCompleted: {},
  assessments: {},
  discoveredFacts: [],
  solvedMysteries: [],
  factAnswers: {},
  finaleCompleted: false,
};

function loadSavedState(): AppState {
  if (typeof window === 'undefined') return INITIAL_STATE;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_STATE;
    const parsed = JSON.parse(raw) as Partial<AppState>;
    return {
      ...INITIAL_STATE,
      ...parsed,
      level:
        parsed.level === 'A1' || parsed.level === 'A2' || parsed.level === 'B1' || parsed.level === 'B2'
          ? parsed.level
          : INITIAL_STATE.level,
      lessonMode:
        parsed.lessonMode === 'teacher-student' || parsed.lessonMode === 'pair'
          ? parsed.lessonMode
          : INITIAL_STATE.lessonMode,
      completedMissions: Array.isArray(parsed.completedMissions) ? parsed.completedMissions : [],
      foundHiddenItems: Array.isArray(parsed.foundHiddenItems) ? parsed.foundHiddenItems : [],
      collectedRelics: Array.isArray(parsed.collectedRelics) ? parsed.collectedRelics : [],
      unlockedStamps: Array.isArray(parsed.unlockedStamps) ? parsed.unlockedStamps : [],
      discoveredFacts: Array.isArray(parsed.discoveredFacts) ? parsed.discoveredFacts : [],
      solvedMysteries: Array.isArray(parsed.solvedMysteries) ? parsed.solvedMysteries : [],
      factAnswers: parsed.factAnswers ?? {},
      missionPoints: parsed.missionPoints ?? {},
      notes: parsed.notes ?? {},
      vocabChecked: parsed.vocabChecked ?? {},
      roundsCompleted: parsed.roundsCompleted ?? {},
      assessments: parsed.assessments ?? {},
    };
  } catch {
    return INITIAL_STATE;
  }
}

const SNOW_FLAKES = [
  { left: '8%', duration: '15s', delay: '0s', size: '14px' },
  { left: '24%', duration: '19s', delay: '3s', size: '12px' },
  { left: '46%', duration: '16s', delay: '1.5s', size: '14px' },
  { left: '70%', duration: '20s', delay: '4s', size: '13px' },
  { left: '90%', duration: '17s', delay: '2s', size: '14px' },
];

const MISSION_STAGES = [
  { num: 1, title: 'Roles & Briefing' },
  { num: 2, title: 'Dialogue & Twist' },
  { num: 3, title: 'Vocab & Grammar' },
  { num: 4, title: 'Follow-Up & Challenge' },
  { num: 5, title: 'Assessment & Stamp' },
] as const;

export default function App() {
  const [state, setState] = useState<AppState>(() => loadSavedState());
  const [showWelcome, setShowWelcome] = useState<boolean>(true);
  const [view, setView] = useState<AppView>('world');
  const [flightViewMode, setFlightViewMode] = useState<'overview' | 'city'>('overview');
  const [cityTab, setCityTab] = useState<'missions' | 'facts'>('missions');
  const [discoveryFocus, setDiscoveryFocus] = useState<'facts' | 'mysteries'>('facts');
  const [missionStage, setMissionStage] = useState<number>(1);
  const [showAllStages, setShowAllStages] = useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors cleanly
    }
  }, [state]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 4200);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const activeCity = useMemo(
    () => getCityById(state.selectedCityId),
    [state.selectedCityId]
  );

  const activeMission = useMemo(() => {
    const candidate = getMissionById(state.selectedMissionId);
    if (candidate.cityId !== activeCity.id) {
      return activeCity.missions[0];
    }
    return candidate;
  }, [state.selectedMissionId, activeCity]);

  const discoveryTotals = useMemo(
    () => getWorldDiscoveryTotals(state.discoveredFacts, state.solvedMysteries),
    [state.discoveredFacts, state.solvedMysteries]
  );

  const totalPoints = useMemo(() => {
    const missionSum = Object.values(state.missionPoints).reduce((a, b) => a + b, 0);
    const legacyCount = state.completedMissions.filter(
      (id) => state.missionPoints[id] === undefined
    ).length;
    const itemBonus = state.foundHiddenItems.length * 15;
    const relicBonus = state.collectedRelics.length * 40;
    const factBonus = state.discoveredFacts.length * 10;
    const mysteryBonus = state.solvedMysteries.length * 20;
    const explorerBadgeBonus = discoveryTotals.badgeTiersEarned * 25;
    const finaleBonus = state.finaleCompleted ? 150 : 0;
    return (
      missionSum +
      legacyCount * 100 +
      itemBonus +
      relicBonus +
      factBonus +
      mysteryBonus +
      explorerBadgeBonus +
      finaleBonus
    );
  }, [
    state.missionPoints,
    state.completedMissions,
    state.foundHiddenItems.length,
    state.collectedRelics.length,
    state.discoveredFacts.length,
    state.solvedMysteries.length,
    discoveryTotals.badgeTiersEarned,
    state.finaleCompleted,
  ]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
  };

  const navigateTo = (targetView: AppView, nextFlightMode?: 'overview' | 'city') => {
    setShowWelcome(false);
    setView(targetView);
    if (nextFlightMode) {
      setFlightViewMode(nextFlightMode);
    }
  };

  const handleSelectCity = (cityId: string) => {
    const city = getCityById(cityId);
    setState((prev) => ({
      ...prev,
      selectedCityId: city.id,
      selectedMissionId: city.missions[0].id,
    }));
    setMissionStage(1);
    setCityTab('missions');
    setFlightViewMode('city');
    setShowWelcome(false);
    setView('world');
  };

  const handleOpenCityDiscovery = (
    cityId: string,
    section: 'facts' | 'mysteries' = 'facts'
  ) => {
    const city = getCityById(cityId);
    setState((prev) => ({
      ...prev,
      selectedCityId: city.id,
      selectedMissionId: city.missions[0].id,
    }));
    setDiscoveryFocus(section);
    setCityTab('facts');
    setFlightViewMode('city');
    setShowWelcome(false);
    setView('world');
  };

  const handleSelectMission = (missionId: string) => {
    const mission = getMissionById(missionId);
    setState((prev) => ({
      ...prev,
      selectedCityId: mission.cityId,
      selectedMissionId: mission.id,
    }));
    setMissionStage(1);
    setCityTab('missions');
  };

  const handleSetLevel = (level: CefrLevel) => {
    setState((prev) => ({ ...prev, level }));
    playFestiveChime('chime', state.soundMuted);
  };

  const handleSetLessonMode = (lessonMode: LessonMode) => {
    setState((prev) => ({ ...prev, lessonMode }));
  };

  const handleToggleRoundComplete = (roundNumber: number) => {
    setState((prev) => {
      const existing = prev.roundsCompleted[activeMission.id] ?? [];
      const next = existing.includes(roundNumber)
        ? existing.filter((n) => n !== roundNumber)
        : [...existing, roundNumber].sort((a, b) => a - b);
      return {
        ...prev,
        roundsCompleted: {
          ...prev.roundsCompleted,
          [activeMission.id]: next,
        },
      };
    });
  };

  const handleToggleVocabItem = (word: string) => {
    setState((prev) => {
      const existing = prev.vocabChecked[activeMission.id] ?? [];
      const next = existing.includes(word)
        ? existing.filter((w) => w !== word)
        : [...existing, word];
      return {
        ...prev,
        vocabChecked: {
          ...prev.vocabChecked,
          [activeMission.id]: next,
        },
      };
    });
  };

  const handleUpdateAssessment = (nextAssessment: MissionAssessment) => {
    setState((prev) => ({
      ...prev,
      assessments: {
        ...prev.assessments,
        [activeMission.id]: nextAssessment,
      },
    }));
  };

  const handleUpdateNotes = (noteText: string) => {
    setState((prev) => ({
      ...prev,
      notes: {
        ...prev.notes,
        [activeMission.id]: noteText,
      },
    }));
  };

  const handleFindHiddenItem = (itemId: string) => {
    if (state.foundHiddenItems.includes(itemId)) return;

    const nextFound = [...state.foundHiddenItems, itemId];
    const cityItemIds = activeCity.hiddenItems.map((i) => i.id);
    const allCityItemsFound = cityItemIds.every((id) => nextFound.includes(id));

    let nextRelics = [...state.collectedRelics];
    let rewardNotice = 'Hidden festive treasure found! +15 pts';

    if (
      allCityItemsFound &&
      activeCity.magicRelic &&
      !nextRelics.includes(activeCity.magicRelic.id)
    ) {
      nextRelics = [...nextRelics, activeCity.magicRelic.id];
      rewardNotice = `Magic Relic Unlocked: ${activeCity.magicRelic.name}! (+55 bonus pts)`;
      playFestiveChime('stamp', state.soundMuted);
    } else {
      playFestiveChime('chime', state.soundMuted);
    }

    setState((prev) => ({
      ...prev,
      foundHiddenItems: nextFound,
      collectedRelics: nextRelics,
    }));
    showToast(rewardNotice);
  };

  const handleCompleteMission = () => {
    const roundsDone = (state.roundsCompleted[activeMission.id] ?? []).length;
    const vocabCount = (state.vocabChecked[activeMission.id] ?? []).length;
    const targetVocab = LEVEL_VOCAB_TARGETS[state.level];
    const vocabBonus = vocabCount >= targetVocab.words ? 25 : vocabCount * 3;
    const roundBonus = roundsDone * 10;
    const earnedPoints = 100 + roundBonus + vocabBonus;

    const alreadyDone = state.completedMissions.includes(activeMission.id);
    const nextCompleted = alreadyDone
      ? state.completedMissions
      : [...state.completedMissions, activeMission.id];

    const cityMissionIds = activeCity.missions.map((m) => m.id);
    const allCityMissionsDone = cityMissionIds.every((id) => nextCompleted.includes(id));

    let nextStamps = [...state.unlockedStamps];
    let stampEarnedNow = false;
    if (allCityMissionsDone && !nextStamps.includes(activeCity.id)) {
      nextStamps = [...nextStamps, activeCity.id];
      stampEarnedNow = true;
    }

    setState((prev) => ({
      ...prev,
      completedMissions: nextCompleted,
      unlockedStamps: nextStamps,
      missionPoints: {
        ...prev.missionPoints,
        [activeMission.id]: Math.max(prev.missionPoints[activeMission.id] ?? 0, earnedPoints),
      },
    }));

    playFestiveChime(stampEarnedNow ? 'stamp' : 'complete', state.soundMuted);
    showToast(
      stampEarnedNow
        ? `Mission Complete & ${activeCity.stampTitle} Unlocked! (${earnedPoints} pts)`
        : `Mission Complete! Earned ${earnedPoints} Speaking Points.`
    );
  };

  const handleResetProgress = () => {
    const fresh: AppState = {
      ...INITIAL_STATE,
      level: state.level,
      lessonMode: state.lessonMode,
      soundMuted: state.soundMuted,
    };
    setState(fresh);
    setShowWelcome(true);
    setFlightViewMode('overview');
    setView('world');
    showToast('Travel passport reset cleanly.');
  };

  const handleCompleteFinale = () => {
    setState((prev) => ({ ...prev, finaleCompleted: true }));
    playFestiveChime('stamp', state.soundMuted);
    showToast('Global Sleigh Beacon Lit! Christmas Around the World Saved! (+150 pts)');
  };

  const handleDiscoverFact = (factId: string) => {
    if (state.discoveredFacts.includes(factId)) return;
    const nextFacts = [...state.discoveredFacts, factId];
    const cityDisc = getCityDiscoveryData(activeCity.id);
    const prevProg = getCityDiscoveryProgress(
      activeCity.id,
      state.discoveredFacts,
      state.solvedMysteries
    );
    const nextProg = getCityDiscoveryProgress(
      activeCity.id,
      nextFacts,
      state.solvedMysteries
    );

    setState((prev) => ({
      ...prev,
      discoveredFacts: nextFacts,
    }));

    if (nextProg.badgeTiersEarned > prevProg.badgeTiersEarned && cityDisc) {
      playFestiveChime('stamp', state.soundMuted);
      showToast(
        `${cityDisc.badgeTitle} Tier ${nextProg.badgeTiersEarned}/3 Unlocked! (+35 pts)`
      );
    } else {
      playFestiveChime('chime', state.soundMuted);
      showToast('City Fact Discovered! +10 Discovery pts');
    }
  };

  const handleSaveFactAnswer = (key: string, value: string) => {
    setState((prev) => ({
      ...prev,
      factAnswers: {
        ...prev.factAnswers,
        [key]: value,
      },
    }));
  };

  const handleSolveMystery = (mysteryId: string) => {
    if (state.solvedMysteries.includes(mysteryId)) return;
    const nextSolved = [...state.solvedMysteries, mysteryId];
    const nextProg = getCityDiscoveryProgress(
      activeCity.id,
      state.discoveredFacts,
      nextSolved
    );
    setState((prev) => ({
      ...prev,
      solvedMysteries: nextSolved,
    }));
    playFestiveChime('stamp', state.soundMuted);
    showToast(
      nextProg.isCityFullyExplored
        ? `Mystery Solved & ${activeCity.name} Fully Explored! (+20 pts)`
        : 'Christmas Secret Cracked! +20 Discovery pts'
    );
  };

  const missionRoundsDone = state.roundsCompleted[activeMission.id] ?? [];
  const missionVocabChecked = state.vocabChecked[activeMission.id] ?? [];
  const missionAssessment = state.assessments[activeMission.id] ?? DEFAULT_ASSESSMENT();
  const missionNotes = state.notes[activeMission.id] ?? '';
  const isMissionCompleted = state.completedMissions.includes(activeMission.id);
  const currentMissionPoints =
    state.missionPoints[activeMission.id] ?? (isMissionCompleted ? 100 : 0);

  const cityDiscoveryData = getCityDiscoveryData(activeCity.id);
  const cityDiscoveryProgress = getCityDiscoveryProgress(
    activeCity.id,
    state.discoveredFacts,
    state.solvedMysteries
  );

  return (
    <div className="min-h-screen relative pb-16 overflow-x-hidden">
      {/* Gentle Winter Flakes */}
      {SNOW_FLAKES.map((flake, idx) => (
        <span
          key={idx}
          aria-hidden="true"
          className="snowflake select-none"
          style={{
            left: flake.left,
            animationDuration: flake.duration,
            animationDelay: flake.delay,
            fontSize: flake.size,
          }}
        >
          ❄
        </span>
      ))}

      {/* Festive Twinkling Garland Strip */}
      <div className="holiday-lights h-3.5 w-full sticky top-0 z-40 bg-[#FFFDF7]/95 backdrop-blur-sm border-b border-rose-100/80" />

      {/* Clean Single-Row 3-Zone Header */}
      <header className="sticky top-3.5 z-30 bg-[#FFFDF7]/92 backdrop-blur-md border-b border-[#E5DCCB] shadow-xs">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
          {/* Zone 1: Brand Wordmark */}
          <button
            type="button"
            onClick={() => setShowWelcome(true)}
            className="flex items-center gap-2.5 text-left cursor-pointer shrink-0"
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-rose-500 to-amber-500 text-white flex items-center justify-center shadow-xs shrink-0">
              <Plane className="w-4 h-4" />
            </div>
            <span className="font-display text-lg sm:text-xl font-bold text-slate-900 whitespace-nowrap">
              Christmas Airlines
            </span>
          </button>

          {/* Zone 2: Single-Line Navigation Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-1 overflow-x-auto"
          >
            <button
              type="button"
              onClick={() => setShowWelcome(true)}
              className={`px-3.5 py-2 rounded-xl text-sm font-bold transition cursor-pointer whitespace-nowrap ${
                showWelcome
                  ? 'bg-[#EAF5FF] text-sky-900'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/70'
              }`}
            >
              Welcome
            </button>
            <button
              type="button"
              onClick={() => navigateTo('world', 'overview')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-sm font-bold transition cursor-pointer whitespace-nowrap ${
                !showWelcome && view === 'world'
                  ? 'bg-[#EAF5FF] text-sky-900'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/70'
              }`}
            >
              <Compass className="w-4 h-4" />
              Flight Map
            </button>
            <button
              type="button"
              onClick={() => navigateTo('collection')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-sm font-bold transition cursor-pointer whitespace-nowrap ${
                !showWelcome && view === 'collection'
                  ? 'bg-[#F2EEFF] text-indigo-900'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/70'
              }`}
            >
              <Sparkles className="w-4 h-4" />
              Discovery ({discoveryTotals.factsFound}/105)
            </button>
            <button
              type="button"
              onClick={() => navigateTo('passport')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-sm font-bold transition cursor-pointer whitespace-nowrap ${
                !showWelcome && view === 'passport'
                  ? 'bg-[#FFF8E6] text-amber-900'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/70'
              }`}
            >
              <Stamp className="w-4 h-4" />
              Passport
            </button>
            <button
              type="button"
              onClick={() => navigateTo('finale')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-sm font-bold transition cursor-pointer whitespace-nowrap ${
                !showWelcome && view === 'finale'
                  ? 'bg-[#FBECEF] text-rose-900'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/70'
              }`}
            >
              <Trophy className="w-4 h-4" />
              Grand Finale
            </button>
          </nav>

          {/* Zone 3: Teacher Mode CTA & Audio Toggle */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() =>
                setState((prev) => ({ ...prev, teacherMode: !prev.teacherMode }))
              }
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border text-xs sm:text-sm font-bold transition cursor-pointer whitespace-nowrap ${
                state.teacherMode
                  ? 'bg-indigo-700 border-indigo-800 text-white shadow-xs'
                  : 'bg-white border-[#E5DCCB] text-indigo-900 hover:bg-[#F2EEFF]'
              }`}
            >
              <GraduationCap className="w-4 h-4" />
              <span className="hidden sm:inline">Teacher Mode</span>
              <span>{state.teacherMode ? 'ON' : 'OFF'}</span>
            </button>

            <button
              type="button"
              onClick={() => setState((prev) => ({ ...prev, soundMuted: !prev.soundMuted }))}
              title={state.soundMuted ? 'Unmute sounds' : 'Mute sounds'}
              aria-label={state.soundMuted ? 'Unmute audio' : 'Mute audio'}
              className="p-2.5 rounded-xl border border-[#E5DCCB] bg-white hover:bg-slate-50 text-slate-700 cursor-pointer"
            >
              {state.soundMuted ? (
                <VolumeX className="w-4 h-4 text-slate-400" />
              ) : (
                <Volume2 className="w-4 h-4 text-sky-700" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Compact Nav Row */}
        <div className="md:hidden border-t border-[#E5DCCB]/70 px-3 py-1.5 flex items-center gap-1 overflow-x-auto bg-white/80">
          {[
            { label: 'Welcome', active: showWelcome, onClick: () => setShowWelcome(true) },
            {
              label: 'Flight Map',
              active: !showWelcome && view === 'world',
              onClick: () => navigateTo('world', 'overview'),
            },
            {
              label: `Discovery (${discoveryTotals.factsFound})`,
              active: !showWelcome && view === 'collection',
              onClick: () => navigateTo('collection'),
            },
            {
              label: 'Passport',
              active: !showWelcome && view === 'passport',
              onClick: () => navigateTo('passport'),
            },
            {
              label: 'Finale',
              active: !showWelcome && view === 'finale',
              onClick: () => navigateTo('finale'),
            },
          ].map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={item.onClick}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap cursor-pointer ${
                item.active ? 'bg-sky-700 text-white' : 'text-slate-600'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </header>

      {/* Warm Champagne Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-5 right-5 z-50 animate-pop-in rounded-2xl bg-white/95 backdrop-blur-md border border-amber-300 text-slate-900 px-5 py-3.5 shadow-xl flex items-center gap-3 text-sm font-bold max-w-sm">
          <div className="w-8 h-8 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center shrink-0">
            <Sparkles className="w-4 h-4" />
          </div>
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Main Content Container */}
      <main className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8 space-y-6 sm:space-y-8 relative z-10">
        {showWelcome ? (
          <WelcomeHeroScreen
            state={state}
            totalPoints={totalPoints}
            onStartAdventure={() => navigateTo('world', 'overview')}
            onSelectLevel={handleSetLevel}
            onSelectCityAndEnter={handleSelectCity}
            onOpenCollection={() => navigateTo('collection')}
          />
        ) : view === 'passport' ? (
          <PassportView
            state={state}
            totalPoints={totalPoints}
            onSelectCity={handleSelectCity}
            onResetProgress={handleResetProgress}
            onOpenFinale={() => navigateTo('finale')}
            onOpenCollection={() => navigateTo('collection')}
          />
        ) : view === 'collection' ? (
          <WorldCollectionView
            state={state}
            onOpenCityDiscovery={(cityId) => handleOpenCityDiscovery(cityId, 'facts')}
          />
        ) : view === 'finale' ? (
          <FinaleView
            state={state}
            totalPoints={totalPoints}
            onCompleteFinale={handleCompleteFinale}
            onBackToWorld={() => navigateTo('world', 'overview')}
          />
        ) : flightViewMode === 'overview' ? (
          /* ================= 8-DESTINATION WORLD FLIGHT OVERVIEW ================= */
          <div className="space-y-8 animate-pop-in">
            {/* Flight Deck Control Bar */}
            <section className="rounded-3xl border border-[#E5DCCB] bg-white/95 p-5 sm:p-6 shadow-xs flex flex-col xl:flex-row xl:items-center justify-between gap-5">
              <div className="flex flex-wrap items-center gap-5">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-500 block mb-1.5">
                    CEFR English Level
                  </span>
                  <div className="inline-flex rounded-xl bg-[#FAF6EE] p-1 border border-[#E5DCCB]">
                    {(['A1', 'A2', 'B1', 'B2'] as CefrLevel[]).map((lvl) => (
                      <button
                        key={lvl}
                        type="button"
                        onClick={() => handleSetLevel(lvl)}
                        className={`px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-bold transition cursor-pointer ${
                          state.level === lvl
                            ? 'bg-sky-700 text-white shadow-xs'
                            : 'text-slate-700 hover:text-slate-900'
                        }`}
                      >
                        {lvl}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="text-sm text-slate-600 max-w-md">
                  <span className="font-bold text-slate-900">
                    {LEVEL_DESCRIPTIONS[state.level].badge} · {LEVEL_DESCRIPTIONS[state.level].title}
                  </span>
                  <p className="text-xs sm:text-sm text-slate-500 leading-snug mt-0.5">
                    {LEVEL_DESCRIPTIONS[state.level].supportSummary}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between xl:justify-end gap-4">
                <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm font-bold text-slate-700 tabular-nums">
                  <span className="inline-flex items-center gap-1 text-amber-800">
                    <Star className="w-4 h-4 fill-amber-400 text-amber-500" />
                    {state.completedMissions.length}/24 Missions
                  </span>
                  <span className="text-slate-300" aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1 text-rose-800">
                    <Trophy className="w-4 h-4 text-rose-500" />
                    {totalPoints} pts
                  </span>
                  <span className="text-slate-300" aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1 text-emerald-800">
                    <Stamp className="w-4 h-4 text-emerald-600" />
                    {state.unlockedStamps.length}/8 Stamps
                  </span>
                </div>

                <div className="inline-flex rounded-xl bg-[#FAF6EE] p-1 border border-[#E5DCCB]">
                  <button
                    type="button"
                    onClick={() => handleSetLessonMode('teacher-student')}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-bold transition cursor-pointer whitespace-nowrap ${
                      state.lessonMode === 'teacher-student'
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    <GraduationCap className="w-4 h-4 text-sky-700" />
                    Teacher + Student
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSetLessonMode('pair')}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-bold transition cursor-pointer whitespace-nowrap ${
                      state.lessonMode === 'pair'
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    <Users className="w-4 h-4 text-rose-600" />
                    Student A + Student B
                  </button>
                </div>
              </div>
            </section>

            {/* 8 Destinations Panoramic Landscape Gallery */}
            <section className="space-y-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-sky-800">
                  Christmas Airlines Flight Schedule
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
                  Choose a Destination to Board (8 Holiday Stops)
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {CITIES_DATA.map((city) => {
                  const cityDoneCount = city.missions.filter((m) =>
                    state.completedMissions.includes(m.id)
                  ).length;
                  const hasStamp = state.unlockedStamps.includes(city.id);
                  const discProg = getCityDiscoveryProgress(
                    city.id,
                    state.discoveredFacts,
                    state.solvedMysteries
                  );

                  return (
                    <button
                      key={city.id}
                      type="button"
                      onClick={() => handleSelectCity(city.id)}
                      className="group text-left rounded-3xl border border-[#E5DCCB] hover:border-sky-500 hover:shadow-md overflow-hidden transition-all duration-200 hover:-translate-y-0.5 cursor-pointer flex flex-col justify-between bg-white"
                    >
                      <CityVisualScene
                        cityId={city.id}
                        cityName={city.name}
                        aspectClass="aspect-[16/10]"
                      >
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/75 via-slate-900/15 to-transparent" />
                        {hasStamp && (
                          <div className="absolute top-3 right-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-600/95 text-white text-[11px] font-bold shadow-xs">
                            <Stamp className="w-3.5 h-3.5" />
                            Stamped
                          </div>
                        )}
                        <div className="absolute bottom-3 left-4 right-4 text-white flex items-end justify-between gap-2">
                          <div>
                            <p className="text-xs font-semibold text-amber-200">{city.country}</p>
                            <h3 className="font-display text-xl font-bold leading-tight">
                              {city.name}
                            </h3>
                          </div>
                          <span className="text-xs font-bold tabular-nums bg-white/20 backdrop-blur-sm px-2.5 py-1 rounded-lg">
                            {cityDoneCount}/3
                          </span>
                        </div>
                      </CityVisualScene>

                      <div className="px-4 py-3 flex items-center justify-between text-xs font-semibold text-slate-600">
                        <span className="truncate pr-2">
                          {discProg.totalFacts > 0
                            ? `${discProg.factsFound}/15 Facts · 3 Missions`
                            : city.themeBadge}
                        </span>
                        <span className="text-sky-700 font-bold group-hover:translate-x-0.5 transition-transform shrink-0">
                          Board →
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* Interactive Global Route Map */}
            <WorldRouteMap state={state} onSelectCity={handleSelectCity} />
          </div>
        ) : (
          /* ================= DEDICATED IMMERSIVE CITY INTERIOR ================= */
          <div className="space-y-6 sm:space-y-7 animate-pop-in">
            {/* Compact City Interior Top Flight Bar */}
            <section className="rounded-2xl border border-[#E5DCCB] bg-white/95 px-4 sm:px-5 py-3 shadow-xs flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setFlightViewMode('overview')}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#FAF6EE] hover:bg-[#EAF5FF] border border-[#E5DCCB] text-xs sm:text-sm font-bold text-slate-800 cursor-pointer whitespace-nowrap"
                >
                  <ArrowLeft className="w-4 h-4 text-sky-700" />
                  All 8 Cities
                </button>

                {/* Quick City Hop Strip */}
                <div className="flex items-center gap-1 overflow-x-auto py-0.5">
                  {CITIES_DATA.map((city) => {
                    const isCurrent = city.id === activeCity.id;
                    const stamped = state.unlockedStamps.includes(city.id);
                    return (
                      <button
                        key={city.id}
                        type="button"
                        onClick={() => handleSelectCity(city.id)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer whitespace-nowrap ${
                          isCurrent
                            ? 'bg-sky-700 text-white shadow-xs'
                            : stamped
                              ? 'bg-emerald-50 text-emerald-900 border border-emerald-200 hover:bg-emerald-100'
                              : 'bg-white text-slate-600 border border-[#E5DCCB] hover:text-slate-900'
                        }`}
                      >
                        {city.name}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Compact Level & Lesson Mode Switchers */}
              <div className="flex flex-wrap items-center gap-2.5">
                <div className="inline-flex rounded-xl bg-[#FAF6EE] p-1 border border-[#E5DCCB]">
                  {(['A1', 'A2', 'B1', 'B2'] as CefrLevel[]).map((lvl) => (
                    <button
                      key={lvl}
                      type="button"
                      onClick={() => handleSetLevel(lvl)}
                      className={`px-2.5 py-1 rounded-lg text-xs font-bold transition cursor-pointer ${
                        state.level === lvl
                          ? 'bg-sky-700 text-white shadow-xs'
                          : 'text-slate-700 hover:text-slate-900'
                      }`}
                    >
                      {lvl}
                    </button>
                  ))}
                </div>

                <div className="inline-flex rounded-xl bg-[#FAF6EE] p-1 border border-[#E5DCCB]">
                  <button
                    type="button"
                    onClick={() => handleSetLessonMode('teacher-student')}
                    className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold transition cursor-pointer whitespace-nowrap ${
                      state.lessonMode === 'teacher-student'
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600'
                    }`}
                  >
                    <GraduationCap className="w-3.5 h-3.5 text-sky-700" />
                    <span className="hidden sm:inline">Teacher + Student</span>
                    <span className="sm:hidden">T+S</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSetLessonMode('pair')}
                    className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold transition cursor-pointer whitespace-nowrap ${
                      state.lessonMode === 'pair'
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600'
                    }`}
                  >
                    <Users className="w-3.5 h-3.5 text-rose-600" />
                    <span className="hidden sm:inline">Student A + B</span>
                    <span className="sm:hidden">Pair</span>
                  </button>
                </div>
              </div>
            </section>

            {/* Grand 16:9 City Panoramic Stage + Hidden Treasures + Mode Switcher */}
            <section
              className={`rounded-3xl border ${activeCity.theme.cardBorder} bg-gradient-to-br ${activeCity.theme.bannerBg} overflow-hidden shadow-sm`}
            >
              <div className="grid lg:grid-cols-12 items-stretch">
                <div className="lg:col-span-7 relative">
                  <CityVisualScene
                    cityId={activeCity.id}
                    cityName={activeCity.name}
                    aspectClass="aspect-video lg:h-full"
                  >
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/75 via-slate-900/10 to-transparent" />
                    <div className="absolute bottom-5 left-6 right-6 text-white space-y-1">
                      <p className="text-xs sm:text-sm font-semibold text-amber-200">
                        {activeCity.country} · {activeCity.themeBadge}
                        {state.unlockedStamps.includes(activeCity.id)
                          ? ` · ${activeCity.stampTitle} Unlocked`
                          : ''}
                      </p>
                      <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
                        Welcome to {activeCity.name}!
                      </h2>
                    </div>
                  </CityVisualScene>
                </div>

                <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between gap-5 bg-white/80 backdrop-blur-xs">
                  <div className="space-y-2.5">
                    <p className="text-xs font-bold uppercase tracking-wider text-sky-800">
                      Destination Briefing
                    </p>
                    <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                      {activeCity.festiveTradition}
                    </p>
                  </div>

                  <div className="space-y-3 pt-4 border-t border-slate-200/80">
                    <div className="flex items-center justify-between text-xs font-bold text-slate-800">
                      <span className="inline-flex items-center gap-1.5 uppercase tracking-wider text-rose-800">
                        <Search className="w-4 h-4 text-rose-600" />
                        Hidden Treasures Hunt
                      </span>
                      {activeCity.magicRelic ? (
                        <span className="text-amber-800">
                          {activeCity.magicRelic.emoji} {activeCity.magicRelic.name}
                        </span>
                      ) : (
                        <span className="text-sky-700">Departure Hub</span>
                      )}
                    </div>

                    <div className="space-y-2">
                      {activeCity.hiddenItems.map((item) => {
                        const found = state.foundHiddenItems.includes(item.id);
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => handleFindHiddenItem(item.id)}
                            className={`w-full text-left rounded-2xl border px-3.5 py-2.5 text-xs sm:text-sm transition flex items-start gap-3 cursor-pointer ${
                              found
                                ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
                                : 'bg-white hover:bg-[#FFF8E6] border-[#E5DCCB] text-slate-700'
                            }`}
                          >
                            <span className="text-lg leading-none mt-0.5">{item.emoji}</span>
                            <div className="min-w-0 flex-1">
                              <p className="font-bold truncate">{item.name}</p>
                              <p className="text-xs text-slate-500 leading-snug">{item.spot}</p>
                            </div>
                            {found && (
                              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>

              {/* City Mode Switcher: Speaking Missions (3) · City Facts (15) · Christmas Secrets (3) */}
              <div className="p-5 sm:p-6 border-t border-white/70 bg-white/70 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2 rounded-2xl bg-white p-1.5 border border-[#E5DCCB] shadow-xs">
                    <button
                      type="button"
                      onClick={() => setCityTab('missions')}
                      className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition cursor-pointer whitespace-nowrap ${
                        cityTab === 'missions'
                          ? 'bg-sky-700 text-white shadow-xs'
                          : 'text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      <Plane className="w-4 h-4" />
                      Speaking Missions (3)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setDiscoveryFocus('facts');
                        setCityTab('facts');
                      }}
                      className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition cursor-pointer whitespace-nowrap ${
                        cityTab === 'facts' && discoveryFocus === 'facts'
                          ? 'bg-indigo-700 text-white shadow-xs'
                          : 'text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      <Sparkles className="w-4 h-4" />
                      City Facts (
                      {cityDiscoveryData ? `${cityDiscoveryProgress.factsFound}/15` : 'Hub'})
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setDiscoveryFocus('mysteries');
                        setCityTab('facts');
                      }}
                      className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition cursor-pointer whitespace-nowrap ${
                        cityTab === 'facts' && discoveryFocus === 'mysteries'
                          ? 'bg-rose-600 text-white shadow-xs'
                          : 'text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      <HelpCircle className="w-4 h-4" />
                      Christmas Secrets (
                      {cityDiscoveryData ? `${cityDiscoveryProgress.mysteriesSolved}/3` : 'Tour'})
                    </button>
                  </div>

                  {cityTab === 'facts' && (
                    <button
                      type="button"
                      onClick={() => navigateTo('collection')}
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white hover:bg-[#FFF8E6] border border-[#E5DCCB] text-indigo-900 text-xs sm:text-sm font-bold shadow-xs cursor-pointer whitespace-nowrap"
                    >
                      <Trophy className="w-4 h-4 text-amber-500" />
                      View World Discovery Collection
                    </button>
                  )}
                </div>

                {/* 3 Illustrated Speaking Mission Cards */}
                {cityTab === 'missions' && (
                  <div className="grid md:grid-cols-3 gap-4">
                    {activeCity.missions.map((mission, idx) => {
                      const selected = mission.id === activeMission.id;
                      const done = state.completedMissions.includes(mission.id);
                      const pts = state.missionPoints[mission.id] ?? (done ? 100 : 0);
                      const missionImg = getMissionArtwork(mission.id, activeCity.id);

                      return (
                        <button
                          key={mission.id}
                          type="button"
                          onClick={() => handleSelectMission(mission.id)}
                          className={`text-left rounded-3xl border overflow-hidden transition-all cursor-pointer flex flex-col justify-between ${
                            selected
                              ? 'bg-white border-sky-600 ring-2 ring-sky-200 shadow-md -translate-y-0.5'
                              : 'bg-white/95 hover:bg-white border-[#E5DCCB] shadow-xs hover:shadow-sm'
                          }`}
                        >
                          <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#EAF5FF]">
                            <img
                              src={missionImg}
                              alt={`${mission.title} scene`}
                              referrerPolicy="no-referrer"
                              className="w-full h-full object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/70 via-slate-900/15 to-transparent" />
                            <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                              <span className="px-2.5 py-1 rounded-lg bg-white/90 text-sky-900 text-[11px] font-bold shadow-xs">
                                Mission {idx + 1} of 3
                              </span>
                              {done ? (
                                <span className="inline-flex items-center gap-1 text-[11px] font-bold text-white bg-emerald-600/95 px-2.5 py-1 rounded-lg tabular-nums shadow-xs">
                                  <Star className="w-3 h-3 fill-amber-300 text-amber-300" />
                                  {pts} pts
                                </span>
                              ) : selected ? (
                                <span className="px-2.5 py-1 rounded-lg bg-sky-700 text-white text-[11px] font-bold shadow-xs">
                                  Active
                                </span>
                              ) : null}
                            </div>
                            <div className="absolute bottom-2.5 left-3.5 right-3.5 text-white">
                              <p className="text-[11px] font-semibold text-amber-200 truncate">
                                {mission.locationSetting}
                              </p>
                            </div>
                          </div>

                          <div className="p-4">
                            <h3 className="font-display text-lg font-bold text-slate-900 leading-snug">
                              {mission.title}
                            </h3>
                            <p className="text-sm text-slate-600 mt-1 leading-relaxed">
                              {mission.subtitle}
                            </p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            </section>

            {/* ================= ACTIVE WORKSPACE: DISCOVERY MAGAZINE OR 5-STAGE SPEAKING MISSION ================= */}
            {cityTab === 'facts' ? (
              <DiscoveryGalleryPanel
                cityId={activeCity.id}
                level={state.level}
                muted={state.soundMuted}
                discoveredFacts={state.discoveredFacts}
                solvedMysteries={state.solvedMysteries}
                factAnswers={state.factAnswers}
                focusSection={discoveryFocus}
                onDiscoverFact={handleDiscoverFact}
                onSaveFactAnswer={handleSaveFactAnswer}
                onSolveMystery={handleSolveMystery}
                onJumpToCity={(cityId) => handleOpenCityDiscovery(cityId, 'facts')}
                onSwitchToSecrets={() => setDiscoveryFocus('mysteries')}
                onSwitchToFacts={() => setDiscoveryFocus('facts')}
              />
            ) : (
              <div className="space-y-6">
                {/* 1. Panoramic 16:9 Mission Lounge Briefing */}
                <section className="rounded-3xl border border-[#E5DCCB] bg-white/95 overflow-hidden shadow-sm">
                  <div className="grid lg:grid-cols-12 items-stretch">
                    <div className="lg:col-span-4 relative aspect-video lg:aspect-auto">
                      <img
                        src={getMissionArtwork(activeMission.id, activeCity.id)}
                        alt={`${activeMission.title} illustrated scene`}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-900/55 via-transparent to-transparent" />
                      <div className="absolute bottom-3 left-4 right-4 text-white">
                        <p className="text-xs font-semibold text-amber-200 flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5" />
                          {activeMission.locationSetting}
                        </p>
                      </div>
                    </div>

                    <div className="lg:col-span-8 p-6 sm:p-7 flex flex-col justify-between gap-4">
                      <div className="space-y-2">
                        <p className="text-xs sm:text-sm font-bold text-sky-800">
                          {activeCity.name} Speaking Adventure · CEFR Level {state.level}
                        </p>
                        <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
                          {activeMission.title}
                        </h2>
                        <p className="text-base text-slate-700 leading-relaxed">
                          {activeMission.storyBriefing}
                        </p>
                      </div>

                      <div className="rounded-2xl bg-[#EAF5FF]/85 border border-sky-200/80 px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                        <div>
                          <span className="text-xs font-bold uppercase tracking-wider text-sky-900 block">
                            Communicative Goal
                          </span>
                          <span className="text-sm sm:text-base text-slate-800 font-medium">
                            {activeMission.communicativeGoal}
                          </span>
                        </div>
                        <span className="text-xs sm:text-sm font-bold text-emerald-800 shrink-0 tabular-nums">
                          {missionRoundsDone.length}/4 Rounds · {missionVocabChecked.length} Words
                        </span>
                      </div>
                    </div>
                  </div>
                </section>

                {/* 2. Teacher Mode Pedagogical Drawer (when enabled) */}
                <TeacherModeDrawer
                  mission={activeMission}
                  isOpen={state.teacherMode}
                  onClose={() => setState((prev) => ({ ...prev, teacherMode: false }))}
                />

                {/* 3. Guided 5-Stage Mission Deck Navigation Bar */}
                <section className="rounded-2xl border border-[#E5DCCB] bg-white/95 p-3 shadow-xs flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-1.5">
                    {MISSION_STAGES.map((st) => {
                      const active = !showAllStages && missionStage === st.num;
                      return (
                        <button
                          key={st.num}
                          type="button"
                          onClick={() => {
                            setShowAllStages(false);
                            setMissionStage(st.num);
                          }}
                          className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition cursor-pointer whitespace-nowrap ${
                            active
                              ? 'bg-sky-700 text-white shadow-xs'
                              : 'bg-[#FAF6EE]/80 text-slate-700 hover:bg-[#EAF5FF]'
                          }`}
                        >
                          <span
                            className={`w-5 h-5 rounded-md flex items-center justify-center text-[11px] font-bold tabular-nums ${
                              active ? 'bg-white/20 text-white' : 'bg-white text-sky-800'
                            }`}
                          >
                            {st.num}
                          </span>
                          <span>{st.title}</span>
                        </button>
                      );
                    })}
                  </div>

                  <button
                    type="button"
                    onClick={() => setShowAllStages((prev) => !prev)}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border text-xs sm:text-sm font-bold transition cursor-pointer whitespace-nowrap ${
                      showAllStages
                        ? 'bg-indigo-700 border-indigo-800 text-white'
                        : 'bg-white border-[#E5DCCB] text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <Layers className="w-4 h-4" />
                    {showAllStages ? 'Guided Deck View' : 'Full Lesson View'}
                  </button>
                </section>

                {/* STAGE 1: Role Cards & Timer */}
                {(showAllStages || missionStage === 1) && (
                  <div className="space-y-6 animate-pop-in">
                    <SpeakingTimer muted={state.soundMuted} />
                    <RoleCardsPanel
                      mission={activeMission}
                      lessonMode={state.lessonMode}
                      level={state.level}
                      muted={state.soundMuted}
                    />
                  </div>
                )}

                {/* STAGE 2: 4-Round Dialogue & Plot Twist */}
                {(showAllStages || missionStage === 2) && (
                  <div className="space-y-6 animate-pop-in">
                    <DialogueBuilder
                      mission={activeMission}
                      level={state.level}
                      lessonMode={state.lessonMode}
                      completedRounds={missionRoundsDone}
                      onToggleRoundComplete={handleToggleRoundComplete}
                      muted={state.soundMuted}
                    />
                    <PlotTwistPanel
                      mission={activeMission}
                      lessonMode={state.lessonMode}
                      muted={state.soundMuted}
                    />
                  </div>
                )}

                {/* STAGE 3: Vocabulary & Grammar Studio */}
                {(showAllStages || missionStage === 3) && (
                  <div className="animate-pop-in">
                    <VocabGrammarPanel
                      mission={activeMission}
                      level={state.level}
                      checkedItems={missionVocabChecked}
                      onToggleVocabItem={handleToggleVocabItem}
                      muted={state.soundMuted}
                    />
                  </div>
                )}

                {/* STAGE 4: Follow-Up Questions & Final Challenge */}
                {(showAllStages || missionStage === 4) && (
                  <div className="animate-pop-in">
                    <FollowUpAndChallenge
                      mission={activeMission}
                      level={state.level}
                      muted={state.soundMuted}
                    />
                  </div>
                )}

                {/* STAGE 5: Assessment Studio & Completion Stamp */}
                {(showAllStages || missionStage === 5) && (
                  <div className="space-y-6 animate-pop-in">
                    <AssessmentPanel
                      mission={activeMission}
                      assessment={missionAssessment}
                      notes={missionNotes}
                      onUpdateAssessment={handleUpdateAssessment}
                      onUpdateNotes={handleUpdateNotes}
                    />

                    <section className="rounded-3xl border border-emerald-300 bg-gradient-to-r from-[#E6F8F5] via-[#FFFDF7] to-[#FFF8E6] p-6 sm:p-7 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="space-y-1">
                        <p className="text-xs font-bold uppercase tracking-wider text-emerald-800 flex items-center gap-1.5">
                          <Award className="w-4 h-4" />
                          Mission Reward & Passport Stamp Progress
                        </p>
                        <h3 className="font-display text-2xl font-bold text-slate-900">
                          {isMissionCompleted
                            ? `Completed! (${currentMissionPoints} Speaking Points Saved)`
                            : `Complete “${activeMission.title}”`}
                        </h3>
                        <p className="text-sm text-slate-600 tabular-nums">
                          Practised {missionRoundsDone.length}/4 Dialogue Rounds · Ticked{' '}
                          {missionVocabChecked.length} Target Words/Expressions
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={handleCompleteMission}
                        className={`shrink-0 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl text-sm font-bold shadow-sm transition cursor-pointer whitespace-nowrap ${
                          isMissionCompleted
                            ? 'bg-emerald-700 hover:bg-emerald-800 text-white'
                            : 'bg-rose-600 hover:bg-rose-700 text-white'
                        }`}
                      >
                        <Star className="w-4 h-4 fill-amber-300 text-amber-300" />
                        {isMissionCompleted
                          ? 'Update Mission Score & Bonus Points'
                          : 'Complete Mission & Claim Points'}
                      </button>
                    </section>
                  </div>
                )}

                {/* Stage Previous/Next Footer Controls (when in Guided Deck View) */}
                {!showAllStages && (
                  <div className="flex items-center justify-between gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => setMissionStage((prev) => Math.max(1, prev - 1))}
                      disabled={missionStage === 1}
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-[#E5DCCB] bg-white hover:bg-[#EAF5FF] text-sm font-bold text-slate-800 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                    >
                      <ChevronLeft className="w-4 h-4" />
                      Previous Stage
                    </button>

                    <span className="text-xs sm:text-sm font-bold text-slate-500 tabular-nums">
                      Stage {missionStage} of 5 · {MISSION_STAGES[missionStage - 1].title}
                    </span>

                    <button
                      type="button"
                      onClick={() => setMissionStage((prev) => Math.min(5, prev + 1))}
                      disabled={missionStage === 5}
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-sky-700 hover:bg-sky-800 text-white text-sm font-bold disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed shadow-xs"
                    >
                      Next Stage
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
