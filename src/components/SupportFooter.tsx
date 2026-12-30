import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Bell, Check, Coffee, Copy, ExternalLink, Mail } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { NOOKLY_RELEASE } from '../config/release';
import { Reveal } from './MotionPrimitives';

export function SupportFooter() {
  const { content } = useApp();
  const [emailCopied, setEmailCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(NOOKLY_RELEASE.supportEmail);
    } catch {
      // ignore clipboard fallback
    }
    setEmailCopied(true);
    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setEmailCopied(false), 2400);
  };

  return (
    <footer id="dukung" className="scroll-mt-24 pt-12 pb-28 sm:pt-16 sm:pb-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="theme-surface rounded-[28px] border border-[var(--hairline)] bg-[var(--surface)] p-6 sm:p-10">
            <div className="grid items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <p className="text-xs font-medium text-[var(--accent)]">
                  {content.support.eyebrow}
                </p>
                <h2 className="mt-2 text-[26px] font-semibold leading-[1.2] tracking-[-0.02em] text-[var(--text-primary)] sm:text-[32px]">
                  {content.support.title}
                </h2>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                  {content.support.body}
                </p>
              </div>

              <div className="flex flex-col gap-3 lg:col-span-5">
                {/* Trakteer Support CTA */}
                <a
                  href={NOOKLY_RELEASE.trakteerUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="nookly-press nookly-hover-accent flex min-h-[52px] items-center justify-center gap-2.5 rounded-2xl px-6 py-3.5 text-[15px] font-medium"
                  style={{
                    backgroundColor: 'var(--accent)',
                    color: 'var(--on-accent)',
                  }}
                >
                  <Coffee className="h-[18px] w-[18px]" strokeWidth={1.8} />
                  <span>{content.support.trakteerCta}</span>
                  <ExternalLink className="h-4 w-4 opacity-80" strokeWidth={1.8} />
                </a>

                {/* WhatsApp Update Channel CTA */}
                <a
                  href={NOOKLY_RELEASE.whatsappChannelUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="nookly-press nookly-hover-surface flex min-h-[48px] items-center justify-center gap-2 rounded-2xl border border-[var(--hairline-strong)] bg-[var(--bg)] px-5 py-3 text-sm font-medium text-[var(--text-primary)] theme-surface"
                >
                  <Bell className="h-4 w-4 text-[var(--positive)]" strokeWidth={1.8} />
                  <span>{content.support.whatsappCta}</span>
                  <ExternalLink className="h-3.5 w-3.5 text-[var(--text-muted)]" strokeWidth={1.8} />
                </a>

                {/* Email Mailto + 1-tap Copy */}
                <div className="flex flex-col gap-2 sm:flex-row">
                  <a
                    href={`mailto:${NOOKLY_RELEASE.supportEmail}`}
                    className="nookly-press nookly-hover-surface flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-2xl border border-[var(--hairline-strong)] bg-[var(--bg)] px-4 py-3 text-sm font-medium text-[var(--text-primary)] theme-surface"
                  >
                    <Mail className="h-4 w-4 text-[var(--text-secondary)]" strokeWidth={1.7} />
                    <span>{content.support.emailCta}</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="nookly-press nookly-hover-surface inline-flex min-h-[48px] cursor-pointer items-center justify-center gap-1.5 rounded-2xl border border-[var(--hairline)] bg-[var(--bg)] px-4 py-3 text-sm font-medium text-[var(--text-secondary)] theme-surface"
                  >
                    <AnimatePresence mode="wait" initial={false}>
                      {emailCopied ? (
                        <motion.span
                          key="copied"
                          initial={{ opacity: 0, scale: 0.92 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.92 }}
                          transition={{ duration: 0.14 }}
                          className="inline-flex items-center gap-1.5 text-[var(--positive)]"
                        >
                          <Check className="h-4 w-4" strokeWidth={2.2} />
                          <span>{content.support.copiedEmail}</span>
                        </motion.span>
                      ) : (
                        <motion.span
                          key="copy"
                          initial={{ opacity: 0, scale: 0.92 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.92 }}
                          transition={{ duration: 0.14 }}
                          className="inline-flex items-center gap-1.5"
                        >
                          <Copy className="h-4 w-4" strokeWidth={1.7} />
                          <span>{content.support.copyEmail}</span>
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </button>
                </div>

                <p className="font-mono-nookly text-center text-xs text-[var(--text-muted)] sm:text-left">
                  {NOOKLY_RELEASE.supportEmail}
                </p>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Honest Medical Disclaimer & Quiet Footer */}
        <div className="mt-8 border-t border-[var(--hairline)] pt-6 text-xs leading-relaxed text-[var(--text-muted)]">
          <p className="max-w-3xl">{content.support.disclaimer}</p>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
            <span className="flex items-center gap-2 font-medium text-[var(--text-secondary)]">
              <img
                src="./nookly-icon.png"
                alt=""
                width={18}
                height={18}
                className="h-[18px] w-[18px] rounded-[5px]"
              />
              <span>{content.support.footerNote}</span>
            </span>
            <span className="tnum">
              {NOOKLY_RELEASE.version} · {NOOKLY_RELEASE.minAndroid}
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
