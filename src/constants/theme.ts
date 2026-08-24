import '@/global.css';

import { Platform } from 'react-native';

export const Colors = {
  background: '#FAFAFA',
  surface: '#F3F4F6',
  border: '#E5E7EB',
  text: '#111827',
  textSecondary: '#6B7280',
  accent: '#2563EB',
  codeBackground: '#1F2937',
  codeText: '#F9FAFB',
  infoBackground: '#EFF6FF',
  infoBorder: '#BFDBFE',
  danger: '#DC2626',
  dangerBackground: '#FEF2F2',
  dangerBorder: '#FECACA',
} as const;

export type ThemeColor = keyof typeof Colors;

export const Fonts = Platform.select({
  ios: {
    sans: 'system-ui',
    serif: 'ui-serif',
    rounded: 'ui-rounded',
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: 'var(--font-display)',
    serif: 'var(--font-serif)',
    rounded: 'var(--font-rounded)',
    mono: 'var(--font-mono)',
  },
});

export const Spacing = {
  half: 2,
  one: 4,
  two: 8,
  three: 16,
  four: 24,
  five: 32,
  six: 64,
} as const;

export const MaxContentWidth = 800;
