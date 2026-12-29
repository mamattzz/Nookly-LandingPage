import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowDownToLine } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { NOOKLY_RELEASE } from '../config/release';
import { NOOKLY_EASE } from './MotionPrimitives';

/**
 * Thumb-friendly translucent download bar on mobile viewports once the hero CTA scrolls past.
 */
export function MobileStickyDownloadBar() {
  const { content } = useApp();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setVisible(y > 460);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 24 }}
          transition={{ duration: 0.22, ease: NOOKLY_EASE }}
          className="fixed right-3 bottom-3 left-3 z-30 md:hidden"
        >
          <div className="nookly-chrome-surface flex items-center justify-between gap-3 rounded-2xl border border-[var(--hairline-strong)] px-3.5 py-2.5 shadow-[0_12px_32px_rgba(0,0,0,0.16)]">
            <div className="flex min-w-0 items-center gap-2.5">
              <img
                src="./nookly-icon.png"
                alt="Nookly"
                width={32}
                height={32}
                className="h-8 w-8 shrink-0 rounded-lg"
              />
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-[var(--text-primary)]">Nookly</p>
                <p className="tnum truncate text-[11px] text-[var(--text-muted)]">
                  {content.stickyBar.sub}
                </p>
              </div>
            </div>

            <a
              href={NOOKLY_RELEASE.apkDownloadUrl}
              download={NOOKLY_RELEASE.apkFileName}
              className="nookly-press inline-flex shrink-0 items-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-medium"
              style={{
                backgroundColor: 'var(--accent)',
                color: 'var(--on-accent)',
              }}
            >
              <ArrowDownToLine className="h-3.5 w-3.5" strokeWidth={2} />
              <span>{content.stickyBar.cta}</span>
            </a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
