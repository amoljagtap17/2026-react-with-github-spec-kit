import type { SxProps, Theme } from "@mui/material/styles";

export const cardGridSx = {
  display: "grid",
  gap: { xs: 2, md: 3 },
  gridTemplateColumns: {
    xs: "minmax(0, 1fr)",
    sm: "repeat(2, minmax(0, 1fr))",
    md: "repeat(3, minmax(0, 1fr))",
    xl: "repeat(4, minmax(0, 1fr))",
  },
} satisfies SxProps<Theme>;
