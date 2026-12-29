export type PaletteId =
  | 'warm-sand'
  | 'calm-sage'
  | 'blush-pink'
  | 'sky-mist'
  | 'butter-cream';

export type ThemeMode = 'light' | 'dark';

export interface PhaseToken {
  container: string;
  content: string;
  border: string;
}

export interface PaletteTokens {
  bg: string;
  surface: string;
  raised: string;
  textPrimary: string;
  textSecondary: string;
  textMuted: string;
  hairline: string;
  hairlineStrong: string;
  accent: string;
  onAccent: string;
  accentContainer: string;
  onAccentContainer: string;
  positive: string;
  positiveContainer: string;
  onPositiveContainer: string;
  warningContainer: string;
  onWarningContainer: string;
  swatch: string;
  phases: {
    menstrual: PhaseToken;
    follicular: PhaseToken;
    ovulation: PhaseToken;
    luteal: PhaseToken;
  };
}

export interface PaletteMeta {
  id: PaletteId;
  name: {
    id: string;
    en: string;
  };
  vibe: {
    id: string;
    en: string;
  };
  light: PaletteTokens;
  dark: PaletteTokens;
}

const DARK_PHASES_WARM = {
  menstrual: {
    container: '#3A2421',
    content: '#F0B9B2',
    border: 'rgba(240, 185, 178, 0.18)',
  },
  follicular: {
    container: '#213429',
    content: '#B4DEC5',
    border: 'rgba(180, 222, 197, 0.18)',
  },
  ovulation: {
    container: '#382D1D',
    content: '#ECCD98',
    border: 'rgba(236, 205, 152, 0.18)',
  },
  luteal: {
    container: '#2C2722',
    content: '#DCCAB7',
    border: 'rgba(220, 202, 183, 0.18)',
  },
};

