import SearchOff from "@mui/icons-material/SearchOff";
import Button from "@mui/material/Button";
import { Link as RouterLink } from "react-router";
import EmptyState from "../components/common/EmptyState";

export default function NotFoundPage() {
  return (
    <EmptyState
      titleComponent="h1"
      icon={SearchOff}
      title="Page not found"
      message="The page you're looking for doesn't exist or has moved."
      action={
        <Button component={RouterLink} to="/" variant="contained">
          Back to Home
        </Button>
      }
    />
  );
}
