import type { ThemeOverrides } from './theme.js';
export interface NamedTheme extends ThemeOverrides { name: string }
export const gori: NamedTheme;
export const bongsu: NamedTheme;
export const bongsuApp: NamedTheme;
export const themes: Record<string, NamedTheme>;
