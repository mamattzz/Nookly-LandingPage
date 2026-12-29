import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowDownToLine, Check, ChevronDown, Moon, ShieldCheck, Sun } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { NOOKLY_RELEASE } from '../config/release';
import { PALETTE_LIST } from '../theme/palettes';
import { NooklyPhoneDemo } from './NooklyPhoneDemo';
import { NOOKLY_EASE, SPRING_CRISP } from './MotionPrimitives';

export function HeroSection() {
  const { palette, setPalette, mode, setMode, lang, content } = useApp();
  const reduced = useReducedMotion();
  const [downloaded, setDownloaded] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const handleDownloadClick = () => {
    setDownloaded(true);
    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setDownloaded(false), 3200);
  };

  return (
    <section
      id="hero"
      className="relative overflow-x-clip pt-8 pb-16 sm:pt-12 sm:pb-24 lg:pt-16 lg:pb-28"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left: Copy + Primary Actions + Interactive Theme Vibes Strip */}
        <div className="lg:col-span-6 lg:pr-4">
          {/* Eyebrow */}
          <motion.div
            initial={reduced ? { opacity: 0 } : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.36, delay: 0, ease: NOOKLY_EASE }}
            className="inline-flex items-center gap-2 rounded-full bg-[var(--surface)] px-3.5 py-1.5 text-xs font-medium text-[var(--text-secondary)] border border-[var(--hairline)] theme-surface"
          >
            <ShieldCheck className="h-3.5 w-3.5 text-[var(--positive)]" strokeWidth={1.8} />
            <span className="tnum">{content.hero.eyebrow}</span>
          </motion.div>

          {/* Lead Headline */}
          <motion.h1
            initial={reduced ? { opacity: 0 } : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.48, delay: reduced ? 0 : 0.05, ease: NOOKLY_EASE }}
            className="mt-5 text-[34px] font-semibold leading-[1.12] tracking-[-0.025em] text-[var(--text-primary)] sm:text-[44px] lg:text-[48px]"
          >
            {content.hero.title}
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={reduced ? { opacity: 0 } : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.44, delay: reduced ? 0 : 0.11, ease: NOOKLY_EASE }}
            className="mt-4 max-w-xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-[17px]"
          >
            {content.hero.subtitle}
          </motion.p>

          {/* Primary & Secondary CTAs */}
          <motion.div
            initial={reduced ? { opacity: 0 } : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: reduced ? 0 : 0.16, ease: NOOKLY_EASE }}
            className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <a
              href={NOOKLY_RELEASE.apkDownloadUrl}
              download={NOOKLY_RELEASE.apkFileName}
              onClick={handleDownloadClick}
              className="nookly-press nookly-hover-accent inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-2xl px-6 py-3.5 text-[15px] font-medium shadow-[0_8px_24px_rgba(0,0,0,0.08)]"
              style={{
                backgroundColor: 'var(--accent)',
                color: 'var(--on-accent)',
              }}
            >
              <AnimatePresence mode="wait" initial={false}>
                {downloaded ? (
                  <motion.span
                    key="check"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.16, ease: NOOKLY_EASE }}
                    className="inline-flex items-center gap-2"
                  >
                    <Check className="h-[18px] w-[18px]" strokeWidth={2.2} />
                    <span>{content.hero.downloadingNote}</span>
                  </motion.span>
                ) : (
                  <motion.span
                    key="dl"
                    initial={{ opacity: 0, scale: 0.94 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.94 }}
                    transition={{ duration: 0.16, ease: NOOKLY_EASE }}
                    className="inline-flex items-center gap-2"
                  >
                    <ArrowDownToLine className="h-[18px] w-[18px]" strokeWidth={1.9} />
                    <span>{content.hero.downloadCta}</span>
                    <span className="tnum rounded-lg bg-black/10 px-2 py-0.5 text-xs">
                      {NOOKLY_RELEASE.apkSizeLabel[lang]}
                    </span>
                  </motion.span>
                )}
              </AnimatePresence>
            </a>

            <a
              href="#instal"
              className="nookly-press nookly-hover-surface inline-flex min-h-[52px] items-center justify-center gap-1.5 rounded-2xl border border-[var(--hairline-strong)] bg-[var(--surface)] px-5 py-3.5 text-[15px] font-medium text-[var(--text-primary)] theme-surface"
            >
              <span>{content.hero.secondaryCta}</span>
              <ChevronDown className="h-4 w-4 text-[var(--text-muted)]" strokeWidth={1.7} />
            </a>
          </motion.div>

          {/* Quiet factual metadata */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: reduced ? 0 : 0.2 }}
            className="tnum mt-4 flex flex-col gap-1 text-xs text-[var(--text-muted)] sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-2.5"
          >
            <span>{content.hero.metaAndroid}</span>
            <span className="hidden sm:inline" aria-hidden="true">
              ·
            </span>
            <span>{content.hero.metaOffline}</span>
          </motion.div>

          {/* Interactive Theme Vibes Playground */}
          <motion.div
            initial={reduced ? { opacity: 0 } : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.42, delay: reduced ? 0 : 0.22, ease: NOOKLY_EASE }}
            className="theme-surface mt-8 rounded-[22px] border border-[var(--hairline)] bg-[var(--surface)] p-4"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs font-medium text-[var(--text-secondary)]">
                {content.hero.themePrompt}
              </p>

              {/* Light / Midnight shared-element segmented pill */}
              <div className="relative inline-flex items-center rounded-full bg-[var(--raised)] p-0.5 theme-surface">
                {(
                  [
                    { id: 'light', label: content.hero.modeLight, Icon: Sun },
                    { id: 'dark', label: content.hero.modeDark, Icon: Moon },
                  ] as const
                ).map(({ id, label, Icon }) => {
                  const active = mode === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setMode(id)}
                      className="nookly-press relative z-10 inline-flex cursor-pointer items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors"
                      style={{
                        color: active ? 'var(--text-primary)' : 'var(--text-muted)',
                      }}
                    >
                      {active && (
                        <motion.span
                          layoutId="hero-mode-pill"
                          transition={SPRING_CRISP}
                          className="absolute inset-0 -z-10 rounded-full bg-[var(--surface)] shadow-[0_1px_2px_rgba(0,0,0,0.06)]"
                        />
                      )}
                      <Icon className="h-3 w-3" strokeWidth={1.8} />
                      <span>{label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 5 Official Nookly Palettes */}
            <div className="mt-3 flex flex-wrap items-center gap-2">
              {PALETTE_LIST.map((p) => {
                const active = palette === p.id;
                const pTokens = p[mode];
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setPalette(p.id)}
                    aria-pressed={active}
                    className="nookly-press relative flex cursor-pointer items-center gap-2 rounded-full px-3 py-1.5 text-xs font-medium transition-colors"
                    style={{
                      backgroundColor: active ? 'var(--raised)' : 'var(--bg)',
                      color: active ? 'var(--text-primary)' : 'var(--text-secondary)',
                      border: `1px solid ${active ? 'var(--hairline-strong)' : 'var(--hairline)'}`,
                    }}
                  >
                    <span
                      className="relative flex h-4 w-4 items-center justify-center rounded-full"
                      style={{ backgroundColor: pTokens.swatch }}
                    >
                      {active && (
                        <motion.span
                          layoutId="hero-swatch-check"
                          transition={SPRING_CRISP}
                          className="flex items-center justify-center"
                        >
                          <Check
                            className="h-2.5 w-2.5"
                            strokeWidth={2.8}
                            style={{ color: pTokens.onAccent }}
                          />
                        </motion.span>
                      )}
                    </span>
                    <span>{p.name[lang]}</span>
                  </button>
                );
              })}
            </div>
          </motion.div>
        </div>

        {/* Right: Live Interactive Nookly Phone Preview */}
        <motion.div
          initial={reduced ? { opacity: 0 } : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: reduced ? 0 : 0.14, ease: NOOKLY_EASE }}
          className="lg:col-span-6"
        >
          <NooklyPhoneDemo />
        </motion.div>
      </div>
    </section>
  );
}
