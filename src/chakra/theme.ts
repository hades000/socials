import "@fontsource/open-sans/300.css";
import "@fontsource/open-sans/400.css";
import "@fontsource/open-sans/700.css";
import "@fontsource/raleway/600.css";
import "@fontsource/raleway/700.css";
import "@fontsource/raleway/800.css";
import { extendTheme, type ThemeConfig } from "@chakra-ui/react";
import { Button } from "./Button";

const config: ThemeConfig = {
  initialColorMode: "dark",
  useSystemColorMode: false,
};

export const theme = extendTheme({
  config,
  colors: {
    brand: {
      50: "#F5F5F5",
      100: "#E8E8E8",
      200: "#D1D1D1",
      300: "#B0B0B0",
      400: "#888888",
      500: "#FFFFFF",
      600: "#E0E0E0",
      700: "#C0C0C0",
      800: "#A0A0A0",
      900: "#808080",
    },
    accent: {
      50: "#FFF5F0",
      100: "#FFE8D9",
      200: "#FFD0B3",
      300: "#FFB88C",
      400: "#FF8C42",
      500: "#FF4500",
      600: "#E03D00",
      700: "#C23500",
      800: "#A32D00",
      900: "#852500",
    },
  },
  fonts: {
    heading: "Raleway, sans-serif",
    body: "Open Sans, sans-serif",
  },
  fontSizes: {
    "2xs": "0.6875rem",
    xs: "0.75rem",
    sm: "0.8125rem",
    md: "0.875rem",
    lg: "1rem",
    xl: "1.25rem",
    "2xl": "1.5rem",
    "3xl": "2rem",
  },
  radii: {
    sm: "4px",
    md: "8px",
    lg: "12px",
    xl: "16px",
    full: "9999px",
  },
  shadows: {
    sm: "0 1px 2px rgba(0,0,0,0.3)",
    card: "0 1px 3px rgba(0,0,0,0.4)",
    elevated: "0 4px 12px rgba(0,0,0,0.5)",
    overlay: "0 8px 24px rgba(0,0,0,0.6)",
  },
  semanticTokens: {
    colors: {
      // Surfaces
      "surface.bg": { default: "#F5F5F5", _dark: "#000000" },
      "surface.card": { default: "#FFFFFF", _dark: "#111111" },
      "surface.cardHover": { default: "#F0F0F0", _dark: "#1A1A1A" },
      "surface.elevated": { default: "#FFFFFF", _dark: "#181818" },
      "surface.sidebar": { default: "#FFFFFF", _dark: "#0A0A0A" },
      "surface.nav": { default: "#FFFFFF", _dark: "#0A0A0A" },
      "surface.input": { default: "#F0F0F0", _dark: "#1A1A1A" },
      // Borders
      "border.default": { default: "#E0E0E0", _dark: "#2A2A2A" },
      "border.subtle": { default: "#F0F0F0", _dark: "#1A1A1A" },
      "border.focus": { default: "#000000", _dark: "#FFFFFF" },
      // Text
      "text.primary": { default: "#000000", _dark: "#E5E5E5" },
      "text.secondary": { default: "#666666", _dark: "#808080" },
      "text.tertiary": { default: "#999999", _dark: "#555555" },
      "text.link": { default: "#000000", _dark: "#FFFFFF" },
      "text.inverse": { default: "#FFFFFF", _dark: "#000000" },
      // Semantic
      "vote.up": { default: "#FF4500", _dark: "#FF4500" },
      "vote.down": { default: "#7193FF", _dark: "#7193FF" },
      "status.success": { default: "#22C55E", _dark: "#4ADE80" },
      "status.danger": { default: "#EF4444", _dark: "#F87171" },
      "status.warning": { default: "#F59E0B", _dark: "#FBBF24" },
    },
    shadows: {
      card: { default: "0 1px 3px rgba(0,0,0,0.08)", _dark: "none" },
      elevated: {
        default: "0 4px 12px rgba(0,0,0,0.1)",
        _dark: "0 4px 12px rgba(0,0,0,0.5)",
      },
    },
  },
  styles: {
    global: () => ({
      body: {
        bg: "surface.bg",
        color: "text.primary",
      },
    }),
  },
  components: {
    Button,
  },
});
