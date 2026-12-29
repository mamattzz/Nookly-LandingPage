import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, Menu, Moon, Palette, Sun, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { PALETTE_LIST } from '../theme/palettes';
import { NOOKLY_EASE, SPRING_CRISP } from './MotionPrimitives';

export function Header() {
  const { palette, setPalette, mode, toggleMode, lang, setLang, content } = useApp();
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const popoverRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleOutside(e: PointerEvent) {
      if (popoverRef.current && !popoverRef.current.contains(e.target as Node)) {
        setPaletteOpen(false);
      }
    }
    function handleEsc(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setPaletteOpen(false);
        setMobileMenuOpen(false);
      }
    }
    document.addEventListener('pointerdown', handleOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('pointerdown', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, []);

  const navLinks = [
    { href: '#fitur', label: content.nav.features },
    { href: '#privasi', label: content.nav.privacy },
    { href: '#instal', label: content.nav.install },
    { href: '#dukung', label: content.nav.support },
  ];

  return (
    <header className="sticky top-0 z-40 nookly-chrome border-b border-[var(--hairline)] theme-surface">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <a
          href="#"
          className="nookly-press flex items-center gap-2.5 rounded-xl py-1 pr-2 text-[var(--text-primary)]"
        >
          <img
            src="./nookly-icon.png"
            alt="Nookly"
            width={32}
            height={32}
            className="h-8 w-8 rounded-[9px] object-cover"
          />
          <span className="text-[17px] font-semibold tracking-[-0.015em]">Nookly</span>
        </a>

        {/* Desktop nav links */}
        <nav aria-label="Main navigation" className="hidden items-center gap-1 md:flex">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="nookly-press nookly-hover-surface rounded-lg px-3 py-2 text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Quiet controls cluster: ID/EN pill, Palette popover, Dark/Light toggle */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          {/* Shared-element ID / EN switcher */}
          <div
            role="group"
            aria-label="Language switcher"
            className="relative flex items-center rounded-full bg-[var(--raised)] p-0.5 theme-surface"
          >
            {(['id', 'en'] as const).map((code) => {
              const active = lang === code;
              return (
                <button
                  key={code}
                  type="button"
                  onClick={() => setLang(code)}
                  aria-pressed={active}
                  className="nookly-press relative z-10 min-w-[36px] cursor-pointer rounded-full px-2.5 py-1 text-xs font-medium transition-colors"
                  style={{
                    color: active ? 'var(--text-primary)' : 'var(--text-muted)',
                  }}
                >
                  {active && (
                    <motion.span
                      layoutId="header-lang-pill"
                      transition={SPRING_CRISP}
                      className="absolute inset-0 -z-10 rounded-full bg-[var(--surface)] shadow-[0_1px_2px_rgba(0,0,0,0.06)]"
                    />
                  )}
                  {code.toUpperCase()}
                </button>
              );
            })}
          </div>

          {/* Palette Popover Trigger */}
          <div ref={popoverRef} className="relative">
            <button
              type="button"
              onClick={() => setPaletteOpen((v) => !v)}
              aria-expanded={paletteOpen}
              aria-label={content.nav.paletteLabel}
              className="nookly-press nookly-hover-surface flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[var(--raised)] text-[var(--text-primary)] theme-surface"
            >
              <Palette className="h-[17px] w-[17px]" strokeWidth={1.6} />
            </button>

            <AnimatePresence>
              {paletteOpen && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.94, y: -4 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: -4 }}
                  transition={{ duration: 0.18, ease: NOOKLY_EASE }}
                  style={{ transformOrigin: 'top right' }}
                  className="absolute right-0 mt-2 w-60 rounded-2xl border border-[var(--hairline-strong)] bg-[var(--surface)] p-3 shadow-[0_12px_32px_rgba(0,0,0,0.12)]"
                >
                  <p className="mb-2 px-1 text-xs font-medium text-[var(--text-muted)]">
                    {content.nav.paletteLabel}
                  </p>
                  <div className="space-y-1">
                    {PALETTE_LIST.map((p) => {
                      const active = palette === p.id;
                      const previewTokens = p[mode];
                      return (
                        <button
                          key={p.id}
                          type="button"
                          onClick={() => {
                            setPalette(p.id);
                            setPaletteOpen(false);
                          }}
                          className="nookly-press flex w-full cursor-pointer items-center justify-between rounded-xl px-2.5 py-2 text-left transition-colors"
                          style={{
                            backgroundColor: active ? 'var(--raised)' : 'transparent',
                          }}
                        >
                          <span className="flex items-center gap-2.5">
                            <span
                              className="flex h-5 w-5 items-center justify-center rounded-full border border-[var(--hairline-strong)]"
                              style={{ backgroundColor: previewTokens.swatch }}
                            >
                              {active && (
                                <Check
                                  className="h-3 w-3"
                                  strokeWidth={2.5}
                                  style={{ color: previewTokens.onAccent }}
                                />
                              )}
                            </span>
                            <span>
                              <span className="block text-sm font-medium text-[var(--text-primary)]">
                                {p.name[lang]}
                              </span>
                              <span className="block text-[11px] text-[var(--text-muted)]">
                                {p.vibe[lang]}
                              </span>
                            </span>
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Light / Dark Toggle */}
          <button
            type="button"
            onClick={toggleMode}
            aria-label={mode === 'light' ? content.nav.modeToDark : content.nav.modeToLight}
            className="nookly-press nookly-hover-surface flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[var(--raised)] text-[var(--text-primary)] theme-surface"
          >
            <AnimatePresence mode="wait" initial={false}>
              {mode === 'light' ? (
                <motion.span
                  key="sun"
                  initial={{ opacity: 0, rotate: -35, scale: 0.9 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, rotate: 35, scale: 0.9 }}
                  transition={{ duration: 0.18, ease: NOOKLY_EASE }}
                  className="flex"
                >
                  <Moon className="h-[17px] w-[17px]" strokeWidth={1.6} />
                </motion.span>
              ) : (
                <motion.span
                  key="moon"
                  initial={{ opacity: 0, rotate: 35, scale: 0.9 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, rotate: -35, scale: 0.9 }}
                  transition={{ duration: 0.18, ease: NOOKLY_EASE }}
                  className="flex"
                >
                  <Sun className="h-[17px] w-[17px]" strokeWidth={1.6} />
                </motion.span>
              )}
            </AnimatePresence>
          </button>

          {/* Mobile menu button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? content.nav.menuClose : content.nav.menuOpen}
            className="nookly-press flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[var(--raised)] text-[var(--text-primary)] md:hidden theme-surface"
          >
            {mobileMenuOpen ? (
              <X className="h-[17px] w-[17px]" strokeWidth={1.7} />
            ) : (
              <Menu className="h-[17px] w-[17px]" strokeWidth={1.7} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile collapsible menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: NOOKLY_EASE }}
            className="border-t border-[var(--hairline)] bg-[var(--surface)] px-4 py-3 md:hidden"
          >
            <div className="flex flex-col gap-1">
              {navLinks.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="nookly-press rounded-xl px-3 py-2.5 text-sm font-medium text-[var(--text-primary)]"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
