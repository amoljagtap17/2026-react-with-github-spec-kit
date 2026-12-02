import { createTheme } from "@mui/material/styles";

export const theme = createTheme({
  cssVariables: { colorSchemeSelector: "data" },
  colorSchemes: {
    light: {
      palette: {
        primary: { main: "#4f46e5" },
        secondary: { main: "#c2185b" },
        background: { default: "#f6f6fb", paper: "#ffffff" },
        text: { primary: "#14142b", secondary: "#4a4a68" },
        divider: "rgba(20, 20, 43, 0.12)",
      },
    },
    dark: {
      palette: {
        primary: { main: "#8b8cf8" },
        secondary: { main: "#f472b6" },
        background: { default: "#0c0c1d", paper: "#15152e" },
        text: { primary: "#f1f1fa", secondary: "#b4b4d0" },
        divider: "rgba(241, 241, 250, 0.14)",
      },
    },
  },
  shape: { borderRadius: 16 },
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
    h1: {
      fontWeight: 700,
      fontSize: "clamp(2.25rem, 1.4rem + 3.8vw, 4.75rem)",
      lineHeight: 1.08,
      letterSpacing: "-0.025em",
    },
    h2: {
      fontWeight: 700,
      fontSize: "clamp(1.6rem, 1.2rem + 1.6vw, 2.5rem)",
      lineHeight: 1.15,
      letterSpacing: "-0.015em",
    },
    h3: {
      fontWeight: 700,
      fontSize: "clamp(1.15rem, 1rem + 0.6vw, 1.4rem)",
      lineHeight: 1.3,
    },
    button: { fontWeight: 500, textTransform: "none" },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        "@media (prefers-reduced-motion: reduce)": {
          "*, *::before, *::after": {
            animationDuration: "0.01ms !important",
            animationIterationCount: "1 !important",
            transitionDuration: "0.01ms !important",
            scrollBehavior: "auto !important",
          },
        },
      },
    },
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: {
        root: { borderRadius: 999, minHeight: 44, paddingInline: 22 },
      },
    },
    MuiIconButton: {
      styleOverrides: { root: { minWidth: 44, minHeight: 44 } },
    },
    MuiCard: {
      defaultProps: { variant: "outlined" },
      styleOverrides: {
        root: {
          overflow: "hidden",
          transition: "transform 200ms ease, box-shadow 200ms ease",
          "&:hover": {
            transform: "translateY(-4px)",
            boxShadow: "0 18px 40px -18px rgba(79, 70, 229, 0.45)",
          },
        },
      },
    },
  },
});
