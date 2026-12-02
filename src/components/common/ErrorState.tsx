import ErrorOutlined from "@mui/icons-material/ErrorOutlined";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

interface ErrorStateProps {
  message?: string;
  onRetry?: () => void;
}

export default function ErrorState({
  message = "Something went wrong while loading this content.",
  onRetry,
}: ErrorStateProps) {
  return (
    <Stack
      role="alert"
      spacing={2}
      sx={{
        alignItems: "center",
        textAlign: "center",
        py: { xs: 6, md: 8 },
        px: 2,
        border: 1,
        borderColor: "error.main",
        borderRadius: 4,
      }}
    >
      <ErrorOutlined color="error" sx={{ fontSize: 48 }} />
      <Typography variant="h3" component="h2">
        We couldn&apos;t load this
      </Typography>
      <Typography color="text.secondary">{message}</Typography>
      {onRetry && (
        <Button variant="contained" onClick={onRetry}>
          Retry
        </Button>
      )}
    </Stack>
  );
}