export const NOOKLY_PALETTES: Record<PaletteId, PaletteMeta> = {
  'warm-sand': {
    id: 'warm-sand',
    name: { id: 'Warm Sand', en: 'Warm Sand' },
    vibe: { id: 'Linen hangat & tenang', en: 'Warm linen & calm' },
    light: {
      bg: '#F7F4EE',
      surface: '#FDFBF7',
      raised: '#E9E1D5',
      textPrimary: '#1F1B16',
      textSecondary: '#5E554A',
      textMuted: '#6B6257',
      hairline: 'rgba(31, 27, 22, 0.08)',
      hairlineStrong: 'rgba(31, 27, 22, 0.16)',
      accent: '#8F4834',
      onAccent: '#FDFBF7',
      accentContainer: '#F2DDD5',
      onAccentContainer: '#6E301F',
      positive: '#1F6B43',
      positiveContainer: '#E0EFE6',
      onPositiveContainer: '#195736',
      warningContainer: '#F6EAD7',
      onWarningContainer: '#66400C',
      swatch: '#8F4834',
      phases: {
        menstrual: {
          container: '#F5E3DF',
          content: '#7D2E25',
          border: 'rgba(125, 46, 37, 0.16)',
        },
        follicular: {
          container: '#E6EFE5',
          content: '#28593C',
          border: 'rgba(40, 89, 60, 0.16)',
        },
        ovulation: {
          container: '#F6EBD5',
          content: '#734B13',
          border: 'rgba(115, 75, 19, 0.16)',
        },
        luteal: {
          container: '#EEE7DD',
          content: '#564438',
          border: 'rgba(86, 68, 56, 0.16)',
        },
      },
    },
    // Exact MidnightDarkColors from NooklyColors.kt
    dark: {
      bg: '#161513',
      surface: '#1E1C19',
      raised: '#292622',
      textPrimary: '#EFE9DE',
      textSecondary: '#B5AEA3',
      textMuted: '#989186',
      hairline: 'rgba(239, 233, 222, 0.08)',
      hairlineStrong: 'rgba(239, 233, 222, 0.16)',
      accent: '#D4A373',
      onAccent: '#161513',
      accentContainer: '#3B2D20',
      onAccentContainer: '#F2D4B3',
      positive: '#6CCF9A',
      positiveContainer: '#1E3327',
      onPositiveContainer: '#BCE8CF',
      warningContainer: '#382B19',
      onWarningContainer: '#F3D9AA',
      swatch: '#D4A373',
      phases: DARK_PHASES_WARM,
    },
  },
  'calm-sage': {
    id: 'calm-sage',
    name: { id: 'Calm Sage', en: 'Calm Sage' },
    vibe: { id: 'Botani teduh & adem', en: 'Botanical & serene' },
    light: {
      bg: '#EAF0EA',
      surface: '#FAFDF9',
      raised: '#D9E4DC',
      textPrimary: '#1A241E',
      textSecondary: '#435349',
      textMuted: '#56665C',
      hairline: 'rgba(26, 36, 30, 0.08)',
      hairlineStrong: 'rgba(26, 36, 30, 0.15)',
      accent: '#2F6348',
      onAccent: '#FAFDF9',
      accentContainer: '#D9EAE0',
      onAccentContainer: '#1E4A34',
      positive: '#1F6440',
      positiveContainer: '#D9EAE0',
      onPositiveContainer: '#195234',
      warningContainer: '#F2E7D4',
      onWarningContainer: '#613D0B',
      swatch: '#2F6348',
      phases: {
        menstrual: {
          container: '#F2E1DD',
          content: '#7A2D24',
          border: 'rgba(122, 45, 36, 0.15)',
        },
        follicular: {
          container: '#DAEBE0',
          content: '#21593C',
          border: 'rgba(33, 89, 60, 0.15)',
        },
        ovulation: {
          container: '#F1E6D0',
          content: '#704810',
          border: 'rgba(112, 72, 16, 0.15)',
        },
        luteal: {
          container: '#E0EAE8',
          content: '#2B4D4B',
          border: 'rgba(43, 77, 75, 0.15)',
        },
      },
    },
    dark: {
      bg: '#131815',
      surface: '#1A211D',
      raised: '#242E28',
      textPrimary: '#E5EFE8',
      textSecondary: '#A8B8AE',
      textMuted: '#899B90',
      hairline: 'rgba(229, 239, 232, 0.08)',
      hairlineStrong: 'rgba(229, 239, 232, 0.16)',
      accent: '#86C5A2',
      onAccent: '#111F17',
      accentContainer: '#1F3528',
      onAccentContainer: '#C5E9D4',
      positive: '#7CD3A2',
      positiveContainer: '#1D3326',
      onPositiveContainer: '#C1EAD3',
      warningContainer: '#342B1A',
      onWarningContainer: '#F0D7A6',
      swatch: '#86C5A2',
      phases: {
        ...DARK_PHASES_WARM,
        luteal: {
          container: '#1F2F2E',
          content: '#B5D8D5',
          border: 'rgba(181, 216, 213, 0.18)',
        },
      },
    },
  },
  'blush-pink': {
    id: 'blush-pink',
    name: { id: 'Blush Pink', en: 'Blush Pink' },
    vibe: { id: 'Mawar lembut & ramah', en: 'Soft rose & gentle' },
    light: {
      bg: '#FBF2F4',
      surface: '#FFFDFD',
      raised: '#F3E2E6',
      textPrimary: '#2B1A1F',
      textSecondary: '#5D424A',
      textMuted: '#6F535C',
      hairline: 'rgba(43, 26, 31, 0.08)',
      hairlineStrong: 'rgba(43, 26, 31, 0.15)',
      accent: '#A84863',
      onAccent: '#FFFDFD',
      accentContainer: '#F5D9E1',
      onAccentContainer: '#6B263B',
      positive: '#226B48',
      positiveContainer: '#E0F0E8',
      onPositiveContainer: '#195437',
      warningContainer: '#F8ECD8',
      onWarningContainer: '#653E0B',
      swatch: '#C86B82',
      phases: {
        menstrual: {
          container: '#F6D9E0',
          content: '#7B2439',
          border: 'rgba(123, 36, 57, 0.15)',
        },
        follicular: {
          container: '#E4F0E7',
          content: '#265A3D',
          border: 'rgba(38, 90, 61, 0.15)',
        },
        ovulation: {
          container: '#F8EBD5',
          content: '#754A11',
          border: 'rgba(117, 74, 17, 0.15)',
        },
        luteal: {
          container: '#F2E2E7',
          content: '#5D3A46',
          border: 'rgba(93, 58, 70, 0.15)',
        },
      },
    },
    dark: {
      bg: '#1A1416',
      surface: '#231B1E',
      raised: '#2F2428',
      textPrimary: '#F5E9EC',
      textSecondary: '#C2AEB4',
      textMuted: '#A18B92',
      hairline: 'rgba(245, 233, 236, 0.08)',
      hairlineStrong: 'rgba(245, 233, 236, 0.16)',
      accent: '#E298AC',
      onAccent: '#241016',
      accentContainer: '#3D222B',
      onAccentContainer: '#F8D4DE',
      positive: '#7AD0A3',
      positiveContainer: '#1F3329',
      onPositiveContainer: '#C2EAD5',
      warningContainer: '#3A2C1B',
      onWarningContainer: '#F5D9A8',
      swatch: '#E298AC',
      phases: {
        ...DARK_PHASES_WARM,
        luteal: {
          container: '#33232A',
          content: '#E3C2CD',
          border: 'rgba(227, 194, 205, 0.18)',
        },
      },
    },
  },
  'sky-mist': {
    id: 'sky-mist',
    name: { id: 'Sky Mist', en: 'Sky Mist' },
    vibe: { id: 'Kabut pagi & jernih', en: 'Morning mist & clear' },
    light: {
      bg: '#EFF6FA',
      surface: '#FCFEFF',
      raised: '#DFECF4',
      textPrimary: '#172530',
      textSecondary: '#415566',
      textMuted: '#516678',
      hairline: 'rgba(23, 37, 48, 0.08)',
      hairlineStrong: 'rgba(23, 37, 48, 0.15)',
      accent: '#3B7096',
      onAccent: '#FCFEFF',
      accentContainer: '#D4E8F5',
      onAccentContainer: '#1E4B6B',
      positive: '#1F6A4A',
      positiveContainer: '#DCEFE6',
      onPositiveContainer: '#175239',
      warningContainer: '#F4EAD8',
      onWarningContainer: '#613E0C',
      swatch: '#4A82A8',
      phases: {
        menstrual: {
          container: '#F5DFE2',
          content: '#7C2733',
          border: 'rgba(124, 39, 51, 0.15)',
        },
        follicular: {
          container: '#DDF0E7',
          content: '#20583F',
          border: 'rgba(32, 88, 63, 0.15)',
        },
        ovulation: {
          container: '#F5EAD4',
          content: '#714912',
          border: 'rgba(113, 73, 18, 0.15)',
        },
        luteal: {
          container: '#DCEBF4',
          content: '#264D69',
          border: 'rgba(38, 77, 105, 0.15)',
        },
      },
    },
    dark: {
      bg: '#13181D',
      surface: '#1A2128',
      raised: '#242E38',
      textPrimary: '#E6EFF5',
      textSecondary: '#A8B8C6',
      textMuted: '#899BAA',
      hairline: 'rgba(230, 239, 245, 0.08)',
      hairlineStrong: 'rgba(230, 239, 245, 0.16)',
      accent: '#86B8DC',
      onAccent: '#101D28',
      accentContainer: '#1E3140',
      onAccentContainer: '#CBE3F4',
      positive: '#76CEA5',
      positiveContainer: '#1B332A',
      onPositiveContainer: '#BFEAD7',
      warningContainer: '#352B1B',
      onWarningContainer: '#F2D8A7',
      swatch: '#86B8DC',
      phases: {
        ...DARK_PHASES_WARM,
        luteal: {
          container: '#1E2E3B',
          content: '#BBD6EB',
          border: 'rgba(187, 214, 235, 0.18)',
        },
      },
    },
  },
  'butter-cream': {
    id: 'butter-cream',
    name: { id: 'Butter Cream', en: 'Butter Cream' },
    vibe: { id: 'Madu lembut & hangat', en: 'Soft honey & cozy' },
    light: {
      bg: '#FCF8E8',
      surface: '#FFFEF9',
      raised: '#F4ECCB',
      textPrimary: '#282112',
      textSecondary: '#594C32',
      textMuted: '#695C3F',
      hairline: 'rgba(40, 33, 18, 0.08)',
      hairlineStrong: 'rgba(40, 33, 18, 0.15)',
      accent: '#8F6212',
      onAccent: '#FFFEF9',
      accentContainer: '#F5E5B8',
      onAccentContainer: '#5E3F0A',
      positive: '#256B40',
      positiveContainer: '#E2F0E4',
      onPositiveContainer: '#1A5430',
      warningContainer: '#F8E8CB',
      onWarningContainer: '#663D09',
      swatch: '#B88428',
      phases: {
        menstrual: {
          container: '#F7E2DF',
          content: '#7D2B24',
          border: 'rgba(125, 43, 36, 0.15)',
        },
        follicular: {
          container: '#E5F0E2',
          content: '#275A37',
          border: 'rgba(39, 90, 55, 0.15)',
        },
        ovulation: {
          container: '#F7E9C4',
          content: '#6B470C',
          border: 'rgba(107, 71, 12, 0.15)',
        },
        luteal: {
          container: '#F3EBD3',
          content: '#584826',
          border: 'rgba(88, 72, 38, 0.15)',
        },
      },
    },
    dark: {
      bg: '#181611',
      surface: '#211E17',
      raised: '#2C281E',
      textPrimary: '#F3EDE0',
      textSecondary: '#BEB49E',
      textMuted: '#9E947E',
      hairline: 'rgba(243, 237, 224, 0.08)',
      hairlineStrong: 'rgba(243, 237, 224, 0.16)',
      accent: '#E0B96B',
      onAccent: '#211909',
      accentContainer: '#3B3019',
      onAccentContainer: '#F6E2B3',
      positive: '#7AD09B',
      positiveContainer: '#1E3326',
      onPositiveContainer: '#C4EBD2',
      warningContainer: '#3B2D17',
      onWarningContainer: '#F5DBA8',
      swatch: '#E0B96B',
      phases: DARK_PHASES_WARM,
    },
  },
};

export const PALETTE_LIST: PaletteMeta[] = [
  NOOKLY_PALETTES['warm-sand'],
  NOOKLY_PALETTES['calm-sage'],
  NOOKLY_PALETTES['blush-pink'],
  NOOKLY_PALETTES['sky-mist'],
  NOOKLY_PALETTES['butter-cream'],
];
