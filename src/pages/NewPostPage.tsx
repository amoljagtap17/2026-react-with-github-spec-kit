import EditNote from "@mui/icons-material/EditNote";
import Button from "@mui/material/Button";
import { Link as RouterLink } from "react-router";
import EmptyState from "../components/common/EmptyState";

export default function NewPostPage() {
  return (
    <EmptyState
      titleComponent="h1"
      icon={EditNote}
      title="Creating posts is coming soon"
      message="The post editor isn't available yet. For now, you can browse the existing posts."
      action={
        <Button component={RouterLink} to="/posts" variant="contained">
          Back to posts
        </Button>
      }
    />
  );
}
