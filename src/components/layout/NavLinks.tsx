import Button from "@mui/material/Button";
import List from "@mui/material/List";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemText from "@mui/material/ListItemText";
import Stack from "@mui/material/Stack";
import { NavLink } from "react-router";

const links = [
  { to: "/", label: "Home", end: true },
  { to: "/posts", label: "Posts", end: false },
  { to: "/profile", label: "Profile", end: false },
];

interface NavLinksProps {
  variant?: "inline" | "stack";
  onNavigate?: () => void;
}

export default function NavLinks({
  variant = "inline",
  onNavigate,
}: NavLinksProps) {
  if (variant === "stack") {
    return (
      <List sx={{ width: 240, pt: 2 }}>
        {links.map(({ to, label, end }) => (
          <ListItemButton
            key={to}
            component={NavLink}
            to={to}
            end={end}
            onClick={onNavigate}
            sx={{
              minHeight: 48,
              "&.active": {
                color: "primary.main",
                bgcolor: "action.selected",
                "& .MuiListItemText-primary": { fontWeight: 700 },
              },
            }}
          >
            <ListItemText primary={label} />
          </ListItemButton>
        ))}
      </List>
    );
  }

  return (
    <Stack direction="row" spacing={0.5}>
      {links.map(({ to, label, end }) => (
        <Button
          key={to}
          component={NavLink}
          to={to}
          end={end}
          color="inherit"
          sx={{
            "&.active": {
              color: "primary.main",
              bgcolor: "action.selected",
              fontWeight: 700,
            },
          }}
        >
          {label}
        </Button>
      ))}
    </Stack>
  );
}
