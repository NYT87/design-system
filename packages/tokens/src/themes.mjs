// Named product themes shared across nyt87 products. Each is a set of token overrides applied with <html data-accent="name">.
// gori keeps the nyt87 accent family; bongsu changes it (DESIGN.md allows a product its own accent) where contrast needs it.
// scripts/build.mjs emits dist/themes/<name>.css for each one and fails if a pair drops below WCAG contrast.

/** Gori: slate neutrals, dark first. Green stays for success states (--ok). */
export const gori = {
  name: 'gori',
  dark: {
    bg: '#020617', 'bg-raised': '#0e1223', 'bg-sunken': '#1a1e2f',
    fg: '#f8fafc', 'fg-muted': '#94a3b8',
    border: '#334155', 'border-strong': '#64748b',
    warn: '#f59e0b', shadow: 'rgb(0 0 0 / 0.45)',
  },
  light: {
    bg: '#ffffff', 'bg-raised': '#f8fafc', 'bg-sunken': '#f1f5f9',
    fg: '#0f172a', 'fg-muted': '#475569',
    border: '#e2e8f0', 'border-strong': '#64748b',
    warn: '#b45309', shadow: 'rgb(15 23 42 / 0.12)',
  },
};

/** Bongsu: Icon Navy neutrals, dark first. Dark takes Bongsu's Ember accent: nyt87 orange is below 3:1 on the navy.
 * Links take the accent ink in both modes, so every link on a Bongsu page is one colour. */
export const bongsu = {
  name: 'bongsu',
  dark: {
    bg: '#131f2a', 'bg-raised': '#1b2b3a', 'bg-sunken': '#0d161e',
    fg: '#e2e8f0', 'fg-muted': '#a3b1c2',
    border: '#2c3f52', 'border-strong': '#6b7f94',
    accent: '#f7931e', 'on-accent': '#131f2a', 'accent-ink': '#fdab1a', ring: '#fdab1a', link: '#fdab1a',
    shadow: 'rgb(0 0 0 / 0.45)',
  },
  light: {
    bg: '#f8fafc', 'bg-raised': '#ffffff', 'bg-sunken': '#f1f5f9',
    fg: '#0f172a', 'fg-muted': '#475569',
    border: '#e2e8f0', 'border-strong': '#64748b',
    link: '#b34200',
    shadow: 'rgb(15 23 42 / 0.12)',
  },
};

/** Bongsu app: the creator app's and the dashboard's own palette (bongsu packages/web/src/tokens.css): slate neutrals
 * and Go Green, the one signal for the primary action and "done". Light and dark follow the system, as the app does. */
export const bongsuApp = {
  name: 'bongsu-app',
  light: {
    bg: '#f8fafc', 'bg-raised': '#ffffff', 'bg-sunken': '#f1f5f9',
    fg: '#0f172a', 'fg-muted': '#475569',
    border: '#e2e8f0', 'border-strong': '#64748b',
    accent: '#15803d', 'on-accent': '#ffffff', 'accent-ink': '#166534', ring: '#166534', link: '#166534',
    ok: '#15803d', warn: '#b45309', danger: '#b91c1c', 'on-status': '#ffffff',
    scrim: 'rgb(15 23 42 / 0.4)', shadow: 'rgb(15 23 42 / 0.12)',
  },
  dark: {
    bg: '#0f172a', 'bg-raised': '#1e293b', 'bg-sunken': '#0b1222',
    fg: '#e2e8f0', 'fg-muted': '#94a3b8',
    border: '#334155', 'border-strong': '#64748b',
    accent: '#22c55e', 'on-accent': '#052e16', 'accent-ink': '#4ade80', ring: '#4ade80', link: '#4ade80',
    ok: '#4ade80', warn: '#fbbf24', danger: '#f87171', 'on-status': '#0f172a',
    scrim: 'rgb(0 0 0 / 0.6)', shadow: 'rgb(0 0 0 / 0.45)',
  },
};

export const themes = { gori, bongsu, 'bongsu-app': bongsuApp };
