import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Ban, EyeOff, KeyRound, Lock, ShieldCheck, WifiOff } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { NOOKLY_EASE, Reveal, SPRING_CRISP } from './MotionPrimitives';

const CARD_ICONS = [WifiOff, Lock, KeyRound, EyeOff];

export function PrivacySection() {
  const { content } = useApp();
  const [viewMode, setViewMode] = useState<'simple' | 'tech'>('simple');

  return (
    <section id="privasi" className="scroll-mt-24 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header + Shared-element Simple/Technical Switcher */}
        <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[var(--positive)]">{content.privacy.eyebrow}</p>
            <h2 className="mt-2 text-[28px] font-semibold leading-[1.18] tracking-[-0.02em] text-[var(--text-primary)] sm:text-[36px]">
              {content.privacy.title}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[var(--text-secondary)]">
              {content.privacy.subtitle}
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Privacy explanation level"
            className="relative inline-flex self-start rounded-full bg-[var(--raised)] p-1 theme-surface md:self-end"
          >
            {(
              [
                { id: 'simple', label: content.privacy.modeSimple },
                { id: 'tech', label: content.privacy.modeTech },
              ] as const
            ).map((tab) => {
              const active = viewMode === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setViewMode(tab.id)}
                  className="nookly-press relative z-10 cursor-pointer rounded-full px-4 py-2 text-xs font-medium transition-colors sm:text-sm"
                  style={{
                    color: active ? 'var(--text-primary)' : 'var(--text-muted)',
                  }}
                >
                  {active && (
                    <motion.span
                      layoutId="privacy-mode-pill"
                      transition={SPRING_CRISP}
                      className="absolute inset-0 -z-10 rounded-full bg-[var(--surface)] shadow-[0_1px_3px_rgba(0,0,0,0.08)]"
                    />
                  )}
                  {tab.label}
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Lead Analogy + Android Permission X-Ray Panel */}
        <Reveal delay={0.05} className="mt-8 grid gap-4 lg:grid-cols-12">
          {/* Analogy / Architecture summary */}
          <div className="theme-surface flex flex-col justify-between rounded-[26px] border border-[var(--hairline)] bg-[var(--surface)] p-6 lg:col-span-5">
            <div>
              <span
                className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium"
                style={{
                  backgroundColor: 'var(--positive-container)',
                  color: 'var(--on-positive-container)',
                }}
              >
                <ShieldCheck className="h-3.5 w-3.5" strokeWidth={1.9} />
                <span>{viewMode === 'simple' ? content.privacy.modeSimple : content.privacy.modeTech}</span>
              </span>

              <AnimatePresence mode="wait" initial={false}>
                <motion.p
                  key={viewMode}
                  initial={{ opacity: 0, y: 6, filter: 'blur(2px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  exit={{ opacity: 0, y: -4, filter: 'blur(2px)' }}
                  transition={{ duration: 0.2, ease: NOOKLY_EASE }}
                  className="mt-5 text-lg font-medium leading-relaxed text-[var(--text-primary)] sm:text-[19px]"
                >
                  {viewMode === 'simple' ? content.privacy.simpleLead : content.privacy.techLead}
                </motion.p>
              </AnimatePresence>
            </div>

            <div className="mt-6 flex items-center gap-2 border-t border-[var(--hairline)] pt-4 text-xs text-[var(--text-muted)]">
              <WifiOff className="h-4 w-4 text-[var(--positive)]" strokeWidth={1.7} />
              <span className="font-mono-nookly">android.permission.INTERNET = 0</span>
            </div>
          </div>

          {/* Android Manifest Permissions X-Ray */}
          <div className="theme-surface rounded-[26px] border border-[var(--hairline)] bg-[var(--surface)] p-6 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="text-base font-semibold text-[var(--text-primary)]">
                  {content.privacy.manifestTitle}
                </h3>
                <p className="text-xs text-[var(--text-muted)]">
                  {content.privacy.manifestSubtitle}
                </p>
              </div>
              <span className="font-mono-nookly rounded-lg bg-[var(--raised)] px-2.5 py-1 text-[11px] text-[var(--text-secondary)]">
                AndroidManifest.xml
              </span>
            </div>

            <div className="mt-4 divide-y divide-[var(--hairline)] rounded-2xl bg-[var(--bg)] px-4 theme-surface">
              {content.privacy.permissions.map((perm) => (
                <div
                  key={perm.name}
                  className="flex items-center justify-between gap-3 py-3 text-sm"
                >
                  <div className="min-w-0">
                    <p className="font-medium text-[var(--text-primary)]">
                      {viewMode === 'simple' ? perm.simpleLabel : perm.name}
                    </p>
                    <p className="font-mono-nookly text-[11px] text-[var(--text-muted)]">
                      {viewMode === 'simple' ? perm.name : perm.simpleLabel}
                    </p>
                  </div>
                  <span
                    className="inline-flex shrink-0 items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium"
                    style={{
                      backgroundColor: 'var(--positive-container)',
                      color: 'var(--on-positive-container)',
                    }}
                  >
                    <Ban className="h-3 w-3" strokeWidth={2} />
                    <span>{perm.status}</span>
                  </span>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        {/* 4 Privacy Cards that smoothly morph between ELI5 and Technical Proof */}
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {content.privacy.cards.map((card, idx) => {
            const Icon = CARD_ICONS[idx] ?? ShieldCheck;
            return (
              <Reveal key={card.id} delay={idx * 0.045}>
                <div className="theme-surface h-full rounded-[24px] border border-[var(--hairline)] bg-[var(--surface)] p-6">
                  <div className="flex items-center justify-between gap-2">
                    <span className="tnum text-xs font-medium text-[var(--text-muted)]">
                      {card.badge}
                    </span>
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--raised)] text-[var(--text-primary)] theme-surface">
                      <Icon className="h-4 w-4" strokeWidth={1.65} />
                    </span>
                  </div>

                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={`${card.id}-${viewMode}`}
                      initial={{ opacity: 0, y: 6, filter: 'blur(2px)' }}
                      animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                      exit={{ opacity: 0, y: -4, filter: 'blur(2px)' }}
                      transition={{ duration: 0.2, ease: NOOKLY_EASE }}
                      className="mt-4"
                    >
                      <h3 className="text-[17px] font-semibold leading-snug text-[var(--text-primary)]">
                        {viewMode === 'simple' ? card.simpleTitle : card.techTitle}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                        {viewMode === 'simple' ? card.simpleBody : card.techBody}
                      </p>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
