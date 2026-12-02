import MenuIcon from "@mui/icons-material/Menu";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Drawer from "@mui/material/Drawer";
import IconButton from "@mui/material/IconButton";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import { useState } from "react";
import { Link as RouterLink } from "react-router";
import { gradientText } from "../../theme/gradients";
import NavLinks from "./NavLinks";
import ThemeToggle from "./ThemeToggle";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <AppBar
      position="sticky"
      color="inherit"
      elevation={0}
      sx={(theme) => ({
        borderBottom: 1,
        borderColor: "divider",
        backgroundImage: "none",
        backgroundColor: `color-mix(in srgb, ${(theme.vars ?? theme).palette.background.default} 80%, transparent)`,
        backdropFilter: "blur(14px)",
        color: "text.primary",
      })}
    >
      <Container maxWidth="xl">
        <Toolbar disableGutters sx={{ gap: 1, minHeight: { xs: 60, md: 72 } }}>
          <Typography
            component={RouterLink}
            to="/"
            variant="h3"
            sx={(theme) => ({
              ...gradientText(theme),
              textDecoration: "none",
              fontSize: { xs: "1.5rem", md: "1.75rem" },
              letterSpacing: "-0.02em",
            })}
          >
            Inkwell
          </Typography>
          <Box sx={{ flexGrow: 1 }} />
          <Box
            component="nav"
            aria-label="Main"
            sx={{ display: { xs: "none", md: "block" } }}
          >
            <NavLinks />
          </Box>
          <ThemeToggle />
          <IconButton
            color="inherit"
            aria-label="Open navigation menu"
            onClick={() => setMenuOpen(true)}
            sx={{ display: { md: "none" } }}
          >
            <MenuIcon />
          </IconButton>
        </Toolbar>
      </Container>
      <Drawer
        anchor="right"
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        sx={{ display: { md: "none" } }}
      >
        <Box component="nav" aria-label="Main">
          <NavLinks variant="stack" onNavigate={() => setMenuOpen(false)} />
        </Box>
      </Drawer>
    </AppBar>
  );
}
