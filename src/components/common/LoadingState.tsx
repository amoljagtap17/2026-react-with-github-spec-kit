import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import Skeleton from "@mui/material/Skeleton";
import Stack from "@mui/material/Stack";
import { cardGridSx } from "./cardGridSx";

interface LoadingStateProps {
  variant?: "cards" | "profile";
  count?: number;
}

export default function LoadingState({
  variant = "cards",
  count = 6,
}: LoadingStateProps) {
  if (variant === "profile") {
    return (
      <Card sx={{ p: { xs: 3, md: 5 }, "&:hover": { transform: "none" } }}>
        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={3}
          sx={{ alignItems: "center" }}
          aria-busy="true"
          aria-label="Loading profile"
        >
          <Skeleton variant="circular" width={120} height={120} />
          <Box sx={{ flex: 1, width: "100%" }}>
            <Skeleton variant="text" width="40%" height={40} />
            <Skeleton variant="text" />
            <Skeleton variant="text" width="80%" />
          </Box>
        </Stack>
      </Card>
    );
  }

  return (
    <Box sx={cardGridSx} aria-busy="true" aria-label="Loading posts">
      {Array.from({ length: count }, (_, index) => (
        <Card key={index} sx={{ "&:hover": { transform: "none" } }}>
          <Skeleton
            variant="rectangular"
            sx={{ aspectRatio: "16 / 9", height: "auto" }}
          />
          <Box sx={{ p: 2.5 }}>
            <Skeleton variant="text" height={32} width="85%" />
            <Skeleton variant="text" />
            <Skeleton variant="text" />
            <Skeleton variant="text" width="60%" />
          </Box>
        </Card>
      ))}
    </Box>
  );
}
