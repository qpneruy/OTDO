/**
 * Pure OTDO Theme Engine (Node-safe ES module, zero top-level DOM access).
 * Provides preset themes, WCAG contrast checking, CSS variable computation,
 * harmonic random theme generation, persistence snapshots, and JSON import/export.
 */

import { THEME_STORAGE_KEY } from './constants.js';

export const THEME_BOOT_KEY = 'ontap_theme_boot_v1';

export const FONT_OPTIONS = {
  jakarta: {
    id: 'jakarta',
    label: 'Plus Jakarta Sans',
    description: 'Hiện đại, sắc nét',
    cssFamily: "'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
  },
  bevietnam: {
    id: 'bevietnam',
    label: 'Be Vietnam Pro',
    description: 'Tối ưu tiếng Việt',
    cssFamily: "'Be Vietnam Pro', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
  },
  merriweather: {
    id: 'merriweather',
    label: 'Merriweather',
    description: 'Chữ có chân, dịu mắt',
    cssFamily: "'Merriweather', Georgia, Cambria, 'Times New Roman', serif"
  },
  system: {
    id: 'system',
    label: 'Hệ thống',
    description: 'Mặc định thiết bị',
    cssFamily: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
  }
};

export const RADIUS_OPTIONS = {
  sharp: { id: 'sharp', label: 'Vuông vức', sm: '3px', md: '6px', lg: '8px' },
  balanced: { id: 'balanced', label: 'Cân bằng', sm: '6px', md: '10px', lg: '14px' },
  rounded: { id: 'rounded', label: 'Bo tròn', sm: '10px', md: '14px', lg: '20px' }
};

export const EFFECT_OPTIONS = {
  none: { id: 'none', label: 'Không hiệu ứng' },
  sakura: { id: 'sakura', label: 'Hoa anh đào rơi' }
};

const COLOR_KEYS = ['primary', 'accent', 'background', 'card', 'foreground', 'border'];

