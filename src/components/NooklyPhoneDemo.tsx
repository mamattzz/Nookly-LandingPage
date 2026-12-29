import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, type PanInfo } from 'motion/react';
import {
  Calendar,
  Check,
  Droplets,
  Lock,
  Moon,
  PauseCircle,
  Settings,
  SlidersHorizontal,
  Sparkles,
  Sprout,
  Sun,
  TrendingUp,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import type { PetKey, PhaseKey } from '../i18n/content';
import { MochiSvg, type MochiMood } from './MochiSvg';
import { NOOKLY_EASE, SPRING_CRISP, SPRING_PILL, SPRING_SHEET } from './MotionPrimitives';

type PhoneTab = 'today' | 'calendar' | 'insights' | 'settings';

const PHASE_KEYS: PhaseKey[] = ['menstrual', 'follicular', 'ovulation', 'luteal'];
const PET_KEYS: PetKey[] = ['owl', 'capybara', 'cat', 'dog'];

const PHASE_ICONS: Record<PhaseKey, typeof Droplets> = {
  menstrual: Droplets,
  follicular: Sprout,
  ovulation: Sun,
  luteal: Moon,
};

const CYCLE_HISTORY = [
  { id: 'Jul', en: 'Jul', days: 28 },
  { id: 'Agu', en: 'Aug', days: 29 },
  { id: 'Sep', en: 'Sep', days: 27 },
  { id: 'Okt', en: 'Oct', days: 30 },
  { id: 'Nov', en: 'Nov', days: 28 },
];

const WEEKDAYS = {
  id: ['S', 'S', 'R', 'K', 'J', 'S', 'M'],
  en: ['M', 'T', 'W', 'T', 'F', 'S', 'S'],
} as const;

export function NooklyPhoneDemo() {
  const { content, tokens, lang } = useApp();
  const [activeTab, setActiveTab] = useState<PhoneTab>('today');
  const [activePhase, setActivePhase] = useState<PhaseKey>('luteal');
  const [activePet, setActivePet] = useState<PetKey>('owl');
  const [isHappy, setIsHappy] = useState(false);
  const [whisper, setWhisper] = useState<string | null>(null);
  const [tapCount, setTapCount] = useState(0);

  // Quick Check-in sheet state
  const [sheetOpen, setSheetOpen] = useState(false);
  const [selectedFlow, setSelectedFlow] = useState(1); // Flek / Bercak
  const [selectedCramp, setSelectedCramp] = useState(2);
  const [selectedMood, setSelectedMood] = useState(0);
  const [hasSavedToday, setHasSavedToday] = useState(false);
  const [toastVisible, setToastVisible] = useState(false);

  const whisperTimerRef = useRef<number | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (whisperTimerRef.current) window.clearTimeout(whisperTimerRef.current);
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    };
  }, []);

  const phaseData = content.phone.phases[activePhase];
  const phaseColors = tokens.phases[activePhase];
  const PhaseIcon = PHASE_ICONS[activePhase];
  const currentMochiMood: MochiMood = isHappy ? 'happy' : phaseData.mochiMood;

  const handlePetTap = () => {
    const pool = content.phone.petWhispers[activePet];
    const nextWhisper = pool[tapCount % pool.length];
    setTapCount((c) => c + 1);
    setIsHappy(true);
    setWhisper(nextWhisper);

    if (whisperTimerRef.current) window.clearTimeout(whisperTimerRef.current);
    whisperTimerRef.current = window.setTimeout(() => {
      setIsHappy(false);
      setWhisper(null);
    }, 2200);
  };

  const handleCyclePet = () => {
    const nextIdx = (PET_KEYS.indexOf(activePet) + 1) % PET_KEYS.length;
    setActivePet(PET_KEYS[nextIdx]);
    setIsHappy(true);
    if (whisperTimerRef.current) window.clearTimeout(whisperTimerRef.current);
    whisperTimerRef.current = window.setTimeout(() => setIsHappy(false), 1200);
  };

  const handleSaveCheckIn = () => {
    setHasSavedToday(true);
    setSheetOpen(false);
    setToastVisible(true);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToastVisible(false), 2600);
  };

  const handleSheetDragEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (info.offset.y > 75 || info.velocity.y > 320) {
      setSheetOpen(false);
    }
  };

  return (
    <div className="mx-auto w-full max-w-[356px]">
      {/* Phase quick selector pills directly above the phone */}
      <div className="mb-3 flex flex-wrap items-center justify-center gap-1.5">
        {PHASE_KEYS.map((key) => {
          const isCurrent = activePhase === key;
          const pTokens = tokens.phases[key];
          return (
            <button
              key={key}
              type="button"
              onClick={() => {
                setActiveTab('today');
                setActivePhase(key);
              }}
              className="nookly-press relative cursor-pointer rounded-full px-3 py-1.5 text-xs font-medium transition-colors"
              style={{
                backgroundColor: isCurrent ? pTokens.container : 'var(--surface)',
                color: isCurrent ? pTokens.content : 'var(--text-secondary)',
                border: `1px solid ${isCurrent ? pTokens.border : 'var(--hairline)'}`,
              }}
            >
              {content.phone.phases[key].pill}
            </button>
          );
        })}
      </div>

      {/* Tactile Phone Shell */}
      <div
        className="theme-surface relative overflow-hidden rounded-[34px] border border-[var(--hairline-strong)] bg-[var(--bg)] shadow-[0_24px_60px_rgba(0,0,0,0.12)]"
        style={{ height: 590 }}
      >
        {/* Minimal status bar */}
        <div className="flex items-center justify-between px-6 pt-3.5 pb-1 text-[11px] font-medium text-[var(--text-muted)] tnum">
          <span>09:41</span>
          <span className="h-1.5 w-12 rounded-full bg-[var(--hairline-strong)]" />
          <span className="flex items-center gap-1">
            <Lock className="h-2.5 w-2.5" strokeWidth={2} />
            <span>0G</span>
          </span>
        </div>

        {/* Active screen area */}
        <div className="no-scrollbar relative h-[476px] overflow-y-auto px-4 pt-2 pb-20">
          <AnimatePresence mode="popLayout" initial={false}>
            {activeTab === 'today' && (
              <motion.div
                key="tab-today"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2, ease: NOOKLY_EASE }}
                className="space-y-3"
              >
                {/* Header */}
                <div className="flex items-end justify-between px-0.5">
                  <div>
                    <h3 className="text-[20px] font-semibold leading-tight tracking-[-0.015em] text-[var(--text-primary)]">
                      {content.phone.todayTitle}
                    </h3>
                    <p className="text-xs text-[var(--text-muted)]">{content.phone.todayDate}</p>
                  </div>
                  <button
                    type="button"
                    onClick={handleCyclePet}
                    className="nookly-press flex cursor-pointer items-center gap-1 rounded-full bg-[var(--raised)] px-2.5 py-1 text-[11px] font-medium text-[var(--text-secondary)]"
                  >
                    <span>{content.phone.petNames[activePet]}</span>
                    <span aria-hidden="true">·</span>
                    <span>{content.phone.switchPet}</span>
                  </button>
                </div>

                {/* Main Phase Card (no nested borders — pure tonal surface elevation) */}
                <div className="theme-surface rounded-[22px] bg-[var(--surface)] p-4">
                  <div className="flex items-center justify-between gap-2">
                    <motion.span
                      layout
                      transition={SPRING_CRISP}
                      className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium"
                      style={{
                        backgroundColor: phaseColors.container,
                        color: phaseColors.content,
                      }}
                    >
                      <PhaseIcon className="h-3.5 w-3.5" strokeWidth={1.7} />
                      <span>{phaseData.pill}</span>
                      <span className="opacity-60">·</span>
                      <span className="tnum">{phaseData.dayLabel}</span>
                    </motion.span>
                    <span className="inline-flex items-center gap-1 text-[11px] text-[var(--text-muted)]">
                      <PauseCircle className="h-3.5 w-3.5" strokeWidth={1.6} />
                      <span>{content.phone.pauseLabel}</span>
                    </span>
                  </div>

                  {/* Phase headline + Mochi companion */}
                  <div className="mt-4 flex items-end justify-between gap-2">
                    <div className="min-w-0 flex-1">
                      <AnimatePresence mode="wait" initial={false}>
                        <motion.div
                          key={`${activePhase}-${content.phone.todayTitle}`}
                          initial={{ opacity: 0, y: 6, filter: 'blur(2px)' }}
                          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                          exit={{ opacity: 0, y: -4, filter: 'blur(2px)' }}
                          transition={{ duration: 0.2, ease: NOOKLY_EASE }}
                        >
                          <p className="text-xs text-[var(--text-secondary)]">{phaseData.sublabel}</p>
                          <p className="tnum mt-1 text-[24px] font-semibold leading-tight tracking-[-0.02em] text-[var(--text-primary)]">
                            {phaseData.headline}
                          </p>
                          <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                            {phaseData.rangeNote}
                          </p>
                        </motion.div>
                      </AnimatePresence>
                    </div>

                    {/* Interactive tappable Mochi companion */}
                    <div className="relative shrink-0">
                      <AnimatePresence>
                        {whisper && (
                          <motion.div
                            initial={{ opacity: 0, y: 4, scale: 0.92 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: -4, scale: 0.94 }}
                            transition={{ duration: 0.18, ease: NOOKLY_EASE }}
                            style={{ transformOrigin: 'bottom center' }}
                            className="pointer-events-none absolute -top-9 right-0 z-10 whitespace-nowrap rounded-full bg-[var(--raised)] px-2.5 py-1 text-[11px] font-medium text-[var(--text-primary)] shadow-sm"
                          >
                            {whisper}
                          </motion.div>
                        )}
                      </AnimatePresence>
                      <button
                        type="button"
                        onClick={handlePetTap}
                        aria-label={content.phone.petTapHint}
                        title={content.phone.petTapHint}
                        className="nookly-press group flex cursor-pointer flex-col items-center rounded-2xl p-1"
                      >
                        <MochiSvg pet={activePet} mood={currentMochiMood} size={64} />
                        <span className="mt-0.5 text-[10px] text-[var(--text-muted)]">
                          {content.phone.petTapHint}
                        </span>
                      </button>
                    </div>
                  </div>

                  <p className="mt-3 border-t border-[var(--hairline)] pt-2.5 text-xs text-[var(--text-muted)] tnum">
                    {content.phone.cycleUsual}
                  </p>
                </div>

                {/* Primary Check-in button */}
                <button
                  type="button"
                  onClick={() => setSheetOpen(true)}
                  className="nookly-press nookly-hover-accent flex w-full cursor-pointer items-center justify-center gap-2 rounded-2xl px-4 py-3 text-sm font-medium"
                  style={{
                    backgroundColor: 'var(--accent)',
                    color: 'var(--on-accent)',
                  }}
                >
                  <SlidersHorizontal className="h-4 w-4" strokeWidth={1.7} />
                  <span>
                    {hasSavedToday ? content.phone.loggedButton : content.phone.logButton}
                  </span>
                </button>

                {/* Saved summary pill when user tried the check-in */}
                <AnimatePresence>
                  {hasSavedToday && (
                    <motion.div
                      initial={{ opacity: 0, y: 6, scale: 0.96 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.2, ease: NOOKLY_EASE }}
                      className="theme-surface rounded-2xl bg-[var(--surface)] px-3.5 py-2.5"
                    >
                      <p className="text-[11px] text-[var(--text-muted)]">
                        {content.phone.checkIn.title}
                      </p>
                      <p className="tnum mt-0.5 text-xs font-medium text-[var(--text-primary)]">
                        {content.phone.checkIn.flows[selectedFlow]} ·{' '}
                        {content.phone.checkIn.crampLabel} {selectedCramp}/5 ·{' '}
                        {content.phone.checkIn.moods[selectedMood]}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Rhythm guidance card */}
                <div className="theme-surface rounded-[20px] bg-[var(--surface)] p-3.5">
                  <div className="flex items-center gap-1.5 text-xs font-medium text-[var(--text-primary)]">
                    <Sparkles className="h-3.5 w-3.5 text-[var(--accent)]" strokeWidth={1.6} />
                    <span>{phaseData.rhythmTitle}</span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {phaseData.rhythmBody}
                  </p>
                </div>

                {/* Quiet local encryption caption */}
                <div className="flex items-center gap-1.5 px-1 text-[11px] text-[var(--text-muted)]">
                  <Lock className="h-3 w-3" strokeWidth={1.7} />
                  <span>{content.phone.localBadge}</span>
                </div>
              </motion.div>
            )}

            {activeTab === 'calendar' && (
              <motion.div
                key="tab-calendar"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2, ease: NOOKLY_EASE }}
                className="space-y-3"
              >
                <div className="px-0.5">
                  <h3 className="text-[20px] font-semibold tracking-[-0.015em] text-[var(--text-primary)]">
                    {content.phone.calendarPreview.month}
                  </h3>
                  <p className="text-xs text-[var(--text-muted)]">
                    {content.phone.calendarPreview.shapeNote}
                  </p>
                </div>

                <div className="theme-surface rounded-[22px] bg-[var(--surface)] p-3.5">
                  <div className="grid grid-cols-7 gap-1 text-center text-[10px] font-medium text-[var(--text-muted)]">
                    {WEEKDAYS[lang].map((d, idx) => (
                      <span key={idx} className="py-1">
                        {d}
                      </span>
                    ))}
                  </div>
                  <div className="mt-1 grid grid-cols-7 gap-1">
                    {Array.from({ length: 28 }, (_, i) => {
                      const day = i + 1;
                      let pKey: PhaseKey = 'luteal';
                      let marker = '·';
                      if (day <= 5) {
                        pKey = 'menstrual';
                        marker = '●';
                      } else if (day <= 12) {
                        pKey = 'follicular';
                        marker = '◆';
                      } else if (day <= 16) {
                        pKey = 'ovulation';
                        marker = '★';
                      } else {
                        pKey = 'luteal';
                        marker = '◐';
                      }
                      const pTok = tokens.phases[pKey];
                      const isToday = day === 25;
                      return (
                        <div
                          key={day}
                          className="flex flex-col items-center justify-center rounded-xl py-1.5 tnum"
                          style={{
                            backgroundColor: pTok.container,
                            color: pTok.content,
                            boxShadow: isToday ? `inset 0 0 0 1.5px ${pTok.content}` : undefined,
                          }}
                        >
                          <span className="text-[11px] font-medium">{day}</span>
                          <span className="text-[7px] leading-none opacity-80" aria-hidden="true">
                            {marker}
                          </span>
                        </div>
                      );
                    })}
                  </div>

                  {/* Color + Shape Legend */}
                  <div className="mt-3 grid grid-cols-2 gap-1.5 border-t border-[var(--hairline)] pt-2.5 text-[11px]">
                    {(
                      [
                        ['menstrual', '●'],
                        ['follicular', '◆'],
                        ['ovulation', '★'],
                        ['luteal', '◐'],
                      ] as const
                    ).map(([k, sym]) => (
                      <span key={k} className="flex items-center gap-1.5 text-[var(--text-secondary)]">
                        <span
                          className="flex h-4 w-4 items-center justify-center rounded-md text-[8px]"
                          style={{
                            backgroundColor: tokens.phases[k].container,
                            color: tokens.phases[k].content,
                          }}
                        >
                          {sym}
                        </span>
                        <span>{content.phone.calendarPreview.legend[k]}</span>
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'insights' && (
              <motion.div
                key="tab-insights"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2, ease: NOOKLY_EASE }}
                className="space-y-3"
              >
                <h3 className="px-0.5 text-[20px] font-semibold tracking-[-0.015em] text-[var(--text-primary)]">
                  {content.phone.insightsPreview.title}
                </h3>

                <div className="grid grid-cols-2 gap-2.5">
                  <div className="theme-surface rounded-2xl bg-[var(--surface)] p-3.5">
                    <p className="text-[11px] text-[var(--text-muted)]">
                      {content.phone.insightsPreview.averageLabel}
                    </p>
                    <p className="tnum mt-1 text-lg font-semibold text-[var(--text-primary)]">
                      {content.phone.insightsPreview.averageValue}
                    </p>
                  </div>
                  <div className="theme-surface rounded-2xl bg-[var(--surface)] p-3.5">
                    <p className="text-[11px] text-[var(--text-muted)]">
                      {content.phone.insightsPreview.periodLabel}
                    </p>
                    <p className="tnum mt-1 text-lg font-semibold text-[var(--text-primary)]">
                      {content.phone.insightsPreview.periodValue}
                    </p>
                  </div>
                </div>

                {/* Single clean cycle bar chart */}
                <div className="theme-surface rounded-[22px] bg-[var(--surface)] p-4">
                  <p className="text-xs font-medium text-[var(--text-secondary)]">
                    {content.phone.insightsPreview.chartTitle}
                  </p>
                  <div className="mt-4 flex items-end justify-between gap-2.5" style={{ height: 112 }}>
                    {CYCLE_HISTORY.map((item, idx) => {
                      const heightPct = Math.round(((item.days - 20) / 14) * 100);
                      const isLatest = idx === CYCLE_HISTORY.length - 1;
                      const monthLabel = item[lang];
                      return (
                        <div key={item.en} className="flex flex-1 flex-col items-center gap-1.5">
                          <span className="tnum text-[10px] font-medium text-[var(--text-muted)]">
                            {item.days}
                          </span>
                          <div className="flex h-20 w-full items-end">
                            <motion.div
                              initial={{ scaleY: 0.2, opacity: 0.4 }}
                              animate={{ scaleY: 1, opacity: 1 }}
                              transition={{ duration: 0.36, delay: idx * 0.04, ease: NOOKLY_EASE }}
                              style={{
                                height: `${heightPct}%`,
                                transformOrigin: 'bottom',
                                backgroundColor: isLatest ? 'var(--accent)' : 'var(--raised)',
                              }}
                              className="w-full rounded-t-lg"
                            />
                          </div>
                          <span className="text-[10px] text-[var(--text-muted)]">{monthLabel}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="theme-surface rounded-2xl bg-[var(--surface)] p-3.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {content.phone.insightsPreview.pdfNote}
                </div>
              </motion.div>
            )}

            {activeTab === 'settings' && (
              <motion.div
                key="tab-settings"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2, ease: NOOKLY_EASE }}
                className="space-y-3"
              >
                <h3 className="px-0.5 text-[20px] font-semibold tracking-[-0.015em] text-[var(--text-primary)]">
                  {content.phone.settingsPreview.title}
                </h3>

                <div className="theme-surface divide-y divide-[var(--hairline)] rounded-[22px] bg-[var(--surface)]">
                  {content.phone.settingsPreview.items.map((item) => (
                    <div
                      key={item.title}
                      className="flex items-center justify-between gap-3 px-4 py-3.5"
                    >
                      <div>
                        <p className="text-sm font-medium text-[var(--text-primary)]">{item.title}</p>
                        <p className="mt-0.5 text-xs text-[var(--text-muted)]">{item.desc}</p>
                      </div>
                      <span
                        className="shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-medium"
                        style={{
                          backgroundColor: 'var(--positive-container)',
                          color: 'var(--on-positive-container)',
                        }}
                      >
                        {item.status}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="flex items-center gap-1.5 px-1 text-[11px] text-[var(--text-muted)]">
                  <Lock className="h-3 w-3" strokeWidth={1.7} />
                  <span>{content.phone.localBadge}</span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Floating Toast inside phone */}
        <AnimatePresence>
          {toastVisible && (
            <motion.div
              initial={{ opacity: 0, y: 12, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.96 }}
              transition={{ duration: 0.2, ease: NOOKLY_EASE }}
              className="pointer-events-none absolute right-4 bottom-20 left-4 z-20 flex items-center justify-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-medium shadow-md"
              style={{
                backgroundColor: 'var(--positive-container)',
                color: 'var(--on-positive-container)',
              }}
            >
              <Check className="h-3.5 w-3.5" strokeWidth={2.2} />
              <span>{content.phone.checkIn.savedToast}</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Signature Nookly Floating Pill Bottom Nav */}
        <div className="pointer-events-none absolute right-3 bottom-3 left-3 z-10">
          <div className="pointer-events-auto nookly-chrome-surface flex items-center justify-between rounded-full border border-[var(--hairline)] p-1.5 shadow-[0_8px_24px_rgba(0,0,0,0.08)]">
            {(
              [
                { id: 'today', label: content.phone.tabs.today, Icon: Sun },
                { id: 'calendar', label: content.phone.tabs.calendar, Icon: Calendar },
                { id: 'insights', label: content.phone.tabs.insights, Icon: TrendingUp },
                { id: 'settings', label: content.phone.tabs.settings, Icon: Settings },
              ] as const
            ).map(({ id, label, Icon }) => {
              const active = activeTab === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setActiveTab(id)}
                  className="nookly-press relative z-10 flex flex-1 cursor-pointer flex-col items-center gap-0.5 rounded-full py-1.5 text-[10px] font-medium transition-colors"
                  style={{
                    color: active ? 'var(--on-accent-container)' : 'var(--text-muted)',
                  }}
                >
                  {active && (
                    <motion.span
                      layoutId="phone-floating-nav-pill"
                      transition={SPRING_PILL}
                      className="absolute inset-0 -z-10 rounded-full"
                      style={{ backgroundColor: 'var(--accent-container)' }}
                    />
                  )}
                  <Icon className="h-4 w-4" strokeWidth={active ? 1.9 : 1.5} />
                  <span>{label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Quick Check-in Bottom Sheet (drag down to dismiss!) */}
        <AnimatePresence>
          {sheetOpen && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                onClick={() => setSheetOpen(false)}
                className="absolute inset-0 z-30 bg-black/35"
              />
              <motion.div
                initial={{ y: '100%' }}
                animate={{ y: 0 }}
                exit={{ y: '100%' }}
                transition={SPRING_SHEET}
                drag="y"
                dragConstraints={{ top: 0, bottom: 0 }}
                dragElastic={{ top: 0.08, bottom: 0.45 }}
                onDragEnd={handleSheetDragEnd}
                className="absolute right-0 bottom-0 left-0 z-40 rounded-t-[28px] bg-[var(--surface)] px-4 pt-2.5 pb-5 shadow-[0_-12px_36px_rgba(0,0,0,0.18)]"
              >
                <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-[var(--hairline-strong)]" />
                <div className="flex items-start justify-between">
                  <div>
                    <h4 className="text-base font-semibold text-[var(--text-primary)]">
                      {content.phone.checkIn.title}
                    </h4>
                    <p className="text-[11px] text-[var(--text-muted)]">
                      {content.phone.checkIn.subtitle}
                    </p>
                  </div>
                  <span className="text-[10px] text-[var(--text-muted)]">
                    {content.phone.checkIn.dragHint}
                  </span>
                </div>

                {/* Flow */}
                <div className="mt-3.5">
                  <p className="mb-1.5 text-xs font-medium text-[var(--text-secondary)]">
                    {content.phone.checkIn.flowLabel}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {content.phone.checkIn.flows.map((flow, idx) => {
                      const active = selectedFlow === idx;
                      return (
                        <button
                          key={flow}
                          type="button"
                          onClick={() => setSelectedFlow(idx)}
                          className="nookly-press cursor-pointer rounded-xl px-2.5 py-1.5 text-xs font-medium"
                          style={{
                            backgroundColor: active
                              ? tokens.phases.menstrual.container
                              : 'var(--bg)',
                            color: active
                              ? tokens.phases.menstrual.content
                              : 'var(--text-secondary)',
                            border: `1px solid ${active ? tokens.phases.menstrual.border : 'var(--hairline)'}`,
                          }}
                        >
                          {flow}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Cramp 0-5 */}
                <div className="mt-3.5">
                  <p className="mb-1.5 text-xs font-medium text-[var(--text-secondary)]">
                    {content.phone.checkIn.crampLabel}
                  </p>
                  <div className="grid grid-cols-6 gap-1.5">
                    {content.phone.checkIn.crampLevels.map((lvl, idx) => {
                      const active = selectedCramp === idx;
                      return (
                        <button
                          key={lvl}
                          type="button"
                          onClick={() => setSelectedCramp(idx)}
                          className="nookly-press tnum cursor-pointer rounded-xl py-1.5 text-xs font-medium"
                          style={{
                            backgroundColor: active ? 'var(--accent-container)' : 'var(--bg)',
                            color: active ? 'var(--on-accent-container)' : 'var(--text-secondary)',
                          }}
                        >
                          {lvl}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Mood */}
                <div className="mt-3.5">
                  <p className="mb-1.5 text-xs font-medium text-[var(--text-secondary)]">
                    {content.phone.checkIn.moodLabel}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {content.phone.checkIn.moods.map((m, idx) => {
                      const active = selectedMood === idx;
                      return (
                        <button
                          key={m}
                          type="button"
                          onClick={() => setSelectedMood(idx)}
                          className="nookly-press cursor-pointer rounded-xl px-2.5 py-1.5 text-xs font-medium"
                          style={{
                            backgroundColor: active
                              ? tokens.phases.ovulation.container
                              : 'var(--bg)',
                            color: active
                              ? tokens.phases.ovulation.content
                              : 'var(--text-secondary)',
                            border: `1px solid ${active ? tokens.phases.ovulation.border : 'var(--hairline)'}`,
                          }}
                        >
                          {m}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleSaveCheckIn}
                  className="nookly-press mt-4 w-full cursor-pointer rounded-2xl py-2.5 text-sm font-medium"
                  style={{
                    backgroundColor: 'var(--accent)',
                    color: 'var(--on-accent)',
                  }}
                >
                  {content.phone.checkIn.save}
                </button>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
