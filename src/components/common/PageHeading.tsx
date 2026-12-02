import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import type { ReactNode } from "react";

interface PageHeadingProps {
  title: string;
  subtitle?: string;
  action?: ReactNode;
}

export default function PageHeading({
  title,
  subtitle,
  action,
}: PageHeadingProps) {
  return (
    <Stack
      direction={{ xs: "column", sm: "row" }}
      spacing={2}
      sx={{
        mb: { xs: 3, md: 5 },
        justifyContent: "space-between",
        alignItems: { xs: "stretch", sm: "flex-end" },
      }}
    >
      <div>
        <Typography
          variant="h1"
          sx={{ fontSize: "clamp(2rem, 1.3rem + 2.8vw, 3.5rem)" }}
        >
          {title}
        </Typography>
        {subtitle && (
          <Typography color="text.secondary" sx={{ mt: 1, maxWidth: "60ch" }}>
            {subtitle}
          </Typography>
        )}
      </div>
      {action}
    </Stack>
  );
}