export const PRESET_THEMES = [
  {
    id: 'otdo-teal',
    name: 'OTDO Nguyên bản',
    subtitle: 'Xanh cổ vịt sắc nét, gọn gàng',
    mode: 'light',
    colors: {
      primary: '#0F766E',
      accent: '#C2410C',
      background: '#F1F5F9',
      card: '#FFFFFF',
      foreground: '#0F172A',
      border: '#CBD5E1'
    },
    radius: 'balanced',
    font: 'jakarta',
    effect: 'none',
    builtin: true
  },
  {
    id: 'matcha-paper',
    name: 'Giấy Matcha',
    subtitle: 'Nền giấy ấm dịu mắt, hợp luyện đề lâu',
    mode: 'light',
    colors: {
      primary: '#2F6F4E',
      accent: '#B45309',
      background: '#F4F1E8',
      card: '#FCFBF7',
      foreground: '#1F2A24',
      border: '#D6D1C2'
    },
    radius: 'balanced',
    font: 'bevietnam',
    effect: 'none',
    builtin: true
  },
  {
    id: 'nordic-sky',
    name: 'Bắc Âu Sáng',
    subtitle: 'Tối giản hiện đại, xanh dương thanh thoát',
    mode: 'light',
    colors: {
      primary: '#2563EB',
      accent: '#E11D48',
      background: '#EEF3F9',
      card: '#FFFFFF',
      foreground: '#0F172A',
      border: '#CBD5E1'
    },
    radius: 'rounded',
    font: 'jakarta',
    effect: 'none',
    builtin: true
  },
  {
    id: 'sakura-latte',
    name: 'Hoa Anh Đào',
    subtitle: 'Nhẹ nhàng ấm áp, hồng mận tinh tế',
    mode: 'light',
    colors: {
      primary: '#BE185D',
      accent: '#B45309',
      background: '#FDF2F5',
      card: '#FFFFFF',
      foreground: '#27131D',
      border: '#ECCBD6'
    },
    radius: 'rounded',
    font: 'bevietnam',
    effect: 'sakura',
    builtin: true
  },
  {
    id: 'midnight-slate',
    name: 'Đêm Khuya',
    subtitle: 'Nền tối sâu dịu mắt, điểm nhấn xanh ngọc',
    mode: 'dark',
    colors: {
      primary: '#2DD4BF',
      accent: '#FB923C',
      background: '#0B1120',
      card: '#131C31',
      foreground: '#E2E8F0',
      border: '#26344F'
    },
    radius: 'balanced',
    font: 'jakarta',
    effect: 'none',
    builtin: true
  },
  {
    id: 'tokyo-night',
    name: 'Tokyo Night',
    subtitle: 'Tím xanh hiện đại, lấy cảm hứng từ IDE',
    mode: 'dark',
    colors: {
      primary: '#7AA2F7',
      accent: '#F7768E',
      background: '#1A1B26',
      card: '#24283B',
      foreground: '#C0CAF5',
      border: '#3B4261'
    },
    radius: 'balanced',
    font: 'jakarta',
    effect: 'none',
    builtin: true
  },
  {
    id: 'forest-study',
    name: 'Rừng Đêm',
    subtitle: 'Xanh rêu trầm tĩnh, tập trung cao độ',
    mode: 'dark',
    colors: {
      primary: '#34D399',
      accent: '#FBBF24',
      background: '#0D1714',
      card: '#152420',
      foreground: '#E2F1EC',
      border: '#253F37'
    },
    radius: 'balanced',
    font: 'bevietnam',
    effect: 'none',
    builtin: true
  },
  {
    id: 'espresso-warm',
    name: 'Cà Phê Rang',
    subtitle: 'Nâu trầm ấm áp, hạn chế ánh sáng xanh',
    mode: 'dark',
    colors: {
      primary: '#E5984B',
      accent: '#E07A5F',
      background: '#171311',
      card: '#231D19',
      foreground: '#EFE6DD',
      border: '#3C312B'
    },
    radius: 'sharp',
    font: 'merriweather',
    effect: 'none',
    builtin: true
  },
  {
    id: 'sakura-night',
    name: 'Đêm Anh Đào',
    subtitle: 'Nền tối ánh tím trầm, hoa anh đào dịu mắt',
    mode: 'dark',
    colors: {
      primary: '#F472B6',
      accent: '#FBBF24',
      background: '#140F16',
      card: '#1F1722',
      foreground: '#F5E9F0',
      border: '#3B2A3F'
    },
    radius: 'rounded',
    font: 'bevietnam',
    effect: 'sakura',
    builtin: true
  }
];

const PRESET_ID_SET = new Set(PRESET_THEMES.map((t) => t.id));

/**
 * Normalizes `#RGB` or `#RRGGBB` (with or without `#`) into uppercase `#RRGGBB`.
 * Returns `fallback` when the input is not a valid hex color.
 */
