import ArticleOutlined from "@mui/icons-material/ArticleOutlined";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import type { ElementType, ReactNode } from "react";

interface EmptyStateProps {
  title: string;
  message?: string;
  icon?: ElementType;
  action?: ReactNode;
  titleComponent?: "h1" | "h2" | "h3";
}

export default function EmptyState({
  title,
  message,
  icon: Icon = ArticleOutlined,
  action,
  titleComponent = "h2",
}: EmptyStateProps) {
  return (
    <Stack
      spacing={2}
      sx={{
        alignItems: "center",
        textAlign: "center",
        py: { xs: 6, md: 10 },
        px: 2,
        border: 1,
        borderStyle: "dashed",
        borderColor: "divider",
        borderRadius: 4,
      }}
    >
      <Icon sx={{ fontSize: 56, color: "primary.main" }} />
      <Typography variant="h3" component={titleComponent}>
        {title}
      </Typography>
      {message && (
        <Typography color="text.secondary" sx={{ maxWidth: "48ch" }}>
          {message}
        </Typography>
      )}
      {action}
    </Stack>
  );
}
