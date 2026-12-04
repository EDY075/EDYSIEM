/**
 * EDY SIEM — fundamentos de cor.
 *
 * Os componentes consomem variáveis CSS, não valores estáticos. Assim o mesmo
 * componente respeita os temas dark e light sem bifurcar a interface.
 */
export interface ThemePalette {
  background: string; surface: string; surfaceAlt: string; border: string; borderSubtle: string;
  textPrimary: string; textSecondary: string; textMuted: string; textSubtle: string;
  accent: string; accentHover: string; focusRing: string;
  low: string; medium: string; high: string; critical: string;
  online: string; degraded: string; offline: string;
}

export const darkTheme: ThemePalette = {
  background: "#0A0F17",
  surface: "#111925",
  surfaceAlt: "#182231",
  border: "#273548",
  borderSubtle: "#1C2838",
  textPrimary: "#F4F8FC",
  textSecondary: "#B8C5D5",
  textMuted: "#8292A6",
  textSubtle: "#63758A",
  accent: "#3B9CFF",
  accentHover: "#77B9FF",
  focusRing: "#83C2FF",
  low: "#56B4FF",
  medium: "#E6B64A",
  high: "#F08A4B",
  critical: "#F15B68",
  online: "#42C981",
  degraded: "#E6B64A",
  offline: "#F15B68",
};

export const lightTheme: ThemePalette = {
  background: "#F5F8FC",
  surface: "#FFFFFF",
  surfaceAlt: "#EDF3FA",
  border: "#CFDBE8",
  borderSubtle: "#E3EBF4",
  textPrimary: "#142235",
  textSecondary: "#465970",
  textMuted: "#667A92",
  textSubtle: "#8292A6",
  accent: "#176DCA",
  accentHover: "#0E5BAD",
  focusRing: "#176DCA",
  low: "#176DCA",
  medium: "#A76D00",
  high: "#BE5A17",
  critical: "#C43345",
  online: "#168453",
  degraded: "#A76D00",
  offline: "#C43345",
};

/** Tokens consumidos pelos componentes. */
export const colors = {
  background: "var(--color-bg)",
  surface: "var(--color-surface)",
  surfaceAlt: "var(--color-surface-alt)",
  border: "var(--color-border)",
  borderSubtle: "var(--color-border-subtle)",
  textPrimary: "var(--color-text-primary)",
  textSecondary: "var(--color-text-secondary)",
  textMuted: "var(--color-text-muted)",
  textSubtle: "var(--color-text-subtle)",
  textOnAccent: "var(--color-text-on-accent)",
  focusRing: "var(--color-focus-ring)",
  accent: "var(--color-accent)",
  accentHover: "var(--color-accent-hover)",
  accentSubtle: "var(--color-accent-subtle)",
  chipPositive: "var(--chip-positive)",
  chipPositiveBorder: "var(--chip-positive-border)",
  chipNegative: "var(--chip-negative)",
  chipNegativeBorder: "var(--chip-negative-border)",
  chipNeutral: "var(--chip-neutral)",
  chipNeutralBorder: "var(--chip-neutral-border)",
  severity: {
    low: "var(--severity-low)",
    medium: "var(--severity-medium)",
    high: "var(--severity-high)",
    critical: "var(--severity-critical)",
    info: "var(--severity-info)",
  },
  status: {
    online: "var(--status-online)",
    degraded: "var(--status-degraded)",
    offline: "var(--status-offline)",
  },
  success: "var(--status-online)",
  warning: "var(--severity-medium)",
  danger: "var(--severity-critical)",
  info: "var(--severity-info)",
} as const;

export type SeverityColor = keyof typeof colors.severity;
