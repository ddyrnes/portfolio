export const theme = {
  colors: {
    background: "#0F172A",
    surface: "#1E293B",
    surfaceLight: "#334155",
    text: "#F8FAFC",
    textMuted: "#94A3B8",
    textDim: "#64748B",
    border: "#334155",

    accent: {
      primary: "#6366F1",
      hover: "#818CF8",
      glow: "rgba(99, 102, 241, 0.15)",
    },

    gradient: {
      accent: "linear-gradient(135deg, #6366F1 0%, #A78BFA 100%)",
      surface: "linear-gradient(145deg, #1E293B 0%, #0F172A 100%)",
    },

    white: "#FFFFFF",
    black: "#000000",
  },

  typography: {
    fontFamily: {
      heading: "'Space Grotesk', sans-serif",
      body: "'Inter', sans-serif",
    },
    fontSize: {
      xs: "0.75rem",
      sm: "0.875rem",
      base: "1rem",
      lg: "1.125rem",
      xl: "1.25rem",
      "2xl": "1.5rem",
      "3xl": "1.875rem",
      "4xl": "2.25rem",
      "5xl": "3rem",
      "6xl": "3.75rem",
    },
    fontWeight: {
      normal: 400,
      medium: 500,
      semibold: 600,
      bold: 700,
    },
    lineHeight: {
      tight: 1.25,
      normal: 1.5,
      relaxed: 1.75,
    },
  },

  spacing: {
    xs: "0.25rem",
    sm: "0.5rem",
    md: "1rem",
    lg: "1.5rem",
    xl: "2rem",
    "2xl": "3rem",
    "3xl": "4rem",
    "4xl": "6rem",
  },

  borderRadius: {
    sm: "6px",
    md: "10px",
    lg: "16px",
    xl: "24px",
    full: "9999px",
  },

  shadows: {
    card: "0 4px 24px rgba(0, 0, 0, 0.2)",
    cardHover: "0 8px 40px rgba(0, 0, 0, 0.3), 0 0 40px rgba(99, 102, 241, 0.1)",
    glow: "0 0 60px rgba(99, 102, 241, 0.15)",
  },

  breakpoints: {
    mobile: "640px",
    tablet: "768px",
    desktop: "1024px",
    wide: "1280px",
  },

  transitions: {
    fast: "150ms ease-in-out",
    normal: "300ms ease-in-out",
    slow: "500ms ease-in-out",
  },
};

export type Theme = typeof theme;
