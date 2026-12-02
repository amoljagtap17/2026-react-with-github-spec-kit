import ArrowForward from "@mui/icons-material/ArrowForward";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import { Link as RouterLink } from "react-router";
import FeaturedPosts from "../features/posts/FeaturedPosts";
import { gradientText } from "../theme/gradients";

export default function HomePage() {
  return (
    <>
      <Box
        component="section"
        sx={{
          position: "relative",
          overflow: "hidden",
          borderRadius: { xs: 4, md: 6 },
          px: { xs: 3, sm: 6, lg: 10 },
          py: { xs: 6, sm: 9, lg: 14 },
          mb: { xs: 6, md: 10 },
          border: 1,
          borderColor: "divider",
          bgcolor: "background.paper",
          backgroundImage: (theme) => {
            const { palette } = theme.vars ?? theme;
            return `radial-gradient(60% 80% at 100% 0%, color-mix(in srgb, ${palette.secondary.main} 28%, transparent), transparent), radial-gradient(60% 80% at 0% 100%, color-mix(in srgb, ${palette.primary.main} 28%, transparent), transparent)`;
          },
        }}
      >
        <Typography
          variant="overline"
          color="text.secondary"
          sx={{ letterSpacing: "0.2em" }}
        >
          Welcome to Inkwell
        </Typography>
        <Typography
          variant="h1"
          sx={(theme) => ({
            ...gradientText(theme),
            maxWidth: "16ch",
            py: 0.5,
          })}
        >
          Stories worth stopping for.
        </Typography>
        <Typography
          color="text.secondary"
          sx={{
            mt: 2,
            mb: 4,
            maxWidth: "52ch",
            fontSize: { xs: "1.05rem", md: "1.25rem" },
          }}
        >
          Fresh ideas, thoughtful writing, and the occasional surprise, all in
          one beautifully simple place.
        </Typography>
        <Button
          component={RouterLink}
          to="/posts"
          variant="contained"
          size="large"
          endIcon={<ArrowForward />}
        >
          Browse all posts
        </Button>
      </Box>

      <Box component="section" aria-labelledby="featured-heading">
        <Typography
          id="featured-heading"
          variant="h2"
          sx={{ mb: { xs: 3, md: 4 } }}
        >
          Featured stories
        </Typography>
        <FeaturedPosts />
      </Box>
    </>
  );
}
