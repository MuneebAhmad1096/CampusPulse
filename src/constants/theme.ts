import "@/global.css";

import { Platform } from "react-native";

export const Colors = {
  light: {
    text: "#0F172A",
    background: "#F0FDF4",
    backgroundElement: "#FFFFFF",
    backgroundSelected: "#DCFCE7",
    textSecondary: "#475569",
    border: "#BBF7D0",
    primary: "#059669",
    accent: "#10B981",
    warning: "#D97706",
    danger: "#DC2626",
  },
  dark: {
    text: "#F1F5F9",
    background: "#08100D",
    backgroundElement: "#111C18",
    backgroundSelected: "#16241F",
    textSecondary: "#94A3B8",
    border: "#1E332B",
    primary: "#4ADE80",
    accent: "#34D399",
    warning: "#FBBF24",
    danger: "#F87171",
  },
} as const;

export const EmeraldTheme = Colors.dark;

export type ThemeColor = keyof typeof Colors.light & keyof typeof Colors.dark;

export const Fonts = Platform.select({
  ios: {
    sans: "system-ui",
    serif: "ui-serif",
    rounded: "ui-rounded",
    mono: "ui-monospace",
  },
  default: {
    sans: "normal",
    serif: "serif",
    rounded: "normal",
    mono: "monospace",
  },
  web: {
    sans: "var(--font-display)",
    serif: "var(--font-serif)",
    rounded: "var(--font-rounded)",
    mono: "var(--font-mono)",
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

export const BottomTabInset = Platform.select({ ios: 50, android: 80 }) ?? 0;
export const MaxContentWidth = 800;
