import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { NOOKLY_PALETTES, type PaletteId, type PaletteTokens, type ThemeMode } from '../theme/palettes';
import { SITE_CONTENT, type Lang, type SiteContent } from '../i18n/content';

interface AppContextValue {
  palette: PaletteId;
  setPalette: (palette: PaletteId) => void;
  mode: ThemeMode;
  setMode: (mode: ThemeMode) => void;
  toggleMode: () => void;
  tokens: PaletteTokens;
  lang: Lang;
  setLang: (lang: Lang) => void;
  content: SiteContent;
}

const VALID_PALETTES: PaletteId[] = [
  'warm-sand',
  'calm-sage',
  'blush-pink',
  'sky-mist',
  'butter-cream',
];

function getInitialPalette(): PaletteId {
  try {
    const saved = localStorage.getItem('nookly-palette') as PaletteId | null;
    if (saved && VALID_PALETTES.includes(saved)) return saved;
  } catch {
    // ignore storage access errors
  }
  return 'warm-sand';
}

function getInitialMode(): ThemeMode {
  try {
    const saved = localStorage.getItem('nookly-mode');
    if (saved === 'dark' || saved === 'light') return saved;
    if (window.matchMedia?.('(prefers-color-scheme: dark)').matches) return 'dark';
  } catch {
    // ignore
  }
  return 'light';
}

function getInitialLang(): Lang {
  try {
    const saved = localStorage.getItem('nookly-lang');
    if (saved === 'id' || saved === 'en') return saved;
  } catch {
    // ignore
  }
  return 'id';
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [palette, setPaletteState] = useState<PaletteId>(getInitialPalette);
  const [mode, setModeState] = useState<ThemeMode>(getInitialMode);
  const [lang, setLangState] = useState<Lang>(getInitialLang);

  const tokens = useMemo(
    () => NOOKLY_PALETTES[palette][mode],
    [palette, mode],
  );

  const setPalette = (next: PaletteId) => {
    setPaletteState(next);
    try {
      localStorage.setItem('nookly-palette', next);
    } catch {
      // ignore
    }
  };

  const setMode = (next: ThemeMode) => {
    setModeState(next);
    try {
      localStorage.setItem('nookly-mode', next);
    } catch {
      // ignore
    }
  };

  const toggleMode = () => setMode(mode === 'light' ? 'dark' : 'light');

  const setLang = (next: Lang) => {
    setLangState(next);
    try {
      localStorage.setItem('nookly-lang', next);
    } catch {
      // ignore
    }
  };

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('data-palette', palette);
    root.setAttribute('data-mode', mode);
    root.setAttribute('lang', lang);

    const vars: Record<string, string> = {
      '--bg': tokens.bg,
      '--surface': tokens.surface,
      '--raised': tokens.raised,
      '--text-primary': tokens.textPrimary,
      '--text-secondary': tokens.textSecondary,
      '--text-muted': tokens.textMuted,
      '--hairline': tokens.hairline,
      '--hairline-strong': tokens.hairlineStrong,
      '--accent': tokens.accent,
      '--on-accent': tokens.onAccent,
      '--accent-container': tokens.accentContainer,
      '--on-accent-container': tokens.onAccentContainer,
      '--positive': tokens.positive,
      '--positive-container': tokens.positiveContainer,
      '--on-positive-container': tokens.onPositiveContainer,
      '--warning-container': tokens.warningContainer,
      '--on-warning-container': tokens.onWarningContainer,
      '--phase-menstrual-bg': tokens.phases.menstrual.container,
      '--phase-menstrual-fg': tokens.phases.menstrual.content,
      '--phase-follicular-bg': tokens.phases.follicular.container,
      '--phase-follicular-fg': tokens.phases.follicular.content,
      '--phase-ovulation-bg': tokens.phases.ovulation.container,
      '--phase-ovulation-fg': tokens.phases.ovulation.content,
      '--phase-luteal-bg': tokens.phases.luteal.container,
      '--phase-luteal-fg': tokens.phases.luteal.content,
    };

    for (const [k, v] of Object.entries(vars)) {
      root.style.setProperty(k, v);
    }

    const themeMeta = document.querySelector('meta[name="theme-color"]');
    if (themeMeta) {
      themeMeta.setAttribute('content', tokens.bg);
    }

    document.title =
      lang === 'id'
        ? 'Nookly — Pelacak Siklus Menstruasi 100% Offline & Privat'
        : 'Nookly — 100% Offline & Private Cycle Tracker for Android';
  }, [palette, mode, lang, tokens]);

  const value = useMemo<AppContextValue>(
    () => ({
      palette,
      setPalette,
      mode,
      setMode,
      toggleMode,
      tokens,
      lang,
      setLang,
      content: SITE_CONTENT[lang],
    }),
    [palette, mode, tokens, lang],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
