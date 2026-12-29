import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowDownToLine,
  Check,
  ChevronDown,
  Copy,
  ExternalLink,
  ShieldCheck,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { NOOKLY_RELEASE } from '../config/release';
import { NOOKLY_EASE, Reveal } from './MotionPrimitives';

export function InstallGuideSection() {
  const { content, lang } = useApp();
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [shaCopied, setShaCopied] = useState(false);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
    };
  }, []);

  const handleCopySha = async () => {
    try {
      await navigator.clipboard.writeText(NOOKLY_RELEASE.sha256);
    } catch {
      // fallback if clipboard API unavailable
    }
    setShaCopied(true);
    if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
    copyTimerRef.current = window.setTimeout(() => setShaCopied(false), 2400);
  };

  return (
    <section id="instal" className="scroll-mt-24 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-2xl">
          <p className="text-xs font-medium text-[var(--accent)]">{content.install.eyebrow}</p>
          <h2 className="mt-2 text-[28px] font-semibold leading-[1.18] tracking-[-0.02em] text-[var(--text-primary)] sm:text-[36px]">
            {content.install.title}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[var(--text-secondary)]">
            {content.install.subtitle}
          </p>
        </Reveal>

        {/* 3 Clear Steps */}
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {content.install.steps.map((step, idx) => (
            <Reveal key={step.number} delay={idx * 0.05}>
              <div className="theme-surface flex h-full flex-col justify-between rounded-[24px] border border-[var(--hairline)] bg-[var(--surface)] p-6">
                <div>
                  <span className="tnum font-mono-nookly inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--accent-container)] text-sm font-medium text-[var(--on-accent-container)]">
                    {step.number}
                  </span>
                  <h3 className="mt-4 text-lg font-semibold text-[var(--text-primary)]">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {step.body}
                  </p>
                </div>
                <p className="mt-5 border-t border-[var(--hairline)] pt-3 text-xs text-[var(--text-muted)]">
                  {step.tip}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Direct Download + SHA-256 Integrity Box & FAQ */}
        <div className="mt-6 grid gap-4 lg:grid-cols-12">
          {/* Direct Download Card */}
          <Reveal delay={0.06} className="lg:col-span-5">
            <div className="theme-surface flex h-full flex-col justify-between rounded-[26px] border border-[var(--hairline)] bg-[var(--surface)] p-6">
              <div>
                <div className="flex items-center gap-3">
                  <img
                    src="./nookly-icon.png"
                    alt="Nookly"
                    width={44}
                    height={44}
                    className="h-11 w-11 rounded-xl object-cover"
                  />
                  <div>
                    <h3 className="text-base font-semibold text-[var(--text-primary)]">
                      {content.install.downloadBox.title}
                    </h3>
                    <p className="tnum text-xs text-[var(--text-muted)]">
                      {NOOKLY_RELEASE.version} · {NOOKLY_RELEASE.apkSizeLabel[lang]} ·{' '}
                      {NOOKLY_RELEASE.minAndroid}
                    </p>
                  </div>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {content.install.downloadBox.subtitle}
                </p>

                <a
                  href={NOOKLY_RELEASE.apkDownloadUrl}
                  download={NOOKLY_RELEASE.apkFileName}
                  className="nookly-press nookly-hover-accent mt-5 flex min-h-[50px] w-full items-center justify-center gap-2 rounded-2xl px-5 py-3 text-sm font-medium"
                  style={{
                    backgroundColor: 'var(--accent)',
                    color: 'var(--on-accent)',
                  }}
                >
                  <ArrowDownToLine className="h-[18px] w-[18px]" strokeWidth={1.9} />
                  <span>{content.install.downloadBox.cta}</span>
                </a>

                <a
                  href={NOOKLY_RELEASE.apkRepoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="nookly-press mt-2.5 flex items-center justify-center gap-1.5 rounded-xl py-2 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                >
                  <span>{content.install.downloadBox.repoLink}</span>
                  <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.7} />
                </a>
              </div>

              {/* SHA-256 verification strip */}
              <div className="mt-5 rounded-2xl bg-[var(--bg)] p-3.5 theme-surface">
                <div className="flex items-center justify-between gap-2">
                  <span className="flex items-center gap-1.5 text-[11px] font-medium text-[var(--text-secondary)]">
                    <ShieldCheck className="h-3.5 w-3.5 text-[var(--positive)]" strokeWidth={1.8} />
                    <span>{content.install.downloadBox.shaLabel}</span>
                  </span>
                  <button
                    type="button"
                    onClick={handleCopySha}
                    className="nookly-press inline-flex cursor-pointer items-center gap-1 rounded-lg bg-[var(--surface)] px-2 py-1 text-[11px] font-medium text-[var(--text-primary)] border border-[var(--hairline)]"
                  >
                    <AnimatePresence mode="wait" initial={false}>
                      {shaCopied ? (
                        <motion.span
                          key="copied"
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.9 }}
                          transition={{ duration: 0.14 }}
                          className="inline-flex items-center gap-1 text-[var(--positive)]"
                        >
                          <Check className="h-3 w-3" strokeWidth={2.3} />
                          <span>{content.install.downloadBox.copiedSha}</span>
                        </motion.span>
                      ) : (
                        <motion.span
                          key="copy"
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.9 }}
                          transition={{ duration: 0.14 }}
                          className="inline-flex items-center gap-1"
                        >
                          <Copy className="h-3 w-3" strokeWidth={1.7} />
                          <span>{content.install.downloadBox.copySha}</span>
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </button>
                </div>
                <p className="font-mono-nookly mt-2 break-all text-[11px] leading-relaxed text-[var(--text-muted)]">
                  {NOOKLY_RELEASE.sha256}
                </p>
              </div>
            </div>
          </Reveal>

          {/* Collapsible Install FAQ Accordion */}
          <Reveal delay={0.1} className="lg:col-span-7">
            <div className="theme-surface h-full rounded-[26px] border border-[var(--hairline)] bg-[var(--surface)] p-6">
              <h3 className="text-base font-semibold text-[var(--text-primary)]">
                {content.install.faqTitle}
              </h3>

              <div className="mt-4 divide-y divide-[var(--hairline)]">
                {content.install.faqs.map((faq, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div key={faq.q} className="py-3 first:pt-1 last:pb-0">
                      <button
                        type="button"
                        onClick={() => setOpenFaq(isOpen ? null : idx)}
                        aria-expanded={isOpen}
                        className="nookly-press flex w-full cursor-pointer items-center justify-between gap-4 py-1.5 text-left"
                      >
                        <span className="text-sm font-medium text-[var(--text-primary)] sm:text-[15px]">
                          {faq.q}
                        </span>
                        <motion.span
                          animate={{ rotate: isOpen ? 180 : 0 }}
                          transition={{ duration: 0.2, ease: NOOKLY_EASE }}
                          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[var(--bg)] text-[var(--text-secondary)]"
                        >
                          <ChevronDown className="h-4 w-4" strokeWidth={1.8} />
                        </motion.span>
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            key="answer"
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.22, ease: NOOKLY_EASE }}
                            className="overflow-hidden"
                          >
                            <p className="pt-2 pb-2 pr-8 text-sm leading-relaxed text-[var(--text-secondary)]">
                              {faq.a}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
