import PersonOutlined from "@mui/icons-material/PersonOutlined";
import Avatar from "@mui/material/Avatar";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import EmptyState from "../../components/common/EmptyState";
import { brandGradient } from "../../theme/gradients";
import type { Profile } from "./schemas";

export default function ProfileCard({ profile }: { profile: Profile }) {
  if (!profile.name && !profile.avatarUrl && !profile.bio) {
    return (
      <EmptyState
        icon={PersonOutlined}
        title="Profile details aren't available yet"
        message="The author's name, photo, and bio will appear here once they are added."
      />
    );
  }

  return (
    <Card sx={{ "&:hover": { transform: "none", boxShadow: "none" } }}>
      <Box
        sx={(theme) => ({
          height: { xs: 96, md: 140 },
          backgroundImage: brandGradient(theme),
        })}
      />
      <Stack
        direction={{ xs: "column", sm: "row" }}
        spacing={{ xs: 2, sm: 4 }}
        sx={{
          alignItems: { xs: "center", sm: "flex-start" },
          px: { xs: 3, md: 5 },
          pb: { xs: 3, md: 5 },
          textAlign: { xs: "center", sm: "left" },
        }}
      >
        <Avatar
          src={profile.avatarUrl}
          alt={profile.name ? `${profile.name}'s avatar` : "Profile avatar"}
          sx={{
            width: { xs: 104, md: 144 },
            height: { xs: 104, md: 144 },
            mt: { xs: -6, md: -9 },
            border: 4,
            borderColor: "background.paper",
            fontSize: "3rem",
          }}
        >
          {profile.name ? (
            profile.name.charAt(0).toUpperCase()
          ) : (
            <PersonOutlined fontSize="inherit" />
          )}
        </Avatar>
        <Box sx={{ pt: { sm: 2 }, minWidth: 0 }}>
          {profile.name && (
            <Typography variant="h2" sx={{ overflowWrap: "anywhere" }}>
              {profile.name}
            </Typography>
          )}
          {profile.bio && (
            <Typography
              color="text.secondary"
              sx={{ mt: 1.5, maxWidth: "65ch", overflowWrap: "anywhere" }}
            >
              {profile.bio}
            </Typography>
          )}
        </Box>
      </Stack>
    </Card>
  );
}
