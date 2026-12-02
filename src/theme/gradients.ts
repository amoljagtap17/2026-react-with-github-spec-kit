import type { Theme } from "@mui/material/styles";

export const brandGradient = (theme: Theme) => {
  const { palette } = theme.vars ?? theme;
  return `linear-gradient(135deg, ${palette.primary.main} 0%, ${palette.secondary.main} 100%)`;
};

export const gradientText = (theme: Theme) => ({
  backgroundImage: brandGradient(theme),
  WebkitBackgroundClip: "text",
  backgroundClip: "text",
  color: "transparent",
});