export function normalizeHex(value, fallback = null) {
  if (typeof value !== 'string') return fallback;
  const cleaned = value.trim().replace(/^#/, '');
  if (/^[0-9a-fA-F]{3}$/.test(cleaned)) {
    const expanded = cleaned
      .split('')
      .map((ch) => ch + ch)
      .join('');
    return `#${expanded.toUpperCase()}`;
  }
  if (/^[0-9a-fA-F]{6}$/.test(cleaned)) {
    return `#${cleaned.toUpperCase()}`;
  }
  return fallback;
}

function hexToRgb(hex) {
  const norm = normalizeHex(hex, '#000000');
  return {
    r: parseInt(norm.slice(1, 3), 16),
    g: parseInt(norm.slice(3, 5), 16),
    b: parseInt(norm.slice(5, 7), 16)
  };
}

function rgbToHex(r, g, b) {
  const toByte = (n) => Math.max(0, Math.min(255, Math.round(n))).toString(16).padStart(2, '0').toUpperCase();
  return `#${toByte(r)}${toByte(g)}${toByte(b)}`;
}

function mixHex(hexA, hexB, weightB = 0.5) {
  const w = Math.max(0, Math.min(1, Number(weightB) || 0));
  const a = hexToRgb(hexA);
  const b = hexToRgb(hexB);
  return rgbToHex(
    a.r + (b.r - a.r) * w,
    a.g + (b.g - a.g) * w,
    a.b + (b.b - a.b) * w
  );
}

function hslToHex(h, s, l) {
  const hue = ((h % 360) + 360) % 360;
  const sat = Math.max(0, Math.min(100, s)) / 100;
  const lig = Math.max(0, Math.min(100, l)) / 100;

  const k = (n) => (n + hue / 30) % 12;
  const a = sat * Math.min(lig, 1 - lig);
  const f = (n) => lig - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
  return rgbToHex(f(0) * 255, f(8) * 255, f(4) * 255);
}

function relativeLuminance(hex) {
  const { r, g, b } = hexToRgb(hex);
  const linearize = (channel) => {
    const c = channel / 255;
    return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * linearize(r) + 0.7152 * linearize(g) + 0.0722 * linearize(b);
}

/**
 * Computes exact WCAG 2.1 relative luminance contrast ratio (1..21).
 */
export function getContrastRatio(hex1, hex2) {
  const l1 = relativeLuminance(normalizeHex(hex1, '#000000'));
  const l2 = relativeLuminance(normalizeHex(hex2, '#FFFFFF'));
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

/**
 * Picks `'#FFFFFF'` or `'#0F172A'`, whichever yields higher contrast against `bgHex`.
 */
export function pickReadableOnColor(bgHex) {
  const whiteContrast = getContrastRatio(bgHex, '#FFFFFF');
  const darkContrast = getContrastRatio(bgHex, '#0F172A');
  return whiteContrast >= darkContrast ? '#FFFFFF' : '#0F172A';
}

function ensureContrastOnSurface(candidateHex, surfaceHex, targetHex, minRatio = 4.5) {
  if (getContrastRatio(candidateHex, surfaceHex) >= minRatio) return candidateHex;
  for (let step = 1; step <= 20; step++) {
    const mixed = mixHex(candidateHex, targetHex, step / 20);
    if (getContrastRatio(mixed, surfaceHex) >= minRatio) return mixed;
  }
  return pickReadableOnColor(surfaceHex);
}

/**
 * Evaluates WCAG readability of a theme and returns `{ textOnCard, onPrimary, warnings, ok }`.
 */
export function evaluateThemeContrast(theme) {
  const safe = sanitizeTheme(theme);
  const { foreground, card, background, primary } = safe.colors;
  const textOnCardRaw = getContrastRatio(foreground, card);
  const textOnBgRaw = getContrastRatio(foreground, background);
  const onPrimaryColor = pickReadableOnColor(primary);
  const onPrimaryRaw = getContrastRatio(onPrimaryColor, primary);

  const textOnCard = Number(textOnCardRaw.toFixed(2));
  const textOnBg = Number(textOnBgRaw.toFixed(2));
  const onPrimary = Number(onPrimaryRaw.toFixed(2));
  const warnings = [];

  if (textOnCardRaw < 4.5) {
    warnings.push(`Độ tương phản chữ trên nền thẻ (${textOnCard}:1) thấp hơn chuẩn 4.5:1.`);
  }
  if (textOnBgRaw < 4.5) {
    warnings.push(`Độ tương phản chữ trên nền trang (${textOnBg}:1) thấp hơn chuẩn 4.5:1.`);
  }
  if (onPrimaryRaw < 3.0) {
    warnings.push(`Độ tương phản chữ trên màu chính (${onPrimary}:1) quá thấp (dưới 3.0:1).`);
  } else if (onPrimaryRaw < 4.5) {
    warnings.push(`Độ tương phản chữ trên nút màu chính (${onPrimary}:1) dưới mức khuyến nghị 4.5:1.`);
  }

  return {
    textOnCard,
    onPrimary,
    warnings,
    ok: warnings.length === 0
  };
}

/**
 * Sanitizes an arbitrary theme object against a fallback theme, normalizing mode,
 * all 6 hex colors, radius, font, and identity metadata.
 */
export function sanitizeTheme(raw, fallback) {
  const rawMode = raw?.mode === 'dark' ? 'dark' : raw?.mode === 'light' ? 'light' : null;
  const baseFallback =
    fallback && typeof fallback === 'object' && fallback.colors
      ? fallback
      : rawMode === 'dark'
        ? PRESET_THEMES[4]
        : PRESET_THEMES[0];

  const mode = rawMode || (baseFallback.mode === 'dark' ? 'dark' : 'light');
  const rawId = typeof raw?.id === 'string' ? raw.id.trim() : '';
  const rawName = typeof raw?.name === 'string' ? raw.name.trim() : '';
  const rawSubtitle = typeof raw?.subtitle === 'string' ? raw.subtitle.trim() : '';

  const colors = {};
  for (const key of COLOR_KEYS) {
    colors[key] = normalizeHex(raw?.colors?.[key], baseFallback.colors[key]);
  }

  const radius = RADIUS_OPTIONS[raw?.radius] ? raw.radius : (RADIUS_OPTIONS[baseFallback.radius] ? baseFallback.radius : 'balanced');
  const font = FONT_OPTIONS[raw?.font] ? raw.font : (FONT_OPTIONS[baseFallback.font] ? baseFallback.font : 'jakarta');
  const effect = EFFECT_OPTIONS[raw?.effect] ? raw.effect : (EFFECT_OPTIONS[baseFallback.effect] ? baseFallback.effect : 'none');

  return {
    id: rawId || baseFallback.id || 'custom-theme',
    name: (rawName || baseFallback.name || 'Giao diện tùy chỉnh').slice(0, 60),
    subtitle: (rawSubtitle || (rawName ? '' : baseFallback.subtitle || '')).slice(0, 120),
    mode,
    colors,
    radius,
    font,
    effect,
    builtin: Boolean(raw?.builtin)
  };
}

/**
 * Computes all CSS custom properties for a theme across light and dark modes.
 */
export function computeThemeVariables(theme) {
  const safe = sanitizeTheme(theme);
  const { primary, accent, background, card, foreground, border } = safe.colors;
  const isDark = safe.mode === 'dark';

  const onPrimary = pickReadableOnColor(primary);
  const onAccent = pickReadableOnColor(accent);

  const primaryHover = isDark
    ? mixHex(primary, '#FFFFFF', 0.16)
    : mixHex(primary, '#000000', 0.16);
  const secondary = isDark
    ? mixHex(primary, background, 0.14)
    : mixHex(primary, '#FFFFFF', 0.14);

  const primarySoft = isDark ? mixHex(card, primary, 0.16) : mixHex(card, primary, 0.10);
  const primarySoftBorder = isDark ? mixHex(card, primary, 0.36) : mixHex(card, primary, 0.28);
  const primarySoftText = ensureContrastOnSurface(primary, primarySoft, foreground, 4.5);

  const accentHover = isDark
    ? mixHex(accent, '#FFFFFF', 0.16)
    : mixHex(accent, '#000000', 0.16);
  const accentSoft = isDark ? mixHex(card, accent, 0.16) : mixHex(card, accent, 0.10);
  const accentSoftBorder = isDark ? mixHex(card, accent, 0.36) : mixHex(card, accent, 0.28);
  const accentSoftText = ensureContrastOnSurface(accent, accentSoft, foreground, 4.5);

  const surfaceSubtle = isDark ? mixHex(card, background, 0.45) : mixHex(card, background, 0.55);
  const surfaceElevated = isDark ? mixHex(card, '#FFFFFF', 0.05) : card;
  const muted = isDark ? mixHex(card, foreground, 0.12) : mixHex(background, foreground, 0.07);
  const mutedForeground = ensureContrastOnSurface(
    mixHex(foreground, card, isDark ? 0.24 : 0.22),
    card,
    foreground,
    4.5
  );
  const subtleForeground = ensureContrastOnSurface(
    mixHex(foreground, card, isDark ? 0.40 : 0.38),
    card,
    foreground,
    3.5
  );
  const borderStrong = isDark ? mixHex(border, foreground, 0.24) : mixHex(border, foreground, 0.26);
  const borderSubtle = mixHex(card, border, isDark ? 0.55 : 0.60);
  const ring = isDark ? primary : mixHex(primary, '#FFFFFF', 0.12);
  const shadow = isDark ? 'rgba(0, 0, 0, 0.36)' : 'rgba(15, 23, 42, 0.08)';

  const semantic = isDark
    ? {
        '--color-success': '#34D399',
        '--color-success-bg': mixHex(card, '#10B981', 0.16),
        '--color-success-border': mixHex(card, '#10B981', 0.38),
        '--color-success-text': '#6EE7B7',
        '--color-destructive': '#F87171',
        '--color-destructive-bg': mixHex(card, '#EF4444', 0.16),
        '--color-destructive-border': mixHex(card, '#EF4444', 0.38),
        '--color-destructive-text': '#FCA5A5',
        '--color-warning': '#FBBF24',
        '--color-warning-bg': mixHex(card, '#F59E0B', 0.16),
        '--color-warning-border': mixHex(card, '#F59E0B', 0.38),
        '--color-warning-text': '#FDE68A',
        '--color-info': '#38BDF8',
        '--color-info-bg': mixHex(card, '#0EA5E9', 0.16),
        '--color-info-border': mixHex(card, '#0EA5E9', 0.38),
        '--color-info-text': '#7DD3FC'
      }
    : {
        '--color-success': '#047857',
        '--color-success-bg': '#ECFDF5',
        '--color-success-border': '#6EE7B7',
        '--color-success-text': '#065F46',
        '--color-destructive': '#B91C1C',
        '--color-destructive-bg': '#FEF2F2',
        '--color-destructive-border': '#FCA5A5',
        '--color-destructive-text': '#991B1B',
        '--color-warning': '#B45309',
        '--color-warning-bg': '#FFFBEB',
        '--color-warning-border': '#FCD34D',
        '--color-warning-text': '#92400E',
        '--color-info': '#0369A1',
        '--color-info-bg': '#F0F9FF',
        '--color-info-border': '#7DD3FC',
        '--color-info-text': '#075985'
      };

  const heat0 = muted;
  const heat1 = mixHex(muted, primary, isDark ? 0.28 : 0.25);
  const heat2 = mixHex(muted, primary, isDark ? 0.52 : 0.50);
  const heat3 = mixHex(muted, primary, isDark ? 0.78 : 0.78);
  const heat4 = isDark ? primary : mixHex(primary, '#000000', 0.18);

  const radiusOpt = RADIUS_OPTIONS[safe.radius] || RADIUS_OPTIONS.balanced;
  const fontOpt = FONT_OPTIONS[safe.font] || FONT_OPTIONS.jakarta;

  return {
    '--color-primary': primary,
    '--color-primary-hover': primaryHover,
    '--color-on-primary': onPrimary,
    '--color-secondary': secondary,
    '--color-primary-soft': primarySoft,
    '--color-primary-soft-border': primarySoftBorder,
    '--color-primary-soft-text': primarySoftText,
    '--color-accent': accent,
    '--color-accent-hover': accentHover,
    '--color-on-accent': onAccent,
    '--color-accent-soft': accentSoft,
    '--color-accent-soft-border': accentSoftBorder,
    '--color-accent-soft-text': accentSoftText,
    '--color-background': background,
    '--color-card': card,
    '--color-surface-subtle': surfaceSubtle,
    '--color-surface-elevated': surfaceElevated,
    '--color-foreground': foreground,
    '--color-muted': muted,
    '--color-muted-foreground': mutedForeground,
    '--color-subtle-foreground': subtleForeground,
    '--color-border': border,
    '--color-border-strong': borderStrong,
    '--color-border-subtle': borderSubtle,
    '--color-ring': ring,
    '--color-shadow': shadow,
    ...semantic,
    '--color-heat-0': heat0,
    '--color-heat-1': heat1,
    '--color-heat-2': heat2,
    '--color-heat-3': heat3,
    '--color-heat-4': heat4,
    '--radius-sm': radiusOpt.sm,
    '--radius-md': radiusOpt.md,
    '--radius-lg': radiusOpt.lg,
    '--font-sans': fontOpt.cssFamily
  };
}

const HARMONIC_ADJECTIVES = [
  'Sương Mai',
  'Bình Minh',
  'Hoàng Hôn',
  'Ánh Trăng',
  'Thảo Nguyên',
  'Gió Bắc',
  'Mây Trôi',
  'Ngọc Bích',
  'Lục Bảo',
  'Hổ Phách',
  'Tĩnh Lặng',
  'Ngân Hà',
  'Trà Chiều',
  'Biển Sâu'
];

function randomInRange(min, max) {
  return min + Math.random() * (max - min);
}

/**
 * Generates a visually harmonious, eye-friendly random theme for `'light'` or `'dark'`
 * mode that satisfies WCAG readability (`evaluateThemeContrast(theme).ok === true`).
 */
export function generateHarmonicTheme(mode = 'light') {
  const targetMode = mode === 'dark' ? 'dark' : 'light';
  const harmonyOffsets = [32, -32, 150, 210, 180, 120, -120];
  const radiusChoices = ['balanced', 'balanced', 'rounded', 'sharp'];
  const fontChoices = ['jakarta', 'bevietnam', 'merriweather'];

  for (let attempt = 0; attempt < 8; attempt++) {
    const hPrimary = Math.floor(Math.random() * 360);
    const offset = harmonyOffsets[Math.floor(Math.random() * harmonyOffsets.length)];
    const hAccent = (hPrimary + offset + 360) % 360;

    let primary;
    let accent;
    let background;
    let card;
    let foreground;
    let border;

    if (targetMode === 'light') {
      const pSat = randomInRange(56, 78);
      let pLig = randomInRange(27, 36);
      primary = hslToHex(hPrimary, pSat, pLig);
      while (getContrastRatio(pickReadableOnColor(primary), primary) < 4.7 && pLig > 18) {
        pLig -= 2;
        primary = hslToHex(hPrimary, pSat, pLig);
      }
      const aSat = randomInRange(62, 82);
      let aLig = randomInRange(33, 42);
      accent = hslToHex(hAccent, aSat, aLig);
      while (getContrastRatio(pickReadableOnColor(accent), accent) < 4.5 && aLig > 20) {
        aLig -= 2;
        accent = hslToHex(hAccent, aSat, aLig);
      }
      background = hslToHex(hPrimary, randomInRange(14, 24), randomInRange(93, 96));
      card = hslToHex(hPrimary, randomInRange(18, 32), 99);
      foreground = hslToHex(hPrimary, randomInRange(24, 38), randomInRange(10, 14));
      border = hslToHex(hPrimary, randomInRange(15, 24), randomInRange(80, 85));
    } else {
      const pSat = randomInRange(64, 84);
      let pLig = randomInRange(64, 73);
      primary = hslToHex(hPrimary, pSat, pLig);
      while (getContrastRatio(pickReadableOnColor(primary), primary) < 4.7 && pLig < 84) {
        pLig += 2;
        primary = hslToHex(hPrimary, pSat, pLig);
      }
      const aSat = randomInRange(66, 86);
      let aLig = randomInRange(64, 74);
      accent = hslToHex(hAccent, aSat, aLig);
      while (getContrastRatio(pickReadableOnColor(accent), accent) < 4.5 && aLig < 84) {
        aLig += 2;
        accent = hslToHex(hAccent, aSat, aLig);
      }
      background = hslToHex(hPrimary, randomInRange(22, 34), randomInRange(7, 10));
      card = hslToHex(hPrimary, randomInRange(20, 32), randomInRange(12, 16));
      foreground = hslToHex(hPrimary, randomInRange(16, 26), randomInRange(89, 93));
      border = hslToHex(hPrimary, randomInRange(18, 28), randomInRange(23, 28));
    }

    const adj = HARMONIC_ADJECTIVES[Math.floor(Math.random() * HARMONIC_ADJECTIVES.length)];
    const candidate = {
      id: `custom-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
      name: `${adj} ${targetMode === 'dark' ? 'Đêm' : 'Sáng'}`,
      subtitle: 'Phối màu ngẫu nhiên hài hòa',
      mode: targetMode,
      colors: { primary, accent, background, card, foreground, border },
      radius: radiusChoices[Math.floor(Math.random() * radiusChoices.length)],
      font: fontChoices[Math.floor(Math.random() * fontChoices.length)],
      effect: 'none',
      builtin: false
    };

    if (evaluateThemeContrast(candidate).ok) {
      return candidate;
    }
  }

  const base = targetMode === 'dark' ? PRESET_THEMES[4] : PRESET_THEMES[0];
  return sanitizeTheme(
    {
      ...base,
      id: `custom-${Date.now().toString(36)}`,
      name: `Phối màu ${targetMode === 'dark' ? 'Tối' : 'Sáng'}`,
      subtitle: 'Phối màu ngẫu nhiên hài hòa',
      builtin: false
    },
    base
  );
}

function resolveStorage(storage) {
  if (storage && typeof storage.getItem === 'function' && typeof storage.setItem === 'function') {
    return storage;
  }
  if (typeof globalThis !== 'undefined' && globalThis.localStorage) {
    return globalThis.localStorage;
  }
  return null;
}

function sanitizeCustomThemes(list) {
  if (!Array.isArray(list)) return [];
  const seen = new Set(PRESET_ID_SET);
  const out = [];
  for (let i = 0; i < list.length; i++) {
    const item = list[i];
    if (!item || typeof item !== 'object') continue;
    const sanitized = sanitizeTheme(item, item.mode === 'dark' ? PRESET_THEMES[4] : PRESET_THEMES[0]);
    sanitized.builtin = false;
    if (seen.has(sanitized.id)) {
      sanitized.id = `custom-${i + 1}-${Date.now().toString(36)}`;
    }
    seen.add(sanitized.id);
    out.push(sanitized);
  }
  return out;
}

/**
 * Finds a theme by `id` across `PRESET_THEMES` and `customThemes`,
 * falling back to `PRESET_THEMES[0]`.
 */
export function findThemeById(id, customThemes = []) {
  const targetId = typeof id === 'string' ? id.trim() : '';
  if (targetId) {
    const preset = PRESET_THEMES.find((t) => t.id === targetId);
    if (preset) return preset;
    if (Array.isArray(customThemes)) {
      const custom = customThemes.find((t) => t && t.id === targetId);
      if (custom) return custom;
    }
  }
  return PRESET_THEMES[0];
}

/**
 * Loads saved theme state (`{ activeId, customThemes }`) from storage,
 * handling missing or corrupt JSON safely.
 */
export function loadThemeState(storage) {
  const fallbackState = {
    activeId: PRESET_THEMES[0].id,
    customThemes: [],
    effectsEnabled: true,
    hideEffectsInQuiz: false
  };
  const store = resolveStorage(storage);
  if (!store) return fallbackState;

  try {
    const raw = store.getItem(THEME_STORAGE_KEY);
    if (!raw) return fallbackState;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return fallbackState;
    }
    const customThemes = sanitizeCustomThemes(parsed.customThemes);
    const activeTheme = findThemeById(parsed.activeId, customThemes);
    return {
      activeId: activeTheme.id,
      customThemes,
      effectsEnabled: typeof parsed.effectsEnabled === 'boolean' ? parsed.effectsEnabled : true,
      hideEffectsInQuiz: typeof parsed.hideEffectsInQuiz === 'boolean' ? parsed.hideEffectsInQuiz : false
    };
  } catch {
    return fallbackState;
  }
}

/**
 * Saves theme state to `THEME_STORAGE_KEY` and writes a precomputed boot snapshot
 * to `THEME_BOOT_KEY` for FOUC-free startup.
 */
export function saveThemeState(state, storage) {
  const customThemes = sanitizeCustomThemes(state?.customThemes);
  const activeTheme = findThemeById(state?.activeId, customThemes);
  const payload = {
    activeId: activeTheme.id,
    customThemes,
    effectsEnabled: typeof state?.effectsEnabled === 'boolean' ? state.effectsEnabled : true,
    hideEffectsInQuiz: typeof state?.hideEffectsInQuiz === 'boolean' ? state.hideEffectsInQuiz : false
  };

  const store = resolveStorage(storage);
  if (store) {
    try {
      store.setItem(THEME_STORAGE_KEY, JSON.stringify(payload));
      const bootSnapshot = {
        mode: activeTheme.mode,
        activeId: activeTheme.id,
        vars: computeThemeVariables(activeTheme)
      };
      store.setItem(THEME_BOOT_KEY, JSON.stringify(bootSnapshot));
    } catch {
      // Ignore storage quota or private-browsing errors
    }
  }
  return payload;
}

/**
 * Serializes a theme into portable pretty-printed JSON.
 */
export function exportThemeJson(theme) {
  const safe = sanitizeTheme(theme);
  return JSON.stringify(
    {
      version: 1,
      id: safe.id,
      name: safe.name,
      subtitle: safe.subtitle,
      mode: safe.mode,
      colors: safe.colors,
      radius: safe.radius,
      font: safe.font,
      effect: safe.effect
    },
    null,
    2
  );
}

/**
 * Parses and validates a theme JSON string, returning `{ ok, theme, error }`
 * with clear Vietnamese error messages when invalid.
 */
export function importThemeJson(jsonString) {
  if (typeof jsonString !== 'string' || !jsonString.trim()) {
    return { ok: false, theme: null, error: 'Vui lòng dán nội dung JSON giao diện.' };
  }

  let parsed;
  try {
    parsed = JSON.parse(jsonString);
  } catch {
    return { ok: false, theme: null, error: 'JSON không hợp lệ. Vui lòng kiểm tra lại cú pháp.' };
  }

  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
    return { ok: false, theme: null, error: 'Dữ liệu giao diện phải là một đối tượng JSON.' };
  }

  if (parsed.mode !== undefined && parsed.mode !== 'light' && parsed.mode !== 'dark') {
    return { ok: false, theme: null, error: 'Trường "mode" chỉ chấp nhận "light" hoặc "dark".' };
  }

  if (!parsed.colors || typeof parsed.colors !== 'object' || Array.isArray(parsed.colors)) {
    return { ok: false, theme: null, error: 'Thiếu đối tượng "colors" trong JSON giao diện.' };
  }

  for (const key of COLOR_KEYS) {
    if (!normalizeHex(parsed.colors[key], null)) {
      return {
        ok: false,
        theme: null,
        error: `Mã màu "${key}" bị thiếu hoặc không hợp lệ (cần dạng #RRGGBB).`
      };
    }
  }

  const base = parsed.mode === 'dark' ? PRESET_THEMES[4] : PRESET_THEMES[0];
  const theme = sanitizeTheme(parsed, base);
  theme.builtin = false;
  if (!theme.id || PRESET_ID_SET.has(theme.id)) {
    theme.id = `custom-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
  }

  return { ok: true, theme, error: null };
}

function buildFaviconDataUri(primaryHex, onPrimaryHex) {
  const fill = encodeURIComponent(primaryHex);
  const stroke = encodeURIComponent(onPrimaryHex);
  return `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none'%3E%3Crect width='24' height='24' rx='5' fill='${fill}'/%3E%3Cpath d='M8.5 12l2.5 2.5L16.5 9' stroke='${stroke}' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'/%3E%3Cpath d='M19 12.5V17a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h7.5' stroke='${stroke}' stroke-width='1.9' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E`;
}

/**
 * Applies a theme's CSS variables, root attributes, `colorScheme`, and SVG favicon
 * to the given document (or global `document` if available). Safe to call in Node.
 */
export function applyThemeToDocument(theme, doc = typeof document !== 'undefined' ? document : null) {
  const safe = sanitizeTheme(theme);
  const vars = computeThemeVariables(safe);

  if (!doc || !doc.documentElement) {
    return { theme: safe, vars };
  }

  const root = doc.documentElement;
  if (root.style && typeof root.style.setProperty === 'function') {
    for (const [prop, value] of Object.entries(vars)) {
      root.style.setProperty(prop, value);
    }
    root.style.colorScheme = safe.mode;
  }

  if (typeof root.setAttribute === 'function') {
    root.setAttribute('data-theme-id', safe.id);
    root.setAttribute('data-theme-mode', safe.mode);
    root.setAttribute('data-theme-effect', safe.effect);
    root.setAttribute('data-theme-active', 'true');
  }

  const faviconLink = typeof doc.querySelector === 'function' ? doc.querySelector('link[rel="icon"]') : null;
  if (faviconLink && typeof faviconLink.setAttribute === 'function') {
    faviconLink.setAttribute('href', buildFaviconDataUri(safe.colors.primary, vars['--color-on-primary']));
  }

  return { theme: safe, vars };
}
